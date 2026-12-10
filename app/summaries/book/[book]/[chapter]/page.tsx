import Link from "@/components/HardLink";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { summaryBooks, getSummaryChapter } from "@/lib/content/summaries";
import { Inline } from "@/components/MathText";
import SummarySections from "@/components/SummarySections";

export const dynamic = "force-static";

export function generateStaticParams() {
  return summaryBooks().flatMap((b) => b.chapters.map((c) => ({ book: b.id, chapter: c.id })));
}

export async function generateMetadata({ params }: { params: Promise<{ book: string; chapter: string }> }): Promise<Metadata> {
  const { book: b, chapter: c } = await params;
  const hit = getSummaryChapter(b, c);
  if (!hit) return { title: "ملخص" };
  return {
    title: `${hit.chapter.title} — ملخص ${hit.book.title}`,
    description: hit.chapter.intro ?? `ملخص ${hit.chapter.title}`,
    alternates: { canonical: `/summaries/book/${hit.book.id}/${hit.chapter.id}` },
  };
}

export default async function SummaryChapterPage({ params }: { params: Promise<{ book: string; chapter: string }> }) {
  const { book: b, chapter: c } = await params;
  const hit = getSummaryChapter(b, c);
  if (!hit) notFound();
  const { book, chapter } = hit;
  return (
    <div dir="rtl" className="text-[17px] leading-loose">
      <Link href={`/summaries/book/${book.id}`} className="text-sm text-[var(--text-dim)]">→ {book.title}</Link>
      <h1 className="text-2xl font-black mt-2 mb-1">{chapter.title}</h1>
      <p className="text-xs text-[var(--text-dim)] mb-4">
        ملخص — المصدر: {book.source.book}
        {book.source.note ? ` (${book.source.note})` : ""}
      </p>
      {chapter.intro && <p className="mb-4"><Inline text={chapter.intro} /></p>}

      <SummarySections sections={chapter.sections} quizId={`summary/${book.id}/${chapter.id}`} subjectId={book.subject} />
    </div>
  );
}
