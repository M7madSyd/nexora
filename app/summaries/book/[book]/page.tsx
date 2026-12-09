import Link from "@/components/HardLink";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { summaryBooks, getSummaryBook } from "@/lib/content/summaries";

export const dynamic = "force-static";

export function generateStaticParams() {
  return summaryBooks().map((b) => ({ book: b.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ book: string }> }): Promise<Metadata> {
  const { book: id } = await params;
  const book = getSummaryBook(id);
  if (!book) return { title: "ملخص" };
  return {
    title: `ملخص ${book.title}`,
    description: `${book.subtitle ?? "ملخص"} — ${book.chapters.length} بابًا، نقط أساسية وتمارين بإجاباتها.`,
    alternates: { canonical: `/summaries/book/${book.id}` },
  };
}

export default async function SummaryBookPage({ params }: { params: Promise<{ book: string }> }) {
  const { book: id } = await params;
  const book = getSummaryBook(id);
  if (!book) notFound();
  return (
    <div dir="rtl">
      <Link href="/summaries" className="text-sm text-[var(--text-dim)]">→ كل الملخصات</Link>
      <h1 className="text-2xl font-black mt-2 mb-1">{book.title}</h1>
      {book.subtitle && <p className="text-sm text-[var(--text-dim)] mb-1">{book.subtitle}</p>}
      <p className="text-xs text-[var(--text-dim)] mb-5">
        المصدر: {book.source.book}
        {book.source.edition ? ` — ${book.source.edition}` : ""}
        {book.source.note ? ` — ${book.source.note}` : ""}
      </p>
      <div className="space-y-2">
        {book.chapters.map((c) => (
          <Link key={c.id} href={`/summaries/book/${book.id}/${c.id}`} className="card p-4 flex items-center justify-between hover:border-[var(--accent)] transition">
            <span>
              <span className="font-bold block">{c.title}</span>
              <span className="text-xs text-[var(--text-dim)]">
                {c.sections.length} أقسام • {c.sections.reduce((n, s) => n + s.exercises.length, 0)} تمرين
              </span>
            </span>
            <span className="chip">افتح</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
