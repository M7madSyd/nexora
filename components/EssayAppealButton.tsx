"use client";

import { useState } from "react";
import { createAppeal } from "@/lib/appeals";

/**
 * «تظلم» على درجة مقالي بعد التسليم. بيبعت الطلب للمستر ومعاه الإجابة ودرجة
 * الذكاء الاصطناعي وسببها، والدرجة النهائية بتظهر في كارت النتيجة بعد ما
 * المستر يعدّلها.
 */
export default function EssayAppealButton({
  quizId,
  questionId,
  questionText,
  essayText,
  aiGrade,
  aiMax,
  aiReason,
}: {
  quizId: string;
  questionId: string;
  questionText: string;
  essayText: string;
  aiGrade: number | null;
  aiMax: number;
  aiReason: string | null;
}) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [note, setNote] = useState("");

  async function send() {
    setState("sending");
    const r = await createAppeal({
      quizId,
      questionId,
      questionText,
      essayText,
      aiGrade,
      aiMax,
      aiReason,
      aiModel: null,
    });
    if (!r.ok) {
      setState("error");
      setNote(r.error === "signin" ? "التظلم محتاج تكون داخل بحسابك." : `ماتسجلش: ${r.error ?? "خطأ"}`);
      return;
    }
    setState("sent");
  }

  if (state === "sent") {
    return <p className="text-[11px] text-[var(--good)] mt-1">✓ التظلم اتسجل ووصل لقايمة المستر. الدرجة النهائية هتظهر هنا.</p>;
  }
  return (
    <div className="mt-1">
      <button onClick={send} disabled={state === "sending"} className="btn btn-ghost text-[11px] disabled:opacity-50">
        {state === "sending" ? "بنسجل…" : "مش مقتنع بالدرجة — تظلم"}
      </button>
      {state === "error" && <p className="text-[11px] text-[var(--bad)] mt-1">{note}</p>}
    </div>
  );
}
