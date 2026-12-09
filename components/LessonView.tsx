"use client";

import { useEffect, useState } from "react";
import { Lesson } from "@/lib/content/types";
import QuizRunner from "./QuizRunner";
import FavoriteButton from "./FavoriteButton";
import Icon from "./Icon";
import MathLine from "./MathText";
import { markLessonRead } from "@/lib/progress";

export default function LessonView({ subjectId, lesson }: { subjectId: string; lesson: Lesson }) {
  const [tab, setTab] = useState<"quiz" | "review">(lesson.quiz.length > 0 ? "quiz" : "review");
  useEffect(() => {
    markLessonRead(subjectId, lesson.id);
  }, [subjectId, lesson.id]);
  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-2 mb-4">
        {lesson.quiz.length > 0 && <button onClick={() => setTab("quiz")} className={`btn flex-1 inline-flex items-center justify-center gap-1.5 ${tab === "quiz" ? "btn-primary" : "btn-ghost"}`}><Icon name="exams" size={18} /> {lesson.quiz.length > 20 ? `امتحان الدرس (${lesson.quiz.length} سؤال)` : `امتحان الدرس (${lesson.quiz.length})`}</button>}
        <button onClick={() => setTab("review")} className={`btn flex-1 inline-flex items-center justify-center gap-1.5 ${tab === "review" ? "btn-primary" : "btn-ghost"}`}><Icon name="note" size={18} /> مراجعة</button>
        <div className="sm:shrink-0"><FavoriteButton id={`${subjectId}/${lesson.id}`} /></div>
      </div>
      {tab === "quiz" ? (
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
        </div>
      )}
    </div>
  );
}
