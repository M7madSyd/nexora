import Link from "@/components/HardLink";
import Icon from "@/components/Icon";
import { stories } from "@/lib/content/stories";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "الحكايات",
  description: "مكتبة حكايات وقصص أدبية بفصول مرتبة وملخصات واختبارات.",
  alternates: { canonical: "/stories" },
  openGraph: { title: "الحكايات | هذاكر معاك", description: "مكتبة حكايات وقصص أدبية بفصول مرتبة وملخصات واختبارات.", url: "/stories", siteName: "هذاكر معاك", locale: "ar_EG", type: "website" },
};


export default function StoriesPage() {
  return (
    <div>
      <h1 className="text-2xl font-black mb-1"><Icon name="stories" size={22} className="inline-block ml-1" /> الحكايات المقروءة</h1>
      <p className="text-[var(--text-dim)] text-sm mb-5">البطل يروي قصته بنفسه فصلًا فصلًا — اقرأ واستمتع واتعلم</p>

      <div className="grid md:grid-cols-2 gap-4">
        {stories.map((s) => (
          <Link key={s.id} href={`/stories/${s.id}`} className="card p-6 block hover:bg-[var(--card-hover)] transition">
            <p className="text-4xl mb-3">{s.icon}</p>
            <h2 className="font-black text-lg mb-1">{s.title}</h2>
            <p className="text-sm text-[var(--text-dim)] mb-3">{s.description}</p>
            <span className="text-[var(--accent)] text-sm font-bold">{s.chapters.length} فصل — ابدأ القراءة ⬅</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
