"use client";

import { useEffect, useState } from "react";
import { Lesson } from "@/lib/content/types";
import Link from "@/components/HardLink";
import { lessonPool } from "@/lib/quiz-pool";
import QuizRunner from "./QuizRunner";
import FavoriteButton from "./FavoriteButton";
import Icon from "./Icon";
import MathLine from "./MathText";
import { markLessonRead } from "@/lib/progress";
import LessonAIExplain from "./LessonAIExplain";

export type LessonNeighbour = { id: string; title: string };

export default function LessonView({
  subjectId,
  lesson,
  prev,
  next,
}: {
  subjectId: string;
  lesson: Lesson;
  prev?: LessonNeighbour;
  next?: LessonNeighbour;
}) {
  const hasExplain = !!lesson.explain?.length;
  // البنك الفعلي بعد إزالة الأسئلة المتكررة — نفس الرقم اللي QuizRunner بيسحب منه
  const bank = lessonPool(lesson.quiz);
  // المراجعة الأول: الطالب بيفتح الدرس يذاكر، مش يدخل على سؤال على طول
  const [tab, setTab] = useState<"explain" | "quiz" | "review">(
    hasExplain ? "explain" : lesson.review.length > 0 ? "review" : lesson.quiz.length > 0 ? "quiz" : "review"
  );
  useEffect(() => {
    markLessonRead(subjectId, lesson.id);
  }, [subjectId, lesson.id]);
  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-2 mb-4">
        {hasExplain && <button onClick={() => setTab("explain")} className={`btn flex-1 inline-flex items-center justify-center gap-1.5 ${tab === "explain" ? "btn-primary" : "btn-ghost"}`}><Icon name="book" size={18} /> الشرح</button>}
        {bank.length > 0 && <button onClick={() => setTab("quiz")} className={`btn flex-1 inline-flex items-center justify-center gap-1.5 ${tab === "quiz" ? "btn-primary" : "btn-ghost"}`}><Icon name="exams" size={18} /> {bank.length > 20 ? `امتحان الدرس (${bank.length} سؤال)` : `امتحان الدرس (${bank.length})`}</button>}
        <button onClick={() => setTab("review")} className={`btn flex-1 inline-flex items-center justify-center gap-1.5 ${tab === "review" ? "btn-primary" : "btn-ghost"}`}><Icon name="note" size={18} /> مراجعة</button>
        <div className="sm:shrink-0"><FavoriteButton id={`${subjectId}/${lesson.id}`} /></div>
      </div>
      <LessonAIExplain subjectId={subjectId} lessonId={lesson.id} />
      {tab === "explain" && lesson.explain ? (
        <ExplainView units={lesson.explain} />
      ) : tab === "quiz" ? (
        lesson.quiz.length > 0 ? (
          <QuizRunner quizId={`${subjectId}/${lesson.id}`} questions={lesson.quiz} />
        ) : (
          <div className="card p-6 text-center text-[var(--text-dim)]">الكويز ده لسه بيتجهز، قريبًا</div>
        )
      ) : (
        <div className="space-y-4">
          {lesson.review.map((sec, i) => (
            <div key={i} className="card p-5">
              <h3 className="font-black mb-2 grad-text"><MathLine text={sec.heading} /></h3>
              <ul className="space-y-2 text-sm leading-relaxed">
                {sec.points.map((p, j) => (
                  p.startsWith("$$") ? <li key={j}><MathLine text={p} /></li> : <li key={j} className="flex gap-2"><span className="text-[var(--accent)]">◆</span><MathLine text={p} /></li>
                ))}
              </ul>
            </div>
          ))}
          {bank.length > 0 && (
            <button onClick={() => setTab("quiz")} className="btn btn-primary w-full">
              ابدأ امتحان الدرس ({Math.min(bank.length, 20)} سؤال)
            </button>
          )}
        </div>
      )}

      {(prev || next) && (
        <div className="flex gap-2 mt-6">
          {prev ? (
            <Link href={`/subjects/${subjectId}/${prev.id}`} className="card p-3 flex-1 min-w-0 hover:border-[var(--accent)] transition">
              <span className="block text-[11px] text-[var(--text-dim)]">→ الدرس اللي قبله</span>
              <span className="block font-bold text-sm truncate">{prev.title}</span>
            </Link>
          ) : (
            <span className="flex-1" />
          )}
          {next ? (
            <Link href={`/subjects/${subjectId}/${next.id}`} className="card p-3 flex-1 min-w-0 text-left hover:border-[var(--accent)] transition">
              <span className="block text-[11px] text-[var(--text-dim)]">الدرس اللي بعده ←</span>
              <span className="block font-bold text-sm truncate">{next.title}</span>
            </Link>
          ) : (
            <span className="flex-1" />
          )}
        </div>
      )}
    </div>
  );
}

function ExplainView({ units }: { units: NonNullable<Lesson["explain"]> }) {
  return (
    <div className="space-y-4">
      {units.map((u, i) => (
        <section key={i} className="card p-5">
          <div className="flex items-baseline justify-between gap-2 mb-2">
            <h3 className="font-black grad-text"><MathLine text={u.title} /></h3>
            {u.source && <span className="text-[11px] text-[var(--text-dim)] whitespace-nowrap">{u.source}</span>}
          </div>
          {u.intro && <p className="text-sm leading-relaxed mb-3"><MathLine text={u.intro} /></p>}
          <ol className="space-y-2 text-sm leading-relaxed list-none">
            {u.steps.map((s, j) => (
              <li key={j} className="flex gap-2">
                <span className="text-[var(--accent)] font-black shrink-0">{j + 1}.</span>
                <span><MathLine text={s} /></span>
              </li>
            ))}
          </ol>
          {u.example && (
            <div className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--bg-soft)] p-4">
              <p className="text-xs font-black text-[var(--accent)] mb-2">مثال محلول</p>
              <p className="text-sm font-bold mb-2"><MathLine text={u.example.question} /></p>
              <ol className="space-y-1.5 text-sm leading-relaxed list-none">
                {u.example.steps.map((s, j) => (
                  <li key={j} className="flex gap-2">
                    <span className="text-[var(--text-dim)] shrink-0">{j + 1}.</span>
                    <span><MathLine text={s} /></span>
                  </li>
                ))}
              </ol>
              <p className="mt-2 text-sm font-black"><span className="text-[var(--good)]">الإجابة: </span><MathLine text={u.example.answer} /></p>
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
