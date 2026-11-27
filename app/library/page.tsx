"use client";

import { useMemo, useState } from "react";
import { supabaseConfigured } from "@/lib/supabase/client";

type Doc = { title: string; subject: string; kind: string; size: string };

const seed: Doc[] = [
  { title: "مذكرة قوانين الفيزياء — الباب الأول", subject: "الفيزياء", kind: "مذكرة", size: "PDF" },
  { title: "جداول الاتزان الكيميائي وحسابات Kc", subject: "الكيمياء", kind: "ملخص", size: "PDF" },
  { title: "قوانين الجبر والهندسة الفراغية", subject: "الرياضيات", kind: "ملخص", size: "PDF" },
  { title: "أهم كلمات اللغة الإنجليزية Units 1-3", subject: "الإنجليزي", kind: "مذكرة", size: "PDF" },
];

const kinds = ["الكل", "مذكرة", "ملخص", "كتاب", "امتحان"];

export default function LibraryPage() {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState("الكل");
  const configured = supabaseConfigured();

  const results = useMemo(
    () => seed.filter((d) => (kind === "الكل" || d.kind === kind) && (query.trim() === "" || d.title.includes(query.trim()))),
    [query, kind]
  );

  return (
    <div>
      <h1 className="text-2xl font-black mb-1">📂 مكتبة الملفات</h1>
      <p className="text-[var(--text-dim)] text-sm mb-4">كتب ومذكرات وملخصات PDF — وابحث فيها بسرعة</p>

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="🔍 ابحث عن ملف أو درس..."
        className="w-full card p-3 mb-3 bg-[var(--card)] outline-none focus:border-[var(--accent)] text-sm"
      />
      <div className="flex gap-2 mb-5 overflow-x-auto">
        {kinds.map((k) => (
          <button key={k} onClick={() => setKind(k)} className={`chip whitespace-nowrap ${kind === k ? "!border-[var(--accent)] !text-white" : ""}`}>{k}</button>
        ))}
      </div>

      <div className="space-y-2 mb-6">
        {results.map((d, i) => (
          <div key={i} className="card p-3 flex items-center gap-3">
            <span className="text-2xl">📄</span>
            <div className="flex-1">
              <p className="font-bold text-sm">{d.title}</p>
              <p className="text-xs text-[var(--text-dim)]">{d.subject} • {d.kind}</p>
            </div>
            <span className="chip">{d.size}</span>
          </div>
        ))}
        {results.length === 0 && <p className="text-center text-[var(--text-dim)] text-sm py-6">مفيش نتايج لـ «{query}»</p>}
      </div>

      <div className="card p-5">
        <h2 className="font-black mb-1">⬆️ ارفع ملفك</h2>
        {configured ? (
          <p className="text-sm text-[var(--text-dim)]">ارفع PDF من جهازك وهيتحفظ في حسابك على المنصة ويتشارك مع أصحابك.</p>
        ) : (
          <p className="text-sm text-[var(--text-dim)]">
            رفع الملفات بيشتغل لما نوصّل قاعدة البيانات (Supabase) — الميزة جاهزة في الكود ومحتاجة بس بيانات المشروع.
          </p>
        )}
        <button disabled={!configured} className="btn btn-primary w-full mt-3 disabled:opacity-40">اختر ملف PDF</button>
      </div>
    </div>
  );
}
