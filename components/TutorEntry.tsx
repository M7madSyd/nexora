"use client";

// مدخل مباشر للمدرّس الذكي: زرار يفتح آخر درس الطالب وقف عنده،
// أو اختيار مادة ودرس من قايمتين. قبل كده الكارت كان بيروح لصفحة المواد بس.

import { useEffect, useState } from "react";
import Link from "@/components/HardLink";
import Icon from "@/components/Icon";
import { getStudyProgress } from "@/lib/progress";

export type TutorSubject = { id: string; title: string; lessons: { id: string; title: string }[] };

export default function TutorEntry({ subjects }: { subjects: TutorSubject[] }) {
  const [last, setLast] = useState<{ subjectId: string; lessonId: string } | null>(null);
  const [subjectId, setSubjectId] = useState(subjects[0]?.id ?? "");
  const [lessonId, setLessonId] = useState(subjects[0]?.lessons[0]?.id ?? "");

  useEffect(() => {
    const p = getStudyProgress();
    if (p.last) setLast({ subjectId: p.last.subjectId, lessonId: p.last.lessonId });
  }, []);

  const lastSubject = last ? subjects.find((s) => s.id === last.subjectId) : undefined;
  const lastLesson = lastSubject?.lessons.find((l) => l.id === last?.lessonId);
  const picked = subjects.find((s) => s.id === subjectId);
  const pickedLesson = picked?.lessons.find((l) => l.id === lessonId) ?? picked?.lessons[0];

  return (
    <div className="card p-4 mb-8">
      {lastSubject && lastLesson ? (
        <Link
          href={`/subjects/${lastSubject.id}/${lastLesson.id}`}
          className="btn btn-primary w-full text-sm mb-3 inline-flex items-center justify-center gap-2"
        >
          <Icon name="play" size={16} /> كمّل آخر درس: {lastLesson.title}
        </Link>
      ) : (
        <p className="text-xs text-[var(--text-dim)] mb-3">لسه مفتحتش درس — اختار مادة ودرس من تحت وابدأ.</p>
      )}

      <p className="text-xs font-bold mb-2 flex items-center gap-1"><Icon name="book" size={14} /> اختار مادة ودرس</p>
      <div className="flex flex-col sm:flex-row gap-2">
        <select
          value={subjectId}
          onChange={(e) => {
            const s = subjects.find((x) => x.id === e.target.value);
            setSubjectId(e.target.value);
            setLessonId(s?.lessons[0]?.id ?? "");
          }}
          className="card p-2 bg-[var(--card)] text-sm flex-1 outline-none focus:border-[var(--accent)]"
        >
          {subjects.map((s) => (
            <option key={s.id} value={s.id}>{s.title}</option>
          ))}
        </select>
        <select
          value={pickedLesson?.id ?? ""}
          onChange={(e) => setLessonId(e.target.value)}
          className="card p-2 bg-[var(--card)] text-sm flex-1 outline-none focus:border-[var(--accent)]"
        >
          {(picked?.lessons ?? []).map((l) => (
            <option key={l.id} value={l.id}>{l.title}</option>
          ))}
        </select>
        {picked && pickedLesson ? (
          <Link
            href={`/subjects/${picked.id}/${pickedLesson.id}`}
            className="btn btn-ghost text-sm px-4 py-2 text-center whitespace-nowrap"
          >
            افتح الدرس
          </Link>
        ) : null}
      </div>
    </div>
  );
}
