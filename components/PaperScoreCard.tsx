"use client";

import { useEffect, useState } from "react";
import { myAppealsFor } from "@/lib/appeals";
import { effectiveTotal, readPaperRecord, type AppealMark, type PaperRecord } from "@/lib/paper-record";

/**
 * كارت نتيجة الورقة المحفوظة: بيقرا نتيجة التسليم من الجهاز، وبيطبّق أي تظلم
 * المستر عدّل درجته، فالمجموع اللي الطالب بيشوفه بيتحدّث لوحده.
 */
export default function PaperScoreCard({
  recordKey,
  appealPrefix,
  compact = false,
  version,
  specTotal,
}: {
  /** مفتاح ثابت للورقة (زي comp/physics) — عشان النتيجة تفضل موجودة بعد أي سحبة جديدة */
  recordKey: string;
  appealPrefix?: string;
  compact?: boolean;
  /** بيتغيّر لما النتيجة المحفوظة تتحدث (شاشة النتيجة بعد التسليم) */
  version?: string;
  /** الدرجة الكاملة في المواصفة، عشان نقول ليه المجموع أقل منها */
  specTotal?: number;
}) {
  const [record, setRecord] = useState<PaperRecord | null>(null);
  const [appeals, setAppeals] = useState<AppealMark[]>([]);

  useEffect(() => {
    setRecord(readPaperRecord(recordKey));
    let alive = true;
    void myAppealsFor(appealPrefix ?? recordKey).then((rows) => {
      if (!alive) return;
      setAppeals(
        rows.map((a) => ({ questionId: a.question_id, finalMark: a.final_mark, status: a.status, createdAt: a.created_at }))
      );
    });
    return () => {
      alive = false;
    };
  }, [recordKey, appealPrefix, version]);

  if (!record) return null;
  const eff = effectiveTotal(record, appeals);
  const openFailed = eff.open.filter((e) => e.status === "failed" || e.status === "empty");
  const openPending = eff.open.filter((e) => e.status === "pending");

  return (
    <div className={`card p-4 ${compact ? "mb-3" : "mb-4"} text-sm`}>
      <p className="font-black mb-1">
        النتيجة المحفوظة بعد التظلمات: {eff.total} من {eff.max}
      </p>
      {typeof specTotal === "number" && Math.round(eff.max * 100) / 100 !== specTotal ? (
        <p className="text-[11px] text-[var(--text-dim)]">
          الـ{Math.round(eff.max * 100) / 100} = {record.mcqMax} اختياري +{" "}
          {Math.round((eff.max - record.mcqMax) * 100) / 100} مقالي. الـ{specTotal} الكاملة ناقصة{" "}
          {Math.round((specTotal - eff.max) * 100) / 100} مش متصححة لسه.
        </p>
      ) : null}
      {openPending.length ? (
        <p className="text-[11px] text-[var(--text-dim)]">مقالي لسه بيتصحح ({openPending.length}) — المجموع هيزيد لما يخلص.</p>
      ) : null}
      {openFailed.length ? (
        <p className="text-[11px] text-[var(--bad)]">
          {openFailed.length} مقالي مش داخل في المجموع (مش متصحح) — مش محسوب صفر، وبيتصحح عند المستر.
        </p>
      ) : null}
      {eff.corrected.length ? (
        <div className="mt-2">
          <p className="text-[11px] text-[var(--good)]">اتعدلت درجة {eff.corrected.length} مقالي بعد التظلم، والمجموع فوق محدّث:</p>
          <ul className="text-[11px] text-[var(--text-dim)] list-disc pr-4">
            {eff.corrected.map((c) => (
              <li key={c.questionId}>
                {c.from === null ? (
                  <>بقت <span className="font-bold text-[var(--text)]">{c.to}</span></>
                ) : (
                  <>
                    من {c.from} إلى <span className="font-bold text-[var(--text)]">{c.to}</span>
                  </>
                )}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
