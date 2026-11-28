import Link from "@/components/HardLink";
import { notFound } from "next/navigation";
import { getSubject, subjects } from "@/lib/content";
import { QuizQuestion } from "@/lib/content/types";
import QuizRunner from "@/components/QuizRunner";
import TimedExam from "@/components/TimedExam";

export const dynamic = "force-dynamic";

const EXAM_COUNT = 15;

function sample<T>(arr: T[], n: number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(n, copy.length));
}

export default async function SubjectExamPage({
  params,
  searchParams,
}: {
  params: Promise<{ subject: string }>;
  searchParams: Promise<{ mode?: string; r?: string }>;
}) {
  const { subject: subjectId } = await params;
  const { mode, r } = await searchParams;
  const subject = getSubject(subjectId);
  if (!subject) return notFound();

  const all = subject.lessons.flatMap((l) => l.quiz as QuizQuestion[]);
  const quiz = sample(all, EXAM_COUNT);
  const timed = mode === "timed";
  const runId = r || Math.random().toString(36).slice(2, 8);
  const newQuestionsHref = `/exams/${subject.id}${timed ? "?mode=timed&" : "?"}r=${Math.random().toString(36).slice(2, 8)}`;

  return (
    <div>
      <Link href="/exams" className="text-sm text-[var(--text-dim)]">→ كل الامتحانات</Link>
      <div className="flex items-center justify-between mt-2 mb-4 gap-3">
        <h1 className="text-xl font-black">
          {timed ? "⏱ امتحان مؤقت" : "📝 تدريب شامل"} — {subject.icon} {subject.title}
        </h1>
        <Link href={newQuestionsHref} className="chip text-xs whitespace-nowrap">🔄 أسئلة جديدة</Link>
      </div>
      {timed ? (
        <TimedExam key={runId} quizId={`exam-timed/${subject.id}/${runId}`} questions={quiz} minutes={20} />
      ) : (
        <QuizRunner key={runId} quizId={`exam/${subject.id}/${runId}`} questions={quiz} />
      )}
    </div>
  );
}

export function generateStaticParams() {
  return subjects.map((s) => ({ subject: s.id }));
}
