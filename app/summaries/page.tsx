import Link from "@/components/HardLink";
import { subjects } from "@/lib/content";

import type { Metadata } from "next";
import Icon from "@/components/Icon";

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
