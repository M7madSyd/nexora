"use client";

import Icon from "./Icon";

import { useEffect, useState } from "react";
import { Inline } from "./MathText";
import { QuestionFigures, SourceLine, AnswerKeyBlock, optionLabel, markerOf } from "./QuestionMedia";
import { QuizQuestion } from "@/lib/content/types";
import { recordScore } from "@/lib/local";
import { recordActivity } from "@/lib/progress";
import { questionMeta } from "@/lib/question-index";

type Answer = { picked: number; correct: boolean };

const EXAM_SIZE = 20;

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// أول ظهور بس لكل نص سؤال — عشان سؤال بنفس الصيغة متكررش في نفس السحبة
function dedupByStem(pool: QuizQuestion[]): QuizQuestion[] {
  const seen = new Set<string>();
  return pool.filter((q) => {
    const k = (q.passage ? q.passage.slice(0, 60) + "|" : "") + q.question.trim();
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

type Session = { ids: string[]; idx: number; answers: Answer[] };

function loadSession(key: string): Session | null {
  try {
    const raw = sessionStorage.getItem(key);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
}

function Passage({ text }: { text: string }) {
  const ar = /[\u0600-\u06FF]/.test(text);
  const lines = text.split("\n");
  const isVerse = ar && lines.length >= 2 && lines.some((l, i) => i > 0 && /^\s+\S/.test(l) && !/^\s/.test(lines[i - 1]));
  if (!isVerse) {
    return <div dir={ar ? "rtl" : "ltr"} className={`text-sm leading-relaxed mb-4 p-3 rounded-xl bg-black/20 max-h-72 overflow-y-auto whitespace-pre-line ${ar ? "text-right" : "text-left"}`}>{text}</div>;
  }
  const rows: { a: string; b?: string }[] = [];
  for (let i = 0; i < lines.length; i++) {
    const cur = lines[i];
    if (!cur.trim()) continue;
    const next = lines[i + 1];
    if (!/^\s/.test(cur) && next !== undefined && /^\s+\S/.test(next)) { rows.push({ a: cur.trim(), b: next.trim() }); i++; }
    else rows.push({ a: cur.trim() });
  }
  return (
    <div dir="rtl" className="text-[12.5px] sm:text-base leading-loose mb-4 px-1.5 py-2 sm:p-3 rounded-xl bg-black/20 max-h-80 overflow-y-auto">
      {rows.map((r, i) => (
        <div key={i} className="flex items-baseline justify-between gap-x-2 mb-1">
          <span className="flex-1 basis-0 text-center">{r.a}</span>
          {r.b !== undefined && <span className="flex-1 basis-0 text-center">{r.b}</span>}
        </div>
      ))}
    </div>
  );
}

export default function QuizRunner({
  quizId,
  questions,
  scoreId,
}: {
  quizId: string;
  questions: QuizQuestion[];
  scoreId?: string;
}) {
  const pool = dedupByStem(questions);
  const sessionKey = `nexora:quiz:${quizId}`;

  // كل الهوكس فوق قبل أي return مشروط
  // الحالة كلها بتبدأ فاضية على السيرفر والعميل مع بعض، والجلسة المحفوظة
  // بتترجع بعد التركيب في effect. لو قرينا sessionStorage وقت أول رسم
  // بيحصل اختلاف بين HTML السيرفر والعميل (React hydration error #418).
  const [examSet, setExamSet] = useState<QuizQuestion[] | null>(null);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [done, setDone] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // الجلسة المحفوظة (الريفريش يرجعك لنفس الأسئلة) — غير كده نسحب أسئلة عشوائية جديدة كل محاولة
  useEffect(() => {
    const saved = loadSession(sessionKey);
    if (saved) {
      const byId = new Map(pool.map((q) => [q.id, q]));
      const restored = saved.ids.map((id) => byId.get(id)).filter(Boolean) as QuizQuestion[];
      if (restored.length > 0 && restored.length === saved.ids.length) {
        setExamSet(restored);
        setIdx(Math.min(saved.idx, Math.max(0, restored.length - 1)));
        setAnswers(saved.answers);
      }
    }
    setHydrated(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // حفظ الجلسة أثناء الحل — الريفريش يرجعك لنفس المكان
  useEffect(() => {
    if (!examSet || done) return;
    try {
      sessionStorage.setItem(sessionKey, JSON.stringify({ ids: examSet.map((q) => q.id), idx, answers } satisfies Session));
    } catch {}
  }, [examSet, idx, answers, done, sessionKey]);

  function clearSession() {
    try {
      sessionStorage.removeItem(sessionKey);
    } catch {}
  }

  // سحب عشوائي من بنك الدرس: حد أقصى EXAM_SIZE سؤال، ومحاولة جديدة = أسئلة جديدة
  function begin() {
    setExamSet(shuffle(pool).slice(0, EXAM_SIZE));
    setIdx(0);
    setPicked(null);
    setAnswers([]);
    setDone(false);
  }

  // لو البنك صغير (20 أو أقل) نبدأ على طول بترتيب عشوائي بعد التحميل (عشان ميحصلش اختلاف مع السيرفر)
  useEffect(() => {
    if (hydrated && examSet === null && pool.length > 0 && pool.length <= EXAM_SIZE) begin();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated]);

  if (!hydrated) return <div className="card p-6 text-center text-[var(--text-dim)] text-sm">جارٍ تجهيز الامتحان…</div>;
  if (examSet === null) {
    if (pool.length <= EXAM_SIZE) return <div className="card p-6 text-center text-[var(--text-dim)] text-sm">جارٍ تجهيز الامتحان…</div>;
    return (
      <div className="card p-6 text-center">
        <div className="mb-2 flex justify-center text-[var(--accent)]"><Icon name="exams" size={36} /></div>
        <h2 className="text-xl font-black mb-1">بنك الدرس: {pool.length} سؤال</h2>
        <p className="text-[var(--text-dim)] text-sm mb-5">
          كل محاولة بتسحب {EXAM_SIZE} سؤال عشوائي من البنك، ولو أعدتها هتلاقي أسئلة مختلفة
        </p>
        <button onClick={begin} className="btn btn-primary w-full">ابدأ امتحان جديد ({EXAM_SIZE} سؤال)</button>
      </div>
    );
  }

  const active = examSet;
  const q = active[idx];
  const score = answers.filter((a) => a.correct).length;

  function pick(i: number) {
    if (picked !== null) return;
    setPicked(i);
    setAnswers((a) => [...a, { picked: i, correct: i === q.correctIndex }]);
  }

  function goTo(n: number) {
    setIdx(n);
    setPicked(answers[n]?.picked ?? null);
  }

  function next() {
    if (idx + 1 >= active.length) {
      setDone(true);
      clearSession();
      // نفس اللي الامتحان المؤقت بيعمله: إجابة كل سؤال بتتسجل بمادتها ودرسها،
      // عشان الأسئلة اللي بيغلط فيها تظهر في صفحة المراجعة.
      recordScore(scoreId ?? quizId, score, active.length, {
        answers: active
          .map((q, i) => {
            const meta = questionMeta(q.id);
            const chosen = answers[i]?.picked ?? null;
            return {
              question_id: q.id,
              chosen_index: chosen,
              correct_index: q.correctIndex,
              is_correct: chosen === q.correctIndex,
              subject: meta?.subjectId ?? null,
              lesson: meta?.lessonId ?? null,
            };
          })
          .filter((a) => a.correct_index >= 0),
      });
      recordActivity();
    } else {
      goTo(idx + 1);
    }
  }

  function restart() {
    clearSession();
    setIdx(0);
    setPicked(null);
    setAnswers([]);
    setDone(false);
    begin();
  }

  if (done) {
    const pct = Math.round((score / active.length) * 100);
    const cheer =
      pct >= 85 ? "وحش 🔥 نتيجة تفتح النفس!" : pct >= 60 ? "كويس جدًا 💪 لسه شوية وتوصل للقمة" : "مشكلة ولا يهمك — راجع الشرح وارجع تاني، هتعرفها 😌";
    const missed = active.filter((_, i) => !answers[i]?.correct);
    return (
      <div className="card p-6 text-center">
        <div className="mb-2 flex justify-center text-[var(--accent)]"><Icon name={pct >= 60 ? "check" : "book"} size={44} /></div>
        <h2 className="text-2xl font-black mb-1">نتيجتك: {score} من {active.length}</h2>
        <p className="grad-text text-xl font-black mb-1">{pct}%</p>
        <p className="text-[var(--text-dim)] mb-5">{cheer}</p>
        {missed.length > 0 && (
          <div className="text-right mb-5">
            <h3 className="font-bold mb-2 text-[var(--bad)]">الأسئلة اللي غلطت فيها:</h3>
            <ul className="space-y-3">
              {missed.map((m, i) => (
                <li key={m.id + "#" + i} className="card p-3 text-sm">
                  <p className="font-bold mb-1"><Inline text={m.question} /></p>
                  <QuestionFigures q={m} />
                  <p className="text-[var(--good)]">✓ الإجابة: <Inline text={optionLabel(m, m.correctIndex)} /></p>
                  {m.explanation ? <p className="text-[var(--text-dim)] whitespace-pre-line mt-1" style={{ unicodeBidi: "plaintext" }}><Inline text={m.explanation} /></p> : null}
                  <AnswerKeyBlock q={m} />
                  <SourceLine q={m} />
                </li>
              ))}
            </ul>
          </div>
        )}
        <button onClick={restart} className="btn btn-primary w-full">{pool.length > EXAM_SIZE ? "امتحان جديد بأسئلة مختلفة" : "أعد الامتحان (ترتيب جديد)"}</button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-3 text-sm text-[var(--text-dim)]">
        <span>سؤال {idx + 1} من {active.length}</span>
        <span className="chip">✓ {score} صح</span>
      </div>
      <div className="h-1.5 rounded-full bg-[var(--bg-soft)] mb-5 overflow-hidden">
        <div className="h-full rounded-full" style={{ width: `${((idx + (picked !== null ? 1 : 0)) / active.length) * 100}%`, background: "var(--accent-solid)", transition: "width .3s" }} />
      </div>
      <div className="card p-5">
        {q.passage && <Passage text={q.passage} />}
        <p className="text-lg font-bold leading-relaxed mb-2" style={{ unicodeBidi: "plaintext" }}><Inline text={q.question} /></p>
        <QuestionFigures q={q} />
        <SourceLine q={q} />
        <div className="space-y-3">
          {q.options.map((opt, i) => {
            let cls = "card p-4 w-full text-right font-bold transition hover:border-[var(--accent)]";
            if (picked !== null) {
              if (i === q.correctIndex) cls += " !border-[var(--good)] text-[var(--good)]";
              else if (i === picked) cls += " !border-[var(--bad)] text-[var(--bad)]";
              else cls += " opacity-50";
            }
            return (
              <button key={i} onClick={() => pick(i)} className={cls} disabled={picked !== null}>
                <span className="ml-2 text-[var(--text-dim)]">{markerOf(q, i)}.</span>
                <Inline text={opt} />
                {picked !== null && i === q.correctIndex && " ✓"}
                {picked !== null && i === picked && i !== q.correctIndex && " ✗"}
              </button>
            );
          })}
        </div>
        {picked !== null && (
          <div className={`mt-4 p-4 rounded-xl text-sm leading-relaxed ${picked === q.correctIndex ? "bg-[rgba(52,211,153,.1)] border border-[var(--good)]" : "bg-[rgba(248,113,113,.08)] border border-[var(--bad)]"}`}>
            <p className="font-black mb-1">{picked === q.correctIndex ? "✓ صح يا بطل!" : "✗ غلط، شوف الإجابة الصح:"}</p>
            {q.explanation ? <p className="whitespace-pre-line text-[var(--text)]" style={{ unicodeBidi: "plaintext" }}><Inline text={q.explanation} /></p> : null}
            <AnswerKeyBlock q={q} />
          </div>
        )}
      </div>
      <div className="flex gap-2 mt-4">
        {idx > 0 && (
          <button onClick={() => goTo(idx - 1)} className="btn btn-ghost">
            → السابق
          </button>
        )}
        {picked !== null && (
          <button onClick={next} className="btn btn-primary flex-1">
            {idx + 1 >= active.length ? "شوف نتيجتك" : "السؤال اللي بعده"}
          </button>
        )}
      </div>
    </div>
  );
}
