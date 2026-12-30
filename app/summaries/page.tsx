import Link from "@/components/HardLink";
import { subjects } from "@/lib/content";

import type { Metadata } from "next";
import Icon from "@/components/Icon";
import { summaryBooks } from "@/lib/content/summaries";
import SummariesIndex, { type SumSubject } from "@/components/SummariesIndex";

export const metadata: Metadata = {
  title: "ملخصات",
  description: "ملخصات مراجعة لمواد تالتة ثانوي.",
  alternates: { canonical: "/summaries" },
  openGraph: { title: "ملخصات | هذاكر معاك", description: "ملخصات مراجعة لمواد تالتة ثانوي.", url: "/summaries", siteName: "هذاكر معاك", locale: "ar_EG", type: "website" },
};

/** «8 أبواب» مش «8 بابًا» — والعدد الصغير ليه صيغته. */
function chaptersLabel(n: number): string {
  if (n === 1) return "باب واحد";
  if (n === 2) return "بابين";
  if (n <= 10) return `${n} أبواب`;
  return `${n} بابًا`;
}

/**
 * «الأيام» في الملخصات كانت مداخل متشابهة مش باين الفرق بينها: شرح كامل للقصة
 * وشرح فصلًا فصلًا. بنفصلهم بعنوانين تحت نفس الباب.
 */
function subLabel(subjectId: string, lessonId: string): string | undefined {
  if (subjectId !== "arabic") return undefined;
  if (lessonId === "ar-qissa" || lessonId === "alayam-part2") return "الشرح الكامل للقصة (جزء أول وتاني)";
  if (lessonId.startsWith("ar-ayyam-")) return "شرح الفصول بالتفصيل";
  return undefined;
}

export default function SummariesPage() {
  const books = summaryBooks();
  const ARABIC_GROUP_ORDER = [
    "📖 قراءة عامة", "📚 قراءة أدبية", "✏️ النحو", "📝 النصوص", "🎼 النصوص المقررة", "🎭 القصة", "✨ البلاغة", "📜 الأدب", "🧪 قصائد",
  ];
  const sumSubjects: SumSubject[] = subjects.map((s) => ({
    id: s.id,
    title: s.title,
    icon: s.icon,
    groupOrder: s.id === "arabic" ? ARABIC_GROUP_ORDER : undefined,
    lessons: s.lessons
      .filter((l) => l.review.length > 0)
      .map((l) => ({ id: l.id, title: l.title, group: l.group, sub: subLabel(s.id, l.id) })),
  }));

  return (
    <div>
      <h1 className="text-2xl font-black mb-1"><Icon name="summaries" size={22} className="inline-block ml-1" /> الشروحات والملخصات</h1>
      <p className="text-[var(--text-dim)] text-sm mb-5">مراجعة مركزة لكل درس — القوانين والأفكار اللي بتيجي في الامتحان</p>
      <section className="mb-8">
        <h2 className="font-black mb-1">ملخصات الكتب</h2>
        <p className="text-xs text-[var(--text-dim)] mb-3">ملخص كل باب: النقط المهمة، القوانين، والتمارين بإجاباتها — باب واحد لكل مرة.</p>
        {books.length === 0 ? (
          <div className="card p-4 text-sm text-[var(--text-dim)]">أول ملخص (الفيزياء) قيد الإعداد، وهيظهر هنا أول ما يوصل.</div>
        ) : (
          <div className="space-y-2">
            {books.map((b) => (
              <Link key={b.id} href={`/summaries/book/${b.id}`} className="card p-4 flex items-center justify-between hover:border-[var(--accent)] transition">
                <span>
                  <span className="font-bold block">{b.title}</span>
                  <span className="text-xs text-[var(--text-dim)]">
                    {b.subtitle ? `${b.subtitle} • ` : ""}{chaptersLabel(b.chapters.length)}
                  </span>
                </span>
                <span className="chip">افتح</span>
              </Link>
            ))}
          </div>
        )}
      </section>
      <h2 className="font-black mb-1">ملخصات الدروس</h2>
      <p className="text-xs text-[var(--text-dim)] mb-3">اختار المادة من التبويبات، وافتح الباب اللي عايزه.</p>
      <SummariesIndex subjects={sumSubjects} />
    </div>
  );
}
