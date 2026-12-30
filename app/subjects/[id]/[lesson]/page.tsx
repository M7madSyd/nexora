import Link from "@/components/HardLink";
import Icon, { SUBJECT_ICONS } from "@/components/Icon";
import { notFound } from "next/navigation";
import { getSubject, getLesson, subjects } from "@/lib/content";
import { lessonNotes } from "@/lib/content/lesson-notes";
import LessonView from "@/components/LessonView";
import type { Metadata } from "next";

export default async function LessonPage({ params }: { params: Promise<{ id: string; lesson: string }> }) {
  const { id, lesson } = await params;
  const subject = getSubject(id);
  const les = getLesson(id, lesson);
  if (!subject || !les) return notFound();
  // ترتيب الدروس زي ما هي في المادة نفسها (نفس ترتيب صفحة المادة)
  const at = subject.lessons.findIndex((l) => l.id === les.id);
  const prev = at > 0 ? subject.lessons[at - 1] : undefined;
  const next = at >= 0 && at < subject.lessons.length - 1 ? subject.lessons[at + 1] : undefined;
  // دروس بنك الأسئلة مفيهاش ملخص مكتوب: بنعرض نقطها من مراجعة باب الكتاب من السيرفر
  const notes = lessonNotes(subject.id, les.id);
  return (
    <div>
      <Link href={`/subjects/${subject.id}`} className="text-sm text-[var(--text-dim)] inline-flex items-center gap-1">→ <Icon name={SUBJECT_ICONS[subject.id] ?? "book"} size={16} /> {subject.title}</Link>
      <h1 className="text-2xl font-black mt-2 mb-4">{les.title}</h1>
      <LessonView
        subjectId={subject.id}
        lesson={les}
        prev={prev ? { id: prev.id, title: prev.title } : undefined}
        next={next ? { id: next.id, title: next.title } : undefined}
        notes={notes ?? undefined}
      />
    </div>
  );
}

export function generateStaticParams() {
  return subjects.flatMap((s) => s.lessons.map((l) => ({ id: s.id, lesson: l.id })));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ id: string; lesson: string }> }): Promise<Metadata> {
  const { id, lesson } = await params;
  const subject = getSubject(id);
  const les = getLesson(id, lesson);
  if (!subject || !les) return {};
  const first = les.review?.[0]?.points?.[0] || subject.description;
  const desc = `${subject.title} — ${les.title}. ` + first.replace(/\s+/g, " ").slice(0, 140);
  const url = `/subjects/${subject.id}/${les.id}`;
  return {
    title: les.title,
    description: desc,
    alternates: { canonical: url },
    openGraph: { title: `${les.title} | ${subject.title}`, description: desc, url, siteName: "هذاكر معاك", locale: "ar_EG", type: "article" },
  };
}
