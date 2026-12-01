"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "@/components/HardLink";
import Icon from "@/components/Icon";
import { useSearchParams } from "next/navigation";
import { subjects } from "@/lib/content";

type Hit = {
  subjectId: string;
  subjectTitle: string;
  icon: string;
  lessonId: string;
  lessonTitle: string;
  where: string;
};

function SearchInner() {
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");

  const hits = useMemo<Hit[]>(() => {
    const q = query.trim();
    if (q.length < 2) return [];
    const out: Hit[] = [];
    for (const s of subjects) {
      for (const l of s.lessons) {
        const inTitle = l.title.includes(q);
        const inReview = l.review.some(
          (r) => r.heading.includes(q) || r.points.some((p) => p.includes(q))
        );
        const inQuiz = l.quiz.some((qq) => qq.question.includes(q));
        const where = [
          inTitle ? "اسم الدرس" : "",
          inReview ? "المراجعة" : "",
          inQuiz ? "بنك الأسئلة" : "",
        ].filter(Boolean).join(" • ");
        if (where) {
          out.push({
            subjectId: s.id,
            subjectTitle: s.title,
            icon: s.icon,
            lessonId: l.id,
            lessonTitle: l.title,
            where,
          });
        }
      }
    }
    return out;
  }, [query]);

  return (
    <div>
      <h1 className="text-2xl font-black mb-1"><Icon name="search" size={22} className="inline-block ml-1" /> البحث الشامل</h1>
      <p className="text-[var(--text-dim)] text-sm mb-4">دوّر في أسماء الدروس والمراجعات وبنك الأسئلة كله</p>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="اكتب كلمة… مثال: كيرشوف، الاتزان، المقال، essere"
        className="w-full card p-3 mb-5 bg-[var(--card)] outline-none focus:border-[var(--accent)] text-sm"
        autoFocus
      />
      {query.trim().length >= 2 && (
        <p className="text-xs text-[var(--text-dim)] mb-3">
          {hits.length === 0 ? `مفيش نتايج لـ «${query}»` : `${hits.length} نتيجة`}
        </p>
      )}
      <div className="space-y-2">
        {hits.map((h) => (
          <Link
            key={`${h.subjectId}/${h.lessonId}`}
            href={`/subjects/${h.subjectId}/${h.lessonId}`}
            className="card p-3 flex items-center gap-3 hover:border-[var(--accent)] transition"
          >
            <span className="text-2xl">{h.icon}</span>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-sm">{h.lessonTitle}</p>
              <p className="text-xs text-[var(--text-dim)]">{h.subjectTitle} • {h.where}</p>
            </div>
            <span className="text-[var(--text-dim)]">←</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense>
      <SearchInner />
    </Suspense>
  );
}
