"use client";

import { useState } from "react";
import type { QuizQuestion } from "@/lib/content/types";
import { Inline } from "./MathText";
import { QuestionFigures, optionLabel } from "./QuestionMedia";
import { queueAnswersForReview } from "@/lib/sync";
import { queueLocalAnswers } from "@/lib/local";

/**
 * بعد تسليم أي ورقة: الأسئلة اللي إجابتها غلط أو اتسابت فاضية،
 * بالإجابة الصح والشرح، وزرار يبعتها لطابور المراجعة.
 */
export default function WrongAnswers({
  items,
}: {
  items: { q: QuizQuestion; chosen: number | null }[];
}) {
  const wrong = items.filter(({ q, chosen }) => chosen === null || chosen !== q.correctIndex);
  const [state, setState] = useState<"idle" | "saving" | "done">("idle");

  if (!wrong.length) {
    return (
      <div className="card p-4 mb-4 text-sm">
        <p className="font-black mb-1">مفيش ولا سؤال غلط في الورقة دي 🎉</p>
        <p className="text-xs text-[var(--text-dim)]">كل الأسئلة اللي جاوبتها صح.</p>
      </div>
    );
  }

  const ids = wrong.map(({ q }) => q.id);

  async function queue() {
    setState("saving");
    queueLocalAnswers(ids);
    await queueAnswersForReview(ids);
    setState("done");
  }

  return (
    <div className="card p-4 mb-4 text-sm">
      <p className="font-black mb-1">الأسئلة اللي غلطت فيها ({wrong.length})</p>
      <p className="text-xs text-[var(--text-dim)] mb-3">
        دي الأسئلة اللي إجابتها غلط أو سيبتها فاضية، ومعاها الإجابة الصح والشرح.
      </p>
      <div className="space-y-3">
        {wrong.map(({ q, chosen }, i) => (
          <div key={q.id + "#" + i} className="border-t pt-3" style={{ borderColor: "var(--bg-soft)" }}>
            <p className="font-bold mb-1" style={{ unicodeBidi: "plaintext" }}>
              <Inline text={q.question} />
            </p>
            <QuestionFigures q={q} />
            <p className="text-[var(--bad)] mb-1">
              {chosen === null ? "سيبتها من غير إجابة" : <>إجابتك: <Inline text={optionLabel(q, chosen)} /></>}
            </p>
            <p className="text-[var(--good)]">✓ الصح: <Inline text={optionLabel(q, q.correctIndex)} /></p>
            {q.explanation ? (
              <p className="text-[var(--text-dim)] mt-1"><Inline text={q.explanation} /></p>
            ) : null}
          </div>
        ))}
      </div>
      <button onClick={queue} disabled={state !== "idle"} className="btn btn-primary w-full mt-3 text-sm">
        {state === "idle" ? "اسألني على دول بعدين" : state === "saving" ? "بنسجّل…" : "تمام، حطيتهم في طابور المراجعة"}
      </button>
      {state === "done" ? (
        <p className="text-xs text-[var(--text-dim)] mt-2">
          هتلاقي الأسئلة دي في <a href="/review" className="underline">صفحة المراجعة</a>.
        </p>
      ) : null}
    </div>
  );
}
