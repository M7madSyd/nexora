"use client";

import { useState } from "react";
import { Lesson } from "@/lib/content/types";
import QuizRunner from "./QuizRunner";
import FavoriteButton from "./FavoriteButton";

export default function LessonView({ subjectId, lesson }: { subjectId: string; lesson: Lesson }) {
  const [tab, setTab] = useState<"quiz" | "review">("quiz");
  return (
    <div>
      <div className="flex gap-2 mb-4">
        <button onClick={() => setTab("quiz")} className={`btn flex-1 ${tab === "quiz" ? "btn-primary" : "btn-ghost"}`}>📝 {lesson.quiz.length > 20 ? `امتحانات الدرس (${lesson.quiz.length} سؤال)` : `امتحان الدرس (${lesson.quiz.length})`}</button>
        <button onClick={() => setTab("review")} className={`btn flex-1 ${tab === "review" ? "btn-primary" : "btn-ghost"}`}>🗒️ مراجعة</button>
        <FavoriteButton id={`${subjectId}/${lesson.id}`} />
      </div>
      {tab === "quiz" ? (
        lesson.quiz.length > 0 ? (
          <QuizRunner quizId={`${subjectId}/${lesson.id}`} questions={lesson.quiz} />
        ) : (
          <div className="card p-6 text-center text-[var(--text-dim)]">الكويز ده لسه بيتجهز — قريبًا 🙏</div>
        )
      ) : (
        <div className="space-y-4">
          {lesson.review.map((sec, i) => (
            <div key={i} className="card p-5">
              <h3 className="font-black mb-2 grad-text">{sec.heading}</h3>
              <ul className="space-y-2 text-sm leading-relaxed">
                {sec.points.map((p, j) => (
                  <li key={j} className="flex gap-2"><span className="text-[var(--accent)]">◆</span><span>{p}</span></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
