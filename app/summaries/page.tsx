import Link from "@/components/HardLink";
import { subjects } from "@/lib/content";

import type { Metadata } from "next";
import Icon from "@/components/Icon";
import { summaryBooks } from "@/lib/content/summaries";

export const metadata: Metadata = {
  title: "ملخصات",
  description: "ملخصات مراجعة لمواد تالتة ثانوي.",
  alternates: { canonical: "/summaries" },
  openGraph: { title: "ملخصات | هذاكر معاك", description: "ملخصات مراجعة لمواد تالتة ثانوي.", url: "/summaries", siteName: "هذاكر معاك", locale: "ar_EG", type: "website" },
};


export default function SummariesPage() {
  return (
    <div>
      <h1 className="text-2xl font-black mb-1"><Icon name="summaries" size={22} className="inline-block ml-1" /> الشروحات والملخصات</h1>
      <p className="text-[var(--text-dim)] text-sm mb-5">مراجعة مركزة لكل درس — القوانين والأفكار اللي بتيجي في الامتحان</p>
      <section className="mb-8">
        <h2 className="font-black mb-1">ملخصات الكتب</h2>
        <p className="text-xs text-[var(--text-dim)] mb-3">ملخص كل باب: النقط المهمة، القوانين، والتمارين بإجاباتها — باب واحد لكل مرة.</p>
        {summaryBooks().length === 0 ? (
          <div className="card p-4 text-sm text-[var(--text-dim)]">أول ملخص (الفيزياء) قيد الإعداد، وهيظهر هنا أول ما يوصل.</div>
        ) : (
          <div className="space-y-2">
            {summaryBooks().map((b) => (
              <Link key={b.id} href={`/summaries/book/${b.id}`} className="card p-4 flex items-center justify-between hover:border-[var(--accent)] transition">
                <span>
                  <span className="font-bold block">{b.title}</span>
                  <span className="text-xs text-[var(--text-dim)]">
                    {b.subtitle ? `${b.subtitle} • ` : ""}{b.chapters.length} بابًا
                  </span>
                </span>
                <span className="chip">افتح</span>
              </Link>
            ))}
          </div>
        )}
      </section>
      <div className="space-y-6">
        {subjects.map((s) => (
          <div key={s.id}>
            <h2 className="font-black mb-2">{s.icon} {s.title}</h2>
            <div className="space-y-2">
              {s.lessons.filter((l) => l.review.length > 0).map((l) => (
                <Link key={l.id} href={`/subjects/${s.id}/${l.id}`} className="card p-3 flex items-center justify-between hover:border-[var(--accent)] transition">
                  <span className="font-bold text-sm">{l.title}</span>
                  <span className="chip"><Icon name="summaries" size={13} /> مراجعة</span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
