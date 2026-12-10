"use client";

// Home page personal section: resume-last-lesson card, progress indicators,
// and a 7-day activity strip. Reads the local study-progress store (package ب),
// which syncs with the account when logged in. Renders only after mount so the
// server HTML stays identical for everyone.

import { useEffect, useState } from "react";
import Link from "@/components/HardLink";
import Icon from "@/components/Icon";
import { getStudyProgress, recentActivity, type StudyProgress } from "@/lib/progress";

export type LessonRef = { id: string; title: string };
export type SubjectRef = { id: string; title: string; lessons: LessonRef[] };

const DAY_NAMES = ["الأحد", "الاتنين", "التلات", "الأربع", "الخميس", "الجمعة", "السبت"];

export default function HomeProgress({ subjects }: { subjects: SubjectRef[] }) {
  const [progress, setProgress] = useState<StudyProgress | null>(null);
  const [week, setWeek] = useState<{ day: string; count: number }[]>([]);

  useEffect(() => {
    setProgress(getStudyProgress());
    setWeek(recentActivity(7));
  }, []);

  // Server and first client render: nothing personal yet.
  if (!progress) return null;

  const readTotal = Object.keys(progress.reads).length;
  const lessonTotal = subjects.reduce((n, s) => n + s.lessons.length, 0);
  const activeDays = week.filter((d) => d.count > 0).length;
  const todayCount = week.length ? week[week.length - 1].count : 0;
  const maxDay = Math.max(1, ...week.map((d) => d.count));

  const last = progress.last;
  const lastSubject = last ? subjects.find((s) => s.id === last.subjectId) : undefined;
  const lastLesson = lastSubject?.lessons.find((l) => l.id === last?.lessonId);

  if (readTotal === 0 && todayCount === 0 && activeDays === 0) {
    return (
      <section className="card p-5 mb-8 text-center">
        <div className="text-[var(--accent)] mb-2 flex justify-center"><Icon name="play" size={28} /></div>
        <h2 className="font-black text-lg mb-1">لسه مبدأتش؟</h2>
        <p className="text-sm text-[var(--text-dim)] mb-3">اختار مادة وابدأ أول درس — تقدمك ونشاطك بيتسجلوا هنا على طول.</p>
        <Link href="/subjects" className="btn-primary inline-block px-5 py-2 rounded-xl font-bold text-sm">افتح المواد</Link>
      </section>
    );
  }

  return (
    <section className="card p-5 mb-8">
      <h2 className="font-black text-lg mb-4 flex items-center gap-2">
        <Icon name="clock" size={20} /> مسيرتك
      </h2>

      {last && lastSubject && lastLesson ? (
        <Link
          href={`/subjects/${last.subjectId}/${last.lessonId}`}
          className="block rounded-xl border border-[var(--accent)] p-4 mb-4 hover:bg-[var(--bg-soft)] transition"
        >
          <p className="text-xs text-[var(--text-dim)] mb-1">كمّل من حيث ما وقفت</p>
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="font-black">{lastLesson.title}</h3>
              <p className="text-xs text-[var(--text-dim)] mt-1">{lastSubject.title}</p>
            </div>
            <span className="btn-primary px-4 py-2 rounded-xl font-bold text-sm inline-flex items-center gap-2 shrink-0">
              <Icon name="play" size={16} /> كمّل الدرس
            </span>
          </div>
        </Link>
      ) : null}

      <div className="grid grid-cols-3 gap-3 mb-4 text-center">
        <div className="rounded-xl bg-[var(--bg-soft)] p-3">
          <p dir="ltr" className="text-xl font-black text-[var(--accent)]">{readTotal}<span className="text-xs font-normal text-[var(--text-dim)]"> / {lessonTotal}</span></p>
          <p className="text-xs text-[var(--text-dim)]">درس قريته</p>
        </div>
        <div className="rounded-xl bg-[var(--bg-soft)] p-3">
          <p dir="ltr" className="text-xl font-black text-[var(--accent)]">{activeDays}<span className="text-xs font-normal text-[var(--text-dim)]"> / 7</span></p>
          <p className="text-xs text-[var(--text-dim)]">يوم نشط الأسبوع ده</p>
        </div>
        <div className="rounded-xl bg-[var(--bg-soft)] p-3">
          <p className="text-xl font-black text-[var(--accent)]">{todayCount}</p>
          <p className="text-xs text-[var(--text-dim)]">حركة النهارده</p>
        </div>
      </div>

      <div>
        <p className="text-xs text-[var(--text-dim)] mb-2">نشاطك آخر 7 أيام</p>
        <div className="flex items-end justify-between gap-2" dir="rtl">
          {week.map((d) => {
            const label = DAY_NAMES[new Date(d.day + "T00:00:00").getDay()];
            const pct = Math.round((d.count / maxDay) * 100);
            return (
              <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full h-16 rounded-lg bg-[var(--bg-soft)] flex items-end overflow-hidden">
                  <div
                    className="w-full rounded-lg"
                    style={{ height: `${Math.max(pct, d.count > 0 ? 12 : 0)}%`, background: "var(--accent)", opacity: d.count > 0 ? 1 : 0.25 }}
                    title={`${d.count} حركة`}
                  />
                </div>
                <span className="text-[10px] text-[var(--text-dim)]">{label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
