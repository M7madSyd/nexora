"use client";

import { useMemo, useState } from "react";
import { subjects } from "@/lib/content";
import { QuizQuestion } from "@/lib/content/types";
import QuizRunner from "@/components/QuizRunner";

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
  const [key, setKey] = useState(0);

  const subject = subjects.find((s) => s.id === subjectId);

  function start(id: string) {
    const s = subjects.find((x) => x.id === id);
    if (!s) return;
    const all = s.lessons.flatMap((l) => l.quiz);
    setQuiz(sample(all, 10));
    setSubjectId(id);
    setKey((k) => k + 1);
  }

  if (quiz && subject) {
    return (
      <div>
        <button onClick={() => setQuiz(null)} className="text-sm text-[var(--text-dim)] mb-3">→ ارجع للامتحانات</button>
        <h1 className="text-xl font-black mb-4">📝 امتحان شامل — {subject.icon} {subject.title}</h1>
        <QuizRunner key={key} quizId={`exam/${subject.id}`} questions={quiz} title="امتحان شامل" />
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-black mb-1">📝 الامتحانات والأسئلة</h1>
      <p className="text-[var(--text-dim)] text-sm mb-5">امتحان شامل: 10 أسئلة عشوائية من كل دروس المادة، بتصحيح فوري وشرح مفصل لكل إجابة</p>
      <div className="space-y-3">
        {subjects.map((s) => (
          <button key={s.id} onClick={() => start(s.id)} className="card p-4 w-full flex items-center gap-4 hover:border-[var(--accent)] transition text-right">
            <span className="text-3xl">{s.icon}</span>
            <div className="flex-1">
              <h2 className="font-black">{s.title}</h2>
              <p className="text-xs text-[var(--text-dim)]">{s.description}</p>
            </div>
            <span className="btn btn-primary text-sm px-4 py-2">ابدأ 🚀</span>
          </button>
        ))}
      </div>
    </div>
  );
}
