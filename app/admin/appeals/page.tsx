"use client";

import { useEffect, useState } from "react";
import { pendingAppeals, regradeAppeal, type Appeal } from "@/lib/appeals";

export default function AdminAppealsPage() {
  const [rows, setRows] = useState<Appeal[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [marks, setMarks] = useState<Record<string, string>>({});
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  async function load() {
    const r = await pendingAppeals();
    if (!r.ok) {
      setError(r.error ?? "تعذر التحميل");
      setRows([]);
      return;
    }
    setError(null);
    setRows(r.rows);
  }

  useEffect(() => {
    void load();
  }, []);

  async function save(a: Appeal, status: "regraded" | "closed") {
    const raw = (marks[a.id] ?? "").trim();
    const mark = Number(raw.replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))));
    if (status === "regraded" && (!raw || Number.isNaN(mark))) {
      setMsg("اكتب الدرجة النهائية الأول");
      return;
    }
    setSaving(a.id);
    const r = await regradeAppeal(a.id, Number.isNaN(mark) ? 0 : mark, notes[a.id] ?? "", status);
    setSaving(null);
    if (!r.ok) {
      setMsg(`ماحفظتش: ${r.error ?? "خطأ"}`);
      return;
    }
    setMsg(status === "regraded" ? "اتحفظت الدرجة" : "اتقفل الطلب");
    await load();
  }

  return (
    <div dir="rtl" className="text-[17px] leading-loose">
      <h1 className="text-2xl font-black mb-1">طلبات التظلم</h1>
      <p className="text-sm text-[var(--text-dim)] mb-4">
        الطلبات اللي مستنية مراجعة. كل طلب فيه إجابة الطالب، ودرجة الذكاء الاصطناعي وسببها، وخانة للدرجة النهائية والملاحظة.
      </p>
      {msg && <p className="card p-3 mb-3 text-sm">{msg}</p>}
      {error && (
        <div className="card p-4 mb-3 text-sm">
          <p className="font-bold mb-1">تعذر تحميل الطلبات</p>
          <p className="text-[var(--text-dim)]">{error}</p>
          <p className="text-[var(--text-dim)] mt-2">
            لو الجدول لسه مش موجود، شغّل <code>supabase/appeals.sql</code> في SQL editor. ولو انت مش داخل بحساب أدمن، سجّل دخول بحساب المالك.
          </p>
        </div>
      )}
      {rows === null && !error && <p className="text-sm text-[var(--text-dim)]">بيحمّل…</p>}
      {rows && rows.length === 0 && !error && <div className="card p-4 text-sm">مفيش طلبات مستنية دلوقتي.</div>}
      <div className="space-y-3">
        {(rows ?? []).map((a) => (
          <div key={a.id} className="card p-4">
            <p className="text-xs text-[var(--text-dim)] mb-2">
              {a.quiz_id} • {new Date(a.created_at).toLocaleString("ar-EG")} • {a.question_id}
            </p>
            <p className="font-bold mb-2">{a.question_text}</p>
            <div className="card p-3 mb-2 bg-[var(--bg-soft)]">
              <p className="text-xs text-[var(--text-dim)] mb-1">إجابة الطالب</p>
              <p className="whitespace-pre-wrap">{a.essay_text}</p>
            </div>
            <div className="card p-3 mb-3 bg-[var(--bg-soft)]">
              <p className="text-xs text-[var(--text-dim)] mb-1">
                درجة الذكاء الاصطناعي: {a.ai_grade ?? "—"} من {a.ai_max ?? "—"}
                {a.ai_model ? ` • ${a.ai_model}` : ""}
              </p>
              <p className="whitespace-pre-wrap text-sm">{a.ai_reason ?? "مفيش سبب محفوظ"}</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                value={marks[a.id] ?? ""}
                onChange={(e) => setMarks((m) => ({ ...m, [a.id]: e.target.value }))}
                inputMode="decimal"
                placeholder="الدرجة النهائية"
                className="rounded-lg border border-[var(--border)] bg-[var(--bg-soft)] px-3 py-2 text-sm flex-1"
              />
              <input
                value={notes[a.id] ?? ""}
                onChange={(e) => setNotes((n) => ({ ...n, [a.id]: e.target.value }))}
                placeholder="ملاحظة (تظهر للطالب)"
                className="rounded-lg border border-[var(--border)] bg-[var(--bg-soft)] px-3 py-2 text-sm flex-[2]"
              />
            </div>
            <div className="flex gap-2 mt-2">
              <button onClick={() => save(a, "regraded")} disabled={saving === a.id} className="btn btn-primary flex-1 disabled:opacity-50">
                {saving === a.id ? "بيحفظ…" : "احفظ الدرجة"}
              </button>
              <button onClick={() => save(a, "closed")} disabled={saving === a.id} className="btn btn-ghost flex-1 disabled:opacity-50">
                اقفل من غير تعديل
              </button>
            </div>
          </div>
        ))}
      </div>
      <p className="text-xs text-[var(--text-dim)] mt-6">
        نفس القايمة كـ JSON: <code>/api/appeals/pending</code> (بيرجع ٤٠٣ لو مش أدمن).
      </p>
    </div>
  );
}
