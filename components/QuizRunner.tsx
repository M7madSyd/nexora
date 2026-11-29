"use client";

import { useEffect, useState } from "react";
import { Inline } from "./MathText";
import { QuizQuestion } from "@/lib/content/types";
import { recordScore } from "@/lib/local";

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
  const chunked = pool.length > EXAM_SIZE;
  const sessionKey = `nexora:quiz:${quizId}`;

  // كل الهوكس فوق قبل أي return مشروط
  const [saved] = useState(() => loadSession(sessionKey));
  const [examSet, setExamSet] = useState<QuizQuestion[] | null>(() => {
    if (!chunked) return pool;
    if (saved) {
      const byId = new Map(pool.map((q) => [q.id, q]));
      const restored = saved.ids.map((id) => byId.get(id)).filter(Boolean) as QuizQuestion[];
      if (restored.length === saved.ids.length) return restored;
    }
    return null;
  });
  // للامتحانات القصيرة (غير المقسّمة): الاسترجاع بس لو نفس الأسئلة بنفس الترتيب
  const sessionValid =
    saved != null &&
    (chunked
      ? examSet !== null
      : saved.ids.length === pool.length && saved.ids.every((id, i) => pool[i]?.id === id));
  const [idx, setIdx] = useState(() => (sessionValid ? Math.min(saved!.idx, Math.max(0, pool.length - 1)) : 0));
  const [picked, setPicked] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Answer[]>(() => (sessionValid ? saved!.answers : []));
  const [done, setDone] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);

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

  // تقسيم البنك لامتحانات متمايزة من غير تكرار بين الكروت
  function buildChunks(): QuizQuestion[][] {
    const shuffled = shuffle(pool);
    const chunks: QuizQuestion[][] = [];
    for (let i = 0; i < shuffled.length; i += EXAM_SIZE) chunks.push(shuffled.slice(i, i + EXAM_SIZE));
    return chunks;
  }

  const [chunks, setChunks] = useState<QuizQuestion[][]>(buildChunks);

  if (chunked && examSet === null) {
    return (
      <div className="card p-6 text-center">
        <div className="text-4xl mb-2">📝</div>
        <h2 className="text-xl font-black mb-1">بنك الدرس: {pool.length} سؤال</h2>
        <p className="text-[var(--text-dim)] text-sm mb-5">
          متقسّمين {chunks.length} امتحانات من غير تكرار بينهم — كل امتحان {EXAM_SIZE} سؤال أو أقل
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
          {chunks.map((chunk, k) => (
            <button
              key={`${shuffleSeed}-${k}`}
              onClick={() => { setExamSet(chunk); setIdx(0); setPicked(null); setAnswers([]); setDone(false); }}
              className="card p-4 font-bold hover:border-[var(--accent)] transition"
            >
              <div className="text-2xl mb-1">🎯</div>
              امتحان {k + 1}
              <p className="text-xs text-[var(--text-dim)] font-normal mt-1">{chunk.length} سؤال</p>
            </button>
          ))}
        </div>
        <button
          onClick={() => { setChunks(buildChunks()); setShuffleSeed((s) => s + 1); }}
          className="btn btn-ghost text-sm"
        >
          🔀 خلط جديد للامتحانات
        </button>
      </div>
    );
  }

  const active = examSet ?? pool;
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
      recordScore(scoreId ?? quizId, score, active.length);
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
    if (chunked) setExamSet(null);
  }

  if (done) {
    const pct = Math.round((score / active.length) * 100);
    const cheer =
      pct >= 85 ? "وحش 🔥 نتيجة تفتح النفس!" : pct >= 60 ? "كويس جدًا 💪 لسه شوية وتوصل للقمة" : "مشكلة ولا يهمك — راجع الشرح وارجع تاني، هتعرفها 😌";
    const missed = active.filter((_, i) => !answers[i]?.correct);
    return (
      <div className="card p-6 text-center">
        <div className="text-5xl mb-2">{pct >= 60 ? "🏆" : "📖"}</div>
        <h2 className="text-2xl font-black mb-1">نتيجتك: {score} من {active.length}</h2>
        <p className="grad-text text-xl font-black mb-1">{pct}%</p>
        <p className="text-[var(--text-dim)] mb-5">{cheer}</p>
        {missed.length > 0 && (
          <div className="text-right mb-5">
            <h3 className="font-bold mb-2 text-[var(--bad)]">الأسئلة اللي غلطت فيها:</h3>
            <ul className="space-y-3">
              {missed.map((m) => (
                <li key={m.id} className="card p-3 text-sm">
                  <p className="font-bold mb-1">{m.question}</p>
                  <p className="text-[var(--good)]">✓ الإجابة: {m.options[m.correctIndex]}</p>
                  <p className="text-[var(--text-dim)] whitespace-pre-line mt-1" style={{ unicodeBidi: "plaintext" }}><Inline text={m.explanation} /></p>
                </li>
              ))}
            </ul>
          </div>
        )}
        <button onClick={restart} className="btn btn-primary w-full">{chunked ? "🎯 ارجع لامتحانات الدرس" : "🔄 أعد الامتحان"}</button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-3 text-sm text-[var(--text-dim)]">
        <span>سؤال {idx + 1} من {active.length}</span>
        <span className="chip">✅ {score} صح</span>
      </div>
      <div className="h-1.5 rounded-full bg-[var(--bg-soft)] mb-5 overflow-hidden">
        <div className="h-full rounded-full" style={{ width: `${((idx + (picked !== null ? 1 : 0)) / active.length) * 100}%`, background: "linear-gradient(90deg,var(--accent),var(--accent-2))", transition: "width .3s" }} />
      </div>
      <div className="card p-5">
        {q.passage && <Passage text={q.passage} />}
        <p className="text-lg font-bold leading-relaxed mb-5" style={{ unicodeBidi: "plaintext" }}><Inline text={q.question} /></p>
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
                <span className="ml-2 text-[var(--text-dim)]">{["أ", "ب", "ج", "د"][i]}.</span>
                <Inline text={opt} />
                {picked !== null && i === q.correctIndex && " ✓"}
                {picked !== null && i === picked && i !== q.correctIndex && " ✗"}
              </button>
            );
          })}
        </div>
        {picked !== null && (
          <div className={`mt-4 p-4 rounded-xl text-sm leading-relaxed ${picked === q.correctIndex ? "bg-[rgba(52,211,153,.1)] border border-[var(--good)]" : "bg-[rgba(248,113,113,.08)] border border-[var(--bad)]"}`}>
            <p className="font-black mb-1">{picked === q.correctIndex ? "✅ صح يا بطل!" : "❌ غلط، ركز في الشرح:"}</p>
            <p className="whitespace-pre-line text-[var(--text)]" style={{ unicodeBidi: "plaintext" }}><Inline text={q.explanation} /></p>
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
            {idx + 1 >= active.length ? "شوف نتيجتك 🏁" : "السؤال اللي بعده ⬅"}
          </button>
        )}
      </div>
    </div>
  );
}
