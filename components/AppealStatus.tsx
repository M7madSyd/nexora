"use client";

import { useEffect, useState } from "react";
import { myAppeals, APPEAL_STATUS_LABEL, type Appeal } from "@/lib/appeals";

/** The student's appeal status for one paper. Renders nothing until an appeal exists. */
export default function AppealStatus({ quizId }: { quizId: string }) {
  const [rows, setRows] = useState<Appeal[]>([]);

  useEffect(() => {
    let alive = true;
    void myAppeals(quizId).then((r) => {
      if (alive) setRows(r);
    });
    return () => {
      alive = false;
    };
  }, [quizId]);

  if (!rows.length) return null;
  return (
    <div className="card p-4 mt-3 text-sm">
      <p className="font-bold mb-2">تظلماتك على الورقة دي</p>
      <ul className="space-y-2">
        {rows.map((a) => (
          <li key={a.id}>
            <span className="chip text-[11px] ml-1">{APPEAL_STATUS_LABEL[a.status]}</span>
            <span className="text-[var(--text-dim)]">
              {a.final_mark !== null ? `الدرجة النهائية: ${a.final_mark}` : `درجة الذكاء الاصطناعي: ${a.ai_grade ?? "—"} من ${a.ai_max ?? "—"}`}
            </span>
            {a.admin_note && <span className="block text-[var(--text-dim)]">ملاحظة المراجع: {a.admin_note}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
