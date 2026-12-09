"use client";

import type { QuizQuestion } from "@/lib/content/types";

/** العلامة اللي بتتعرض جنب الاختيار: نفس العلامة المطبوعة في صورة السؤال لو معروفة. */
export function markerOf(q: { optionMarkers?: string[] }, i: number): string {
  return q.optionMarkers?.[i] ?? ["أ", "ب", "ج", "د"][i] ?? "";
}

/** نص الاختيار زي ما هو، ولو الاختيار جوه صورة السؤال بنعرض علامته المطبوعة. */
export function optionLabel(q: { options: string[]; optionMarkers?: string[] }, i: number | null): string {
  if (i === null || i === undefined) return "";
  const t = (q.options[i] ?? "").trim();
  return t || markerOf(q, i);
}

/** صور الأشكال المرافقة للسؤال (سؤال الوزارة الأصلي). */
export function QuestionFigures({ q }: { q: QuizQuestion }) {
  const figs = q.figures ?? [];
  if (!figs.length) return null;
  return (
    <div className="space-y-2 my-3">
      {figs.map((src, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={src + i}
          src={src}
          alt={`شكل السؤال ${i + 1}`}
          loading="lazy"
          className="w-full max-w-md mx-auto rounded-xl border border-[var(--border)] bg-white"
        />
      ))}
    </div>
  );
}

/** سطر المصدر الظاهر تحت كل سؤال: مين اللي حط السؤال وأصله. */
export function SourceLine({ q }: { q: QuizQuestion }) {
  if (!q.source) return null;
  return (
    <p className="text-[11px] text-[var(--text-dim)] mt-3 leading-relaxed">
      المصدر: {q.sourceUrl ? (
        <a href={q.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline">{q.source}</a>
      ) : (
        q.source
      )}
      {q.bookHeading ? <> — الكتاب: {q.bookHeading}{q.bookPage ? ` (${q.bookPage})` : ""}</> : null}
    </p>
  );
}

/** صورة مفتاح الإجابة المطبوعة في ملف الوزارة + التصنيف + الملاحظة. */
export function AnswerKeyBlock({ q }: { q: QuizQuestion }) {
  return (
    <div className="mt-3">
      {q.difficulty ? (
        <p className="text-[11px] text-[var(--text-dim)]">التصنيف: {q.difficulty} — تصنيف بقواعد آلية مش مراجَع من مدرس.</p>
      ) : null}
      {q.note ? <p className="text-[11px] text-[var(--text-dim)] mt-1">ملاحظة: {q.note}</p> : null}
      {q.answerKey ? (
        <details className="mt-2">
          <summary className="text-xs text-[var(--accent)] cursor-pointer">{q.answerKeyLabel || "شوف صورة مفتاح الإجابة من ملف الوزارة"}</summary>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={q.answerKey}
            alt={q.answerKeyLabel || "مفتاح الإجابة من ملف الوزارة"}
            loading="lazy"
            className="mt-2 w-full rounded-xl border border-[var(--border)] bg-white"
          />
        </details>
      ) : null}
    </div>
  );
}
