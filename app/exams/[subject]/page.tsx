import Link from "@/components/HardLink";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSubject, subjects } from "@/lib/content";
import { QuizQuestion } from "@/lib/content/types";
import QuizRunner from "@/components/QuizRunner";
import TimedExam from "@/components/TimedExam";
import KeepRunId from "@/components/KeepRunId";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ subject: string }> }): Promise<Metadata> {
  const { subject: id } = await params;
  const subject = getSubject(id);
  if (!subject) return { title: "تدريب" };
  const desc = `تدريب وامتحان مؤقت في ${subject.title} لتالتة ثانوي: أسئلة عشوائية بتصحيح فوري وشرح.`;
  return {
    title: `امتحان ${subject.title}`,
    description: desc,
    alternates: { canonical: `/exams/${subject.id}` },
    openGraph: { title: `امتحان ${subject.title} | هذاكر معاك`, description: desc, url: `/exams/${subject.id}`, siteName: "هذاكر معاك", locale: "ar_EG", type: "website" },
  };
}

const EXAM_COUNT = 15;

// مولد عشوائية محدد بالـ seed — نفس الرابط (نفس r) يرجّع نفس الأسئلة، فالريفريش ميضيعش الامتحان
function hashSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// أول ظهور بس لكل نص سؤال — ممنوع نفس الصيغة مرتين في السحبة
function dedupByStem(pool: QuizQuestion[]): QuizQuestion[] {
  const seen = new Set<string>();
  return pool.filter((q) => {
    const k = q.question.trim();
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

function sample<T>(arr: T[], n: number, rand: () => number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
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

  const all = dedupByStem(subject.lessons.flatMap((l) => l.quiz as QuizQuestion[]));
  const timed = mode === "timed";
  const runId = r || Math.random().toString(36).slice(2, 8);
  const quiz = sample(all, EXAM_COUNT, mulberry32(hashSeed(`${subject.id}:${runId}`)));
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
      <KeepRunId runId={runId} />
      {timed ? (
        <TimedExam
          key={runId}
          quizId={`exam-timed/${subject.id}/${runId}`}
          scoreId={`exam-timed/${subject.id}`}
          questions={quiz}
          minutes={20}
        />
      ) : (
        <QuizRunner
          key={runId}
          quizId={`exam/${subject.id}/${runId}`}
          scoreId={`exam/${subject.id}`}
          questions={quiz}
        />
      )}
    </div>
  );
}

export function generateStaticParams() {
  return subjects.map((s) => ({ subject: s.id }));
}
