import Link from "@/components/HardLink";
import { notFound } from "next/navigation";
import { getSubject, getLesson, subjects } from "@/lib/content";
import LessonView from "@/components/LessonView";

export default async function LessonPage({ params }: { params: Promise<{ id: string; lesson: string }> }) {
  const { id, lesson } = await params;
  const subject = getSubject(id);
  const les = getLesson(id, lesson);
  if (!subject || !les) return notFound();
  return (
    <div>
      <Link href={`/subjects/${subject.id}`} className="text-sm text-[var(--text-dim)]">→ {subject.icon} {subject.title}</Link>
      <h1 className="text-2xl font-black mt-2 mb-4">{les.title}</h1>
      <LessonView subjectId={subject.id} lesson={les} />
    </div>
  );
}

export function generateStaticParams() {
  return subjects.flatMap((s) => s.lessons.map((l) => ({ id: s.id, lesson: l.id })));
}
