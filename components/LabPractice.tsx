"use client";

import { useState } from "react";
import Icon from "./Icon";
import type { QuizQuestion } from "../lib/content/types";

export default function LabPractice({ questions, labTitle }: { questions: QuizQuestion[]; labTitle: string }) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [open, setOpen] = useState(false);
  if (!questions.length) return null;
  const done = Object.keys(answers).length;
  const correct = questions.filter((q) => answers[q.id] === q.correctIndex).length;
  return (
    <div className="bg-[var(--bg-soft)] rounded-xl p-4 border border-[var(--border)] mt-4">
      <button onClick={() => setOpen(!open)} className="flex items-center justify-between w-full text-right">
        <span className="font-bold text-sm inline-flex items-center gap-1.5"><Icon name="exams" size={16} /> اتمرن على التجربة ({questions.length} أسئلة من امتحان درس الكتاب)</span>
        <span className="chip text-xs">{open ? "إخفاء ▲" : "ابدأ ▼"}</span>
      </button>
      {open && (
        <div className="mt-3 space-y-4">
          {questions.map((q, qi) => {
            const picked = answers[q.id];
            return (
              <div key={q.id + "#" + qi}>
                <p className="text-sm font-bold mb-2">{qi + 1}) {q.question}</p>
                <div className="grid sm:grid-cols-2 gap-2">
                  {q.options.map((opt, oi) => {
                    let cls = "chip text-xs text-right";
                    if (picked !== undefined) {
                      if (oi === q.correctIndex) cls += " border-green-500 text-green-500";
                      else if (oi === picked) cls += " border-red-500 text-red-500";
                    }
                    return (
                      <button key={oi} disabled={picked !== undefined} onClick={() => setAnswers({ ...answers, [q.id]: oi })} className={cls}>
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {picked !== undefined && <p className="text-xs text-[var(--text-dim)] mt-1">{picked === q.correctIndex ? "✅ " : "❌ "}{q.explanation}</p>}
              </div>
            );
          })}
          {done === questions.length && (
            <p className="text-sm font-black text-center">نتيجتك: {correct} من {questions.length} {correct === questions.length ? "🏆 ممتاز!" : correct >= questions.length / 2 ? "👍 كويس، راجع الغلط فوق" : "📖 راجع درس الكتاب وحاول تاني"}</p>
          )}
        </div>
      )}
    </div>
  );
}
