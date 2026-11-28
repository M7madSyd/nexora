"use client";

import { useMemo, useState } from "react";
import { QuizQuestion } from "@/lib/content/types";
import { recordScore } from "@/lib/local";

type Answer = { picked: number; correct: boolean };

const EXAM_SIZE = 20;

function draw(pool: QuizQuestion[]): QuizQuestion[] {
  const shuffled = [...pool];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, EXAM_SIZE);
}

export default function QuizRunner({
  quizId,
  questions,
}: {
  quizId: string;
  questions: QuizQuestion[];
}) {
  const chunked = questions.length > EXAM_SIZE;
  const [examSet, setExamSet] = useState<QuizQuestion[] | null>(chunked ? null : questions);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [done, setDone] = useState(false);

  if (examSet === null) {
    const examCount = Math.ceil(questions.length / EXAM_SIZE);
    return (
      <div className="card p-6 text-center">
        <div className="text-4xl mb-2">📝</div>
        <h2 className="text-xl font-black mb-1">بنك الدرس: {questions.length} سؤال</h2>
        <p className="text-[var(--text-dim)] text-sm mb-5">مقسّمين لامتحانات قصيرة، كل امتحان {EXAM_SIZE} سؤال بيتسحبوا عشوائي — ولو دخلت تاني هتلاقي أسئلة جديدة</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {Array.from({ length: examCount }, (_, k) => (
            <button
              key={k}
              onClick={() => { setExamSet(draw(questions)); setIdx(0); setPicked(null); setAnswers([]); setDone(false); }}
              className="card p-4 font-bold hover:border-[var(--accent)] transition"
            >
              <div className="text-2xl mb-1">🎯</div>
              امتحان {k + 1}
              <p className="text-xs text-[var(--text-dim)] font-normal mt-1">{EXAM_SIZE} سؤال عشوائي</p>
            </button>
          ))}
        </div>
      </div>
    );
  }

  questions = examSet;
  const q = questions[idx];
  const score = useMemo(() => answers.filter((a) => a.correct).length, [answers]);

  function pick(i: number) {
    if (picked !== null) return;
    setPicked(i);
    setAnswers((a) => [...a, { picked: i, correct: i === q.correctIndex }]);
  }

  function next() {
    if (idx + 1 >= questions.length) {
      setDone(true);
      recordScore(quizId, score, questions.length);
    } else {
      setIdx(idx + 1);
      setPicked(null);
    }
  }

  function restart() {
    setIdx(0);
    setPicked(null);
    setAnswers([]);
    setDone(false);
    if (chunked) setExamSet(null);
  }

  if (done) {
    const pct = Math.round((score / questions.length) * 100);
    const cheer =
      pct >= 85 ? "وحش 🔥 نتيجة تفتح النفس!" : pct >= 60 ? "كويس جدًا 💪 لسه شوية وتوصل للقمة" : "مشكلة ولا يهمك — راجع الشرح وارجع تاني، هتعرفها 😌";
    const missed = questions.filter((_, i) => !answers[i]?.correct);
    return (
      <div className="card p-6 text-center">
        <div className="text-5xl mb-2">{pct >= 60 ? "🏆" : "📖"}</div>
        <h2 className="text-2xl font-black mb-1">نتيجتك: {score} من {questions.length}</h2>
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
                  <p className="text-[var(--text-dim)] whitespace-pre-line mt-1" style={{ unicodeBidi: "plaintext" }}>{m.explanation}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
        <button onClick={restart} className="btn btn-primary w-full">{chunked ? "🎯 امتحان جديد بأسئلة جديدة" : "🔄 أعد الامتحان"}</button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-3 text-sm text-[var(--text-dim)]">
        <span>سؤال {idx + 1} من {questions.length}</span>
        <span className="chip">✅ {score} صح</span>
      </div>
      <div className="h-1.5 rounded-full bg-[var(--bg-soft)] mb-5 overflow-hidden">
        <div className="h-full rounded-full" style={{ width: `${((idx + (picked !== null ? 1 : 0)) / questions.length) * 100}%`, background: "linear-gradient(90deg,var(--accent),var(--accent-2))", transition: "width .3s" }} />
      </div>
      <div className="card p-5">
        <p className="text-lg font-bold leading-relaxed mb-5" style={{ unicodeBidi: "plaintext" }}>{q.question}</p>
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
                {opt}
                {picked !== null && i === q.correctIndex && " ✓"}
                {picked !== null && i === picked && i !== q.correctIndex && " ✗"}
              </button>
            );
          })}
        </div>
        {picked !== null && (
          <div className={`mt-4 p-4 rounded-xl text-sm leading-relaxed ${picked === q.correctIndex ? "bg-[rgba(52,211,153,.1)] border border-[var(--good)]" : "bg-[rgba(248,113,113,.08)] border border-[var(--bad)]"}`}>
            <p className="font-black mb-1">{picked === q.correctIndex ? "✅ صح يا بطل!" : "❌ غلط، ركز في الشرح:"}</p>
            <p className="whitespace-pre-line text-[var(--text)]" style={{ unicodeBidi: "plaintext" }}>{q.explanation}</p>
          </div>
        )}
      </div>
      {picked !== null && (
        <button onClick={next} className="btn btn-primary w-full mt-4">
          {idx + 1 >= questions.length ? "شوف نتيجتك 🏁" : "السؤال اللي بعده ⬅"}
        </button>
      )}
    </div>
  );
}
