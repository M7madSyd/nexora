import Link from "@/components/HardLink";
import Icon, { SUBJECT_ICONS } from "@/components/Icon";
import { subjects, totalQuestions } from "@/lib/content";
import { modelPapers } from "@/lib/content/model-papers";
import { arabicReal2026 } from "@/lib/content/arabic-real-2026";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "الامتحانات",
  description: "امتحانات تدريبية بأسلوب الوزارة لكل مواد تالتة ثانوي، بأسئلة عشوائية من بنك أكبر في كل محاولة.",
  alternates: { canonical: "/exams" },
  openGraph: { title: "الامتحانات | هذاكر معاك", description: "امتحانات تدريبية بأسلوب الوزارة لكل مواد تالتة ثانوي، بأسئلة عشوائية من بنك أكبر في كل محاولة.", url: "/exams", siteName: "هذاكر معاك", locale: "ar_EG", type: "website" },
};


export default function ExamsPage() {
  return (
    <div>
      <h1 className="text-2xl font-black mb-1"><Icon name="exams" size={22} className="inline-block ml-1" /> الامتحانات والأسئلة</h1>
      <p className="text-[var(--text-dim)] text-sm mb-5">
        15 سؤالًا عشوائيًا من كل دروس المادة — اختار: تدريب بتصحيح فوري وشرح بعد كل سؤال، أو امتحان مؤقت (20 دقيقة) من غير إجابات لحد التسليم
      </p>
      <div className="space-y-3">
        {subjects.map((s) => (
          <div key={s.id} className="card p-4 flex items-center gap-4">
            <span className="text-[var(--accent)]"><Icon name={SUBJECT_ICONS[s.id] ?? "book"} size={30} strokeWidth={1.6} /></span>
            <div className="flex-1 min-w-0">
              <h2 className="font-black">{s.title}</h2>
              <p className="text-xs text-[var(--text-dim)] truncate">{s.description}</p>
              <p className="text-xs text-[var(--text-dim)] mt-1">{totalQuestions(s)} سؤال</p>
            </div>
            <div className="flex flex-col gap-2 shrink-0">
              {["chemistry", "physics"].includes(s.id) && (
                <Link href={`/exams/${s.id}/comprehensive`} className="btn btn-primary text-xs px-3 py-2 text-center">📝 امتحان شامل</Link>
              )}
              {s.id === "math" && (
                <>
                  <Link href="/exams/mathpure/comprehensive" className="btn btn-primary text-xs px-3 py-2 text-center">📝 امتحان شامل — بحتة</Link>
                  <Link href="/exams/model/applied-maths-2026-model1" className="btn btn-primary text-xs px-3 py-2 text-center">📝 امتحان شامل — تطبيقية</Link>
                </>
              )}
              <Link href={`/exams/${s.id}?mode=timed`} className={`btn text-xs px-3 py-2 text-center ${["chemistry", "physics", "arabic"].includes(s.id) ? "btn-ghost" : "btn-primary"}`}>⏱ امتحان مؤقت</Link>
              <Link href={`/exams/${s.id}`} className="btn btn-ghost text-xs px-3 py-2 text-center">تدريب</Link>
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-lg font-black mt-8 mb-1">أوراق النماذج الوزارية</h2>
      <p className="text-xs text-[var(--text-dim)] mb-3">
        أوراق كاملة بالأسئلة اللي في النموذج الوزاري نفسه، بترتيب الأقسام ودرجة كل سؤال، وبمفتاح إجابة لكل سؤال متاح.
      </p>
      <div className="space-y-2">
        {[...modelPapers, arabicReal2026].sort((a, b) => (a.label === b.label ? 0 : a.label < b.label ? -1 : 1)).map((p) => (
          <Link key={p.id} href={`/exams/model/${p.id}`} className="card p-4 flex items-center gap-3">
            <div className="flex-1 min-w-0">
              <p className="font-black text-sm">{p.title}</p>
              <p className="text-xs text-[var(--text-dim)]">
                {p.label} • {p.marksTotal} درجة • {p.sections.reduce((n, s) => n + s.items.length, 0)} سؤال
                {p.reviewOnly ? " • مراجعة بلا تصحيح آلي" : p.kind === "practice" ? " • ورقة تدريب إضافية" : " • على مواصفة ٢٠٢٦"}
              </p>
            </div>
            <span className="chip text-xs whitespace-nowrap">افتح</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
