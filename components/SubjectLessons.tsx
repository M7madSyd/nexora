"use client";

// Subject page lesson index: in-subject search, per-chapter progress bars,
// and read-state ticks. Progress is read from the local study store after
// mount; the grouped lesson data comes precomputed from the server page.

import { useEffect, useState } from "react";
import Link from "@/components/HardLink";
import Icon from "@/components/Icon";
import { getStudyProgress } from "@/lib/progress";

export type LessonRow = { id: string; title: string; quiz: number; status?: string };
export type LessonGroup = { name: string; items: LessonRow[]; branch?: string };

export default function SubjectLessons({
  subjectId,
  groups,
  flat,
}: {
  subjectId: string;
  groups: LessonGroup[];
  flat: LessonRow[];
}) {
  const [reads, setReads] = useState<Record<string, string>>({});
  const [q, setQ] = useState("");

  useEffect(() => {
    setReads(getStudyProgress().reads);
  }, []);

  const isRead = (lessonId: string) => Boolean(reads[`${subjectId}/${lessonId}`]);
  const total = groups.reduce((n, g) => n + g.items.length, 0) + flat.length;
  const readIn = (items: LessonRow[]) => items.filter((l) => isRead(l.id)).length;
  const readTotal = readIn(groups.flatMap((g) => g.items)) + readIn(flat);
  const query = q.trim();

  const row = (l: LessonRow, n: number) => (
    <Link key={l.id} href={`/subjects/${subjectId}/${l.id}`} className="card p-4 flex items-center gap-3 hover:border-[var(--accent)] transition">
      <span className="w-8 h-8 rounded-full bg-[var(--bg-soft)] border border-[var(--border)] flex items-center justify-center font-black text-sm shrink-0">{n}</span>
      <div className="flex-1">
        <h2 className="font-bold">{l.title}</h2>
        <p className="text-xs text-[var(--text-dim)]">{l.quiz > 0 ? `${l.quiz} سؤال + مراجعة` : "شرح فقط"}</p>
      </div>
      {isRead(l.id) && (
        <span className="text-[var(--good)] inline-flex items-center gap-1 text-xs font-bold shrink-0">
          <Icon name="check" size={16} /> اتقري
        </span>
      )}
      {l.status && <span className="chip">{l.status}</span>}
    </Link>
  );

  const progressBar = (done: number, of: number) => (
    <span className="block w-24 h-1.5 rounded-full bg-[var(--bg-soft)] overflow-hidden" title={`${done} من ${of}`}>
      <span className="block h-full rounded-full" style={{ width: `${of ? Math.round((done / of) * 100) : 0}%`, background: done === of && of > 0 ? "var(--good)" : "var(--accent)" }} />
    </span>
  );

  return (
    <div>
      {/* overall subject progress */}
      <div className="card p-4 mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 font-bold text-sm">
          <Icon name="check" size={18} />
          تقدمك في المادة: {readTotal} من {total} درس
        </div>
        {progressBar(readTotal, total)}
      </div>

      {/* in-subject search */}
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="دوّر جوه المادة باسم الدرس..."
        className="w-full card p-3 mb-4 bg-[var(--card)] outline-none focus:border-[var(--accent)] text-sm"
      />

      {query ? (
        <div className="space-y-3">
          {(() => {
            // Match lesson titles, and whole chapters whose name matches.
            const results = [
              ...groups.flatMap((g) => (g.name.includes(query) ? g.items : g.items.filter((l) => l.title.includes(query)))),
              ...flat.filter((l) => l.title.includes(query)),
            ];
            if (results.length === 0) return <p className="card p-5 text-center text-sm text-[var(--text-dim)]">مفيش درس باسم «{query}» في المادة دي.</p>;
            return results.map((l, i) => row(l, i + 1));
          })()}
        </div>
      ) : (
        <div className="space-y-3">
          {groups.map((g, gi) => (
            <div key={g.name}>
              {g.branch && g.branch !== groups[gi - 1]?.branch && (
                <h3 className="text-sm font-black text-[var(--accent)] mt-5 mb-2 first:mt-0">{g.branch}</h3>
              )}
            <details className="card p-3" open={gi === 0}>
              <summary className="cursor-pointer font-black flex items-center justify-between gap-2">
                <span>{g.name}</span>
                <span className="flex items-center gap-3">
                  <span className="text-xs text-[var(--text-dim)] font-normal">{readIn(g.items)}/{g.items.length} درس · {g.items.reduce((n, l) => n + l.quiz, 0)} سؤال</span>
                  {progressBar(readIn(g.items), g.items.length)}
                </span>
              </summary>
              <div className="space-y-3 mt-3">{g.items.map((l, i) => row(l, i + 1))}</div>
            </details>
            </div>
          ))}
          {flat.map((l, i) => row(l, i + 1))}
        </div>
      )}
    </div>
  );
}
