import Icon from "@/components/Icon";
import StoriesShelf from "@/components/stories/StoriesShelf";
import { stories } from "@/lib/content/stories";
import { MC_BOOK_CHAPTERS } from "@/lib/content/monte-cristo-book";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "الحكايات",
  description: "مكتبة حكايات وقصص أدبية بفصول مرتبة وملخصات واختبارات.",
  alternates: { canonical: "/stories" },
  openGraph: { title: "الحكايات | هذاكر معاك", description: "مكتبة حكايات وقصص أدبية بفصول مرتبة وملخصات واختبارات.", url: "/stories", siteName: "هذاكر معاك", locale: "ar_EG", type: "website" },
};

export default function StoriesPage() {
  const shelf = stories.map((s) => ({
    id: s.id,
    title: s.title,
    enTitle: s.enTitle,
    description: s.description,
    // Monte Cristo's real chapter list is the 12-chapter ministry book list,
    // which is also what its progress store tracks.
    chapterIds: s.id === "monte-cristo" ? MC_BOOK_CHAPTERS.map((c) => c.id) : s.chapters.map((c) => c.id),
  }));
  return (
    <div>
      <h1 className="text-2xl font-black mb-1"><Icon name="stories" size={22} className="inline-block ml-1" /> الحكايات المقروءة</h1>
      <p className="text-[var(--text-dim)] text-sm mb-5">البطل يروي قصته بنفسه فصلًا فصلًا — اقرأ واستمتع واتعلم</p>
      <StoriesShelf stories={shelf} />
    </div>
  );
}
