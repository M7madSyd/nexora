"use client";

import { useState } from "react";
import { Inline } from "./MathText";
import { aiReasonText } from "@/lib/ai/messages";

type Reply = {
  ok?: boolean;
  text?: string;
  stub?: boolean;
  left?: number | null;
  reason?: string;
  cap?: number;
};

/**
 * «اشرحلي الدرس» — asks the server for a simplified explanation of this lesson.
 * The label under the answer is part of the deal: the student must know this is
 * the AI's wording, not the book's.
 */
export default function LessonAIExplain({ subjectId, lessonId }: { subjectId: string; lessonId: string }) {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [reply, setReply] = useState<Reply | null>(null);

  async function ask() {
    setStatus("loading");
    setReply(null);
    try {
      const res = await fetch("/api/ai/explain", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ subjectId, lessonId }),
      });
      const data = (await res.json()) as Reply;
      if (!res.ok || !data.ok) {
        setReply(data);
        setStatus("err");
        return;
      }
      setReply(data);
      setStatus("ok");
    } catch {
      setReply({ reason: "network" });
      setStatus("err");
    }
  }

  return (
    <div className="mt-3">
      <button
        onClick={ask}
        disabled={status === "loading"}
        className="btn btn-ghost w-full inline-flex items-center justify-center gap-2 disabled:opacity-60"
      >
        <span aria-hidden>✨</span>
        {status === "loading" ? "بنجهز الشرح…" : status === "ok" ? "اطلب شرح تاني" : "اشرحلي الدرس"}
      </button>

      {status === "err" && (
        <div className="card p-4 mt-3 text-sm">
          <p className="text-[var(--text-dim)]">{aiReasonText(reply?.reason, reply?.cap)}</p>
        </div>
      )}

      {status === "ok" && reply?.text && (
        <div className="card p-4 mt-3 text-sm">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="chip text-[11px]">✨ شرح بالذكاء الاصطناعي</span>
            <span className="chip text-[11px]">مش من الكتاب المدرسي</span>
            {reply.stub && <span className="chip text-[11px]">نسخة تجريبية</span>}
            {typeof reply.left === "number" && (
              <span className="text-[11px] text-[var(--text-dim)]">فاضل لك {reply.left} النهاردة</span>
            )}
          </div>
          <div className="space-y-2 leading-loose">
            {reply.text.split("\n").filter((l) => l.trim()).map((line, i) => (
              <p key={i}><Inline text={line} /></p>
            ))}
          </div>
          <p className="text-[11px] text-[var(--text-dim)] mt-3">
            الشرح ده صياغة الذكاء الاصطناعي على نقط الدرس. لو حاجة اختلفت مع الكتاب، الكتاب هو المرجع.
          </p>
        </div>
      )}
    </div>
  );
}
