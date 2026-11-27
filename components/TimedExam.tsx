"use client";

import { useEffect, useRef, useState } from "react";
import { QuizQuestion } from "@/lib/content/types";
import { recordScore } from "@/lib/local";

export default function TimedExam({
  quizId,
  questions,
  minutes,
}: {
  quizId: string;
  questions: QuizQuestion[];
  minutes: number;
}) {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<(number | null)[]>(() => questions.map(() => null));
  const [left, setLeft] = useState(minutes * 60);
  const [done, setDone] = useState(false);
  const submitted = useRef(false);

  const score = picked.filter((p, i) => p !== null && p === questions[i].correctIndex).length;
  const answered = picked.filter((p) => p !== null).length;

  function finish() {
    if (submitted.current) return;
    submitted.current = true;
    setDone(true);
    recordScore(quizId, score, questions.length);
  }

  useEffect(() => {
    if (done) return;
    const t = setInterval(() => {
      setLeft((s) => {
        if (s <= 1) {
          clearInterval(t);
          finish();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);

  const mm = Math.floor(left / 60);
  const ss = left % 60;
  const urgent = left <= 120;

  if (done) {
    const pct = Math.round((score / questions.length) * 100);
    const cheer =
      pct >= 85 ? "وحش 🔥 نتيجة تفتح النفس!" : pct >= 60 ? "كويس جدًا 💪 لسه شوية وتوصل للقمة" : "مشكلة ولا يهمك — راجع الشرح وارجع تاني، هتعرفها 😌";
    return (
      <div>
        <div className="card p-6 text-center mb-4">
          <div className="text-5xl mb-2">{pct >= 60 ? "🏆" : "📖"}</div>
          <h2 className="text-2xl font-black mb-1">نتيجتك: {score} من {questions.length}</h2>
          <p className="grad-text text-xl font-black mb-1">{pct}%</p>
          <p className="text-[var(--text-dim)]">{cheer}</p>
          <p className="text-xs text-[var(--text-dim)] mt-2">جاوبت على {answered} من {questions.length} سؤال</p>
        </div>
        <h3 className="font-black mb-3">مراجعة الإجابات:</h3>
        <div className="space-y-3">
          {questions.map((m, i) => {
            const p = picked[i];
            const ok = p === m.correctIndex;
            return (
              <div key={m.id} className={`card p-4 text-sm ${ok ? "" : "border !border-[var(--bad)]"}`}>
                <p className="font-bold mb-2" style={{ unicodeBidi: "plaintext" }}>
                  {ok ? "✅" : "❌"} {i + 1}. {m.question}
                </p>
                {!ok && (
                  <p className="text-[var(--bad)] mb-1">
                    إجابتك: {p === null ? "سيبتها من غير إجابة" : m.options[p]}
                  </p>
                )}
                <p className="text-[var(--good)]">✓ الصح: {m.options[m.correctIndex]}</p>
                <p className="text-[var(--text-dim)] whitespace-pre-line mt-1" style={{ unicodeBidi: "plaintext" }}>{m.explanation}</p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const q = questions[idx];

  return (
    <div>
      <div className="flex items-center justify-between mb-3 text-sm">
        <span className="text-[var(--text-dim)]">سؤال {idx + 1} من {questions.length} • جاوبت {answered}</span>
        <span className={`chip font-black ${urgent ? "!border-[var(--bad)] text-[var(--bad)]" : ""}`} dir="ltr">
          ⏱ {mm}:{ss.toString().padStart(2, "0")}
        </span>
      </div>
      <div className="h-1.5 rounded-full bg-[var(--bg-soft)] mb-5 overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{ width: `${(left / (minutes * 60)) * 100}%`, background: urgent ? "var(--bad)" : "linear-gradient(90deg,var(--accent),var(--accent-2))", transition: "width 1s linear" }}
        />
      </div>
      <div className="card p-5">
        <p className="text-lg font-bold leading-relaxed mb-5" style={{ unicodeBidi: "plaintext" }}>{q.question}</p>
        <div className="space-y-3">
          {q.options.map((opt, i) => {
            const sel = picked[idx] === i;
            return (
              <button
                key={i}
                onClick={() => setPicked((prev) => prev.map((v, vi) => (vi === idx ? i : v)))}
                className={`card p-4 w-full text-right font-bold transition hover:border-[var(--accent)] ${sel ? "!border-[var(--accent)] text-[var(--text)]" : ""}`}
              >
                <span className="ml-2 text-[var(--text-dim)]">{["أ", "ب", "ج", "د"][i]}.</span>
                {opt}
              </button>
            );
          })}
        </div>
        <div className="flex gap-2 mt-5">
          <button onClick={() => setIdx((i) => Math.max(0, i - 1))} disabled={idx === 0} className="btn btn-ghost flex-1 disabled:opacity-40">
            → السابق
          </button>
          {idx + 1 < questions.length ? (
            <button onClick={() => setIdx((i) => i + 1)} className="btn btn-primary flex-1">
              التالي ←
            </button>
          ) : (
            <button onClick={finish} className="btn btn-primary flex-1">
              سلّم الامتحان 🏁
            </button>
          )}
        </div>
      </div>
      <button onClick={finish} className="w-full text-center text-xs text-[var(--text-dim)] mt-3 underline">
        تسليم مبكر
      </button>
    </div>
  );
}
