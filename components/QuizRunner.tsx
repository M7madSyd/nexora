"use client";

import { useMemo, useState } from "react";
import { QuizQuestion } from "@/lib/content/types";
import { recordScore } from "@/lib/local";

type Answer = { picked: number; correct: boolean };

export default function QuizRunner({
  quizId,
  questions,
  title,
}: {
  quizId: string;
  questions: QuizQuestion[];
  title: string;
}) {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [done, setDone] = useState(false);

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
        <button onClick={restart} className="btn btn-primary w-full">🔄 أعد الامتحان</button>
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
