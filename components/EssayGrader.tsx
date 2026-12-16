"use client";

import { useEffect, useState } from "react";
import { Inline } from "./MathText";
import { aiReasonText } from "@/lib/ai/messages";
import { createAppeal } from "@/lib/appeals";

type RubricRow = { label: string; awarded: number; max: number; note?: string };

type Reply = {
  ok?: boolean;
  /** السؤال لسه من غير نموذج إجابة معتمد: بيتصحح عند المستر ومفيش درجة. */
  needsTeacher?: boolean;
  mark?: number | null;
  max?: number;
  feedback?: string;
  breakdown?: RubricRow[];
  confidence?: number | null;
  stub?: boolean;
  left?: number | null;
  reason?: string;
  cap?: number;
};

/**
 * One essay question: the student writes the answer, the AI gives a preliminary
 * mark and feedback, and the student can appeal. The mark here never becomes a
 * final mark by itself; the appeal is what reaches the teacher.
 */
export default function EssayGrader({
  subjectId,
  quizId,
  questionId,
  questionText,
  maxMarks,
  percent = false,
}: {
  subjectId: string;
  quizId: string;
  questionId: string;
  questionText: string;
  maxMarks: number;
  /** الكتاب مش مطبوع فيه درجة للسؤال: التقدير بيتعرض بالنسبة المئوية بدل درجة مخترعة. */
  percent?: boolean;
}) {
  const draftKey = `nexora:essay:${quizId}:${questionId}`;
  const [answer, setAnswer] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [reply, setReply] = useState<Reply | null>(null);
  const [appeal, setAppeal] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [appealNote, setAppealNote] = useState("");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(draftKey);
      if (saved) setAnswer(saved);
    } catch {
      // a draft that cannot be read is not an error worth showing
    }
  }, [draftKey]);

  function write(text: string) {
    setAnswer(text);
    try {
      window.localStorage.setItem(draftKey, text);
    } catch {
      // ignore: the answer still works for this session
    }
  }

  async function grade() {
    setStatus("loading");
    setReply(null);
    setAppeal("idle");
    try {
      const res = await fetch("/api/ai/grade-essay", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ subjectId, quizId, questionId, questionText, answer, maxMarks }),
      });
      const data = (await res.json()) as Reply;
      setReply(data);
      setStatus(res.ok && data.ok ? "ok" : "err");
      // نحفظ التقدير عشان التسليم يستخدمه بدل ما يصرف سْلوت تصحيح تاني
      if (res.ok && data.ok && !data.needsTeacher) {
        try {
          window.localStorage.setItem(
            `nexora:essaygrade:${quizId}:${questionId}`,
            JSON.stringify({
              answer: answer.trim(),
              mark: data.mark ?? null,
              max: data.max ?? maxMarks,
              breakdown: data.breakdown,
              feedback: data.feedback,
              confidence: data.confidence ?? null,
              at: new Date().toISOString(),
            })
          );
        } catch {
          // التخزين مش متاح: التسليم هيصحح تاني، مش مشكلة
        }
      }
    } catch {
      setReply({ reason: "network" });
      setStatus("err");
    }
  }

  async function sendAppeal() {
    setAppeal("sending");
    const r = await createAppeal({
      quizId,
      questionId,
      questionText,
      essayText: answer,
      aiGrade: typeof reply?.mark === "number" ? reply.mark : null,
      aiMax: maxMarks,
      aiReason: [
        reply?.feedback ?? "",
        reply?.breakdown?.length
          ? "بنود التصحيح: " + reply.breakdown.map((b) => `${b.label} ${b.awarded}/${b.max}`).join(" — ")
          : "",
        typeof reply?.confidence === "number" ? `ثقة الموديل: ${Math.round(reply.confidence * 100)}٪` : "",
      ]
        .filter(Boolean)
        .join("\n") || null,
      aiModel: reply?.stub ? "stub" : null,
    });
    if (!r.ok) {
      setAppeal("error");
      setAppealNote(r.error === "signin" ? "التظلم محتاج تكون داخل بحسابك." : `ماتسجلش: ${r.error ?? "خطأ"}`);
      return;
    }
    setAppeal("sent");
    setAppealNote("");
  }

  const canGrade = answer.trim().length >= 20 && status !== "loading";

  return (
    <div className="mt-3">
      <label className="block text-xs text-[var(--text-dim)] mb-1">اكتب إجابتك هنا</label>
      <textarea
        value={answer}
        onChange={(e) => write(e.target.value)}
        rows={5}
        placeholder="اكتب الإجابة بأسلوبك…"
        className="w-full rounded-xl p-3 text-sm bg-black/20 border border-[var(--border)] focus:border-[var(--accent)] outline-none"
      />
      <div className="flex flex-wrap items-center gap-2 mt-2">
        <button onClick={grade} disabled={!canGrade} className="btn btn-ghost text-sm disabled:opacity-50">
          {status === "loading" ? "بنصحح…" : "صحّح إجابتي بالذكاء الاصطناعي"}
        </button>
        <span className="text-[11px] text-[var(--text-dim)]">{answer.trim().length} حرف</span>
        {typeof reply?.left === "number" && status === "ok" && (
          <span className="text-[11px] text-[var(--text-dim)]">فاضل لك {reply.left} تصحيح النهاردة</span>
        )}
      </div>

      {status === "err" && (
        <p className="text-sm text-[var(--text-dim)] mt-2">{aiReasonText(reply?.reason, reply?.cap)}</p>
      )}

      {status === "ok" && reply?.needsTeacher && (
        <div className="card p-4 mt-3 text-sm">
          <p className="font-bold mb-1">📝 محتاج مراجعة مدرس</p>
          <p className="text-[var(--text-dim)] leading-loose">
            {reply.feedback ??
              "السؤال ده لسه من غير نموذج إجابة وبنود تصحيح معتمدة، فمش بيتصحح آليًا. إجابتك محفوظة، والتصحيح عند المستر."}
          </p>
        </div>
      )}

      {status === "ok" && reply && !reply.needsTeacher && (
        <div className="card p-4 mt-3 text-sm">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="chip text-[11px]">🤖 تقدير مبدئي</span>
            {reply.stub ? (
              <span className="chip text-[11px]">نسخة تجريبية</span>
            ) : percent ? (
              <span className="font-black">{reply.mark}٪</span>
            ) : (
              <span className="font-black">{reply.mark} من {reply.max ?? maxMarks}</span>
            )}
          </div>
          {reply.breakdown?.length ? (
            <table className="w-full text-xs mb-2">
              <thead>
                <tr className="text-[var(--text)]">
                  <th className="text-right p-1">بند التصحيح</th>
                  <th className="p-1">الدرجة</th>
                </tr>
              </thead>
              <tbody>
                {reply.breakdown.map((row, i) => (
                  <tr key={i}>
                    <td className="text-right p-1">
                      {row.label}
                      {row.note ? <span className="block text-[10px] text-[var(--text-dim)]">{row.note}</span> : null}
                    </td>
                    <td className="p-1 text-center font-bold">{row.awarded} من {row.max}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : null}
          <div className="space-y-1 leading-loose text-[var(--text-dim)]">
            {(reply.feedback ?? "").split("\n").filter((l) => l.trim()).map((line, i) => (
              <p key={i}><Inline text={line} /></p>
            ))}
          </div>
          {typeof reply.confidence === "number" ? (
            <p className="text-[11px] text-[var(--text-dim)] mt-2">
              ثقة الموديل في التقدير: {Math.round(reply.confidence * 100)}٪
            </p>
          ) : null}
          <p className="text-[11px] text-[var(--text-dim)] mt-2">
            ده تقدير مبدئي بالذكاء الاصطناعي، مش درجة نهائية، ومش داخل في درجة الورقة.
          </p>
          {reply.stub ? (
            <p className="text-[11px] text-[var(--text-dim)] mt-1">التظلم بيفتح لما التصحيح الحقيقي يشتغل.</p>
          ) : appeal === "sent" ? (
            <p className="text-sm mt-3">✓ طلب المراجعة اتسجل. المستر هو اللي هيحدد الدرجة النهائية، والرد هيظهر هنا.</p>
          ) : (
            <div className="mt-3">
              <button onClick={sendAppeal} disabled={appeal === "sending"} className="btn btn-ghost text-sm disabled:opacity-50">
                {appeal === "sending" ? "بنسجل…" : "مش مقتنع بالدرجة — تظلم"}
              </button>
              {appeal === "error" && <p className="text-sm text-[var(--bad)] mt-2">{appealNote}</p>}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
