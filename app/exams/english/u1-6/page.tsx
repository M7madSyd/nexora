import Link from "@/components/HardLink";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EN_U1_6_FOCUSED } from "@/lib/content";
import QuizRunner from "@/components/QuizRunner";

export const dynamic = "force-dynamic";

const PAPER = EN_U1_6_FOCUSED.find((l) => l.id === "eng-practice-u1-6");

const DESC =
  "ورقة تدريب على إنجليزي الوحدات ١–٦: قواعد ومفردات وقطعة قراءة، ١٤ سؤال اختيار من متعدد بتصحيح فوري وشرح بعد كل إجابة. مش ورقة وزارة.";

export const metadata: Metadata = {
  title: "تدريب مركّز على الوحدات ١–٦ — إنجليزي",
  description: DESC,
  alternates: { canonical: "/exams/english/u1-6" },
  openGraph: {
    title: "تدريب مركّز على الوحدات ١–٦ — إنجليزي | هذاكر معاك",
    description: DESC,
    url: "/exams/english/u1-6",
    siteName: "هذاكر معاك",
    locale: "ar_EG",
    type: "website",
  },
};

export default function EnglishU16Page() {
  if (!PAPER) return notFound();
  const count = PAPER.quiz.length;

  return (
    <div>
      <Link href="/exams" className="text-sm text-[var(--text-dim)]">→ الامتحانات</Link>
      <h1 className="text-xl font-black mt-2 mb-1">تدريب مركّز على الوحدات ١–٦ — إنجليزي</h1>
      <p className="text-xs text-[var(--text-dim)] mb-3">
        {count} سؤال اختيار من متعدد • قواعد ومفردات وقطعة قراءة • تصحيح فوري وشرح بعد كل إجابة
      </p>

      <div className="card p-3 mb-4 text-xs leading-relaxed text-[var(--text-dim)]">
        <b className="text-[var(--text)]">ورقة تدريب، مش ورقة وزارة:</b> الأسئلة على الوحدات ١–٦ بس، ومفيش أي سؤال من
        الوحدات ٧–١٢. الـ{count} سؤال كلهم بيتعرضوا في كل محاولة، وكل سؤال بيقولك ليه الإجابة صح وليه الخيار اللي جنبها
        غلط أول ما تجاوب.
      </div>

      <QuizRunner quizId="exam/english/u1-6" scoreId="exam/english/u1-6" questions={PAPER.quiz} />

      <div className="mt-8 space-y-2">
        <h2 className="font-black text-sm">الورق الوزاري الكامل</h2>
        <Link href="/exams/english/comprehensive" className="card p-3 block text-sm">
          امتحان إنجليزي شامل — من نماذج الوزارة الاسترشادية ٢٠٢٦ (نموذج ١ ونموذج ٢)
        </Link>
      </div>
    </div>
  );
}
