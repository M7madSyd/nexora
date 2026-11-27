"use client";

import { useState } from "react";
import { subjects } from "@/lib/content";
import { QuizQuestion } from "@/lib/content/types";
import QuizRunner from "@/components/QuizRunner";
import TimedExam from "@/components/TimedExam";

function sample<T>(arr: T[], n: number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(n, copy.length));
}

export default function ExamsPage() {
  const [subjectId, setSubjectId] = useState<string | null>(null);
  const [quiz, setQuiz] = useState<QuizQuestion[] | null>(null);
  const [timed, setTimed] = useState(false);
  const [key, setKey] = useState(0);

  const subject = subjects.find((s) => s.id === subjectId);

  function start(id: string, mode: "train" | "timed") {
    const s = subjects.find((x) => x.id === id);
    if (!s) return;
    const all = s.lessons.flatMap((l) => l.quiz);
    setQuiz(sample(all, 15));
    setSubjectId(id);
    setTimed(mode === "timed");
    setKey((k) => k + 1);
  }

  if (quiz && subject) {
    return (
      <div>
        <button onClick={() => setQuiz(null)} className="text-sm text-[var(--text-dim)] mb-3">→ ارجع للامتحانات</button>
        <h1 className="text-xl font-black mb-4">
          {timed ? "⏱ امتحان مؤقت" : "📝 تدريب شامل"} — {subject.icon} {subject.title}
        </h1>
        {timed ? (
          <TimedExam key={key} quizId={`exam-timed/${subject.id}`} questions={quiz} minutes={20} />
        ) : (
          <QuizRunner key={key} quizId={`exam/${subject.id}`} questions={quiz} />
        )}
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-black mb-1">📝 الامتحانات والأسئلة</h1>
      <p className="text-[var(--text-dim)] text-sm mb-5">
        15 سؤالًا عشوائيًا من كل دروس المادة — اختار: تدريب بتصحيح فوري وشرح بعد كل سؤال، أو امتحان مؤقت (20 دقيقة) من غير إجابات لحد التسليم
      </p>
      <div className="space-y-3">
        {subjects.map((s) => (
          <div key={s.id} className="card p-4 flex items-center gap-4">
            <span className="text-3xl">{s.icon}</span>
            <div className="flex-1 min-w-0">
              <h2 className="font-black">{s.title}</h2>
              <p className="text-xs text-[var(--text-dim)] truncate">{s.description}</p>
            </div>
            <div className="flex flex-col gap-2 shrink-0">
              <button onClick={() => start(s.id, "timed")} className="btn btn-primary text-xs px-3 py-2">⏱ امتحان مؤقت</button>
              <button onClick={() => start(s.id, "train")} className="btn btn-ghost text-xs px-3 py-2">📝 تدريب</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
