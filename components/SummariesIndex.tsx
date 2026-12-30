"use client";

// فهرس الملخصات: تبويبات لكل مادة، أقسام بتتقفل وتتفتح، وخانة بحث.
// قبل كده كانت قايمة طويلة كلها ورا بعض من غير أي تقسيم.

import { useMemo, useState } from "react";
import Link from "@/components/HardLink";
import Icon from "@/components/Icon";

export type SumLesson = { id: string; title: string; group?: string; sub?: string };
export type SumSubject = { id: string; title: string; icon: string; lessons: SumLesson[]; groupOrder?: string[] };

const NO_GROUP = "دروس من غير باب";

export default function SummariesIndex({ subjects }: { subjects: SumSubject[] }) {
  const [tab, setTab] = useState<string>("all");
  const [q, setQ] = useState("");
  const query = q.trim();

  const shown = useMemo(() => {
    const list = tab === "all" ? subjects : subjects.filter((s) => s.id === tab);
    return list
      .map((s) => ({
        ...s,
        lessons: query ? s.lessons.filter((l) => l.title.includes(query) || (l.group ?? "").includes(query)) : s.lessons,
      }))
      .filter((s) => s.lessons.length > 0);
  }, [subjects, tab, query]);

  // جوه كل مادة: قسم لكل باب/فرع، وبعده أي دروس من غير باب.
  // العربي ليه ترتيب أقسام مقصود (قراءة ← نحو ← نصوص ← قصة ← الباقي).
  const sectionsOf = (s: SumSubject) => {
    const map = new Map<string, SumLesson[]>();
    for (const l of s.lessons) {
      const k = l.group ?? NO_GROUP;
      if (!map.has(k)) map.set(k, []);
      map.get(k)!.push(l);
    }
    const entries = [...map.entries()];
    if (!s.groupOrder?.length) return entries;
    const rank = (g: string) => {
      const i = s.groupOrder!.findIndex((x) => g.startsWith(x));
      return i < 0 ? 999 : i;
    };
    return entries
      .map((e, i) => ({ e, i }))
      .sort((a, b) => rank(a.e[0]) - rank(b.e[0]) || a.i - b.i)
      .map((x) => x.e);
  };

  const total = subjects.reduce((n, s) => n + s.lessons.length, 0);

  return (
    <div>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="دوّر في الملخصات: درس، باب، قانون..."
        className="w-full card p-3 mb-4 bg-[var(--card)] outline-none focus:border-[var(--accent)] text-sm"
      />

      <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
        <button
          onClick={() => setTab("all")}
          className={`chip text-xs whitespace-nowrap ${tab === "all" ? "!border-[var(--accent)] font-black" : ""}`}
        >
          كل المواد ({total})
        </button>
        {subjects.map((s) => (
          <button
            key={s.id}
            onClick={() => setTab(s.id)}
            className={`chip text-xs whitespace-nowrap ${tab === s.id ? "!border-[var(--accent)] font-black" : ""}`}
          >
            {s.title} ({s.lessons.length})
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <p className="card p-5 text-center text-sm text-[var(--text-dim)]">
          {query ? `مفيش ملخص فيه «${query}».` : "مفيش ملخصات في المادة دي لسه."}
        </p>
      ) : (
        <div className="space-y-6">
          {shown.map((s) => (
            <section key={s.id}>
              <h2 className="font-black mb-2 flex items-center gap-2">
                <Icon name="summaries" size={18} /> {s.title}
                <span className="text-xs font-normal text-[var(--text-dim)]">{s.lessons.length} ملخص</span>
              </h2>
              <div className="space-y-2">
                {sectionsOf(s).map(([group, items], gi) => {
                  const subs = new Map<string, SumLesson[]>();
                  for (const l of items) {
                    const k = l.sub ?? "";
                    if (!subs.has(k)) subs.set(k, []);
                    subs.get(k)!.push(l);
                  }
                  return (
                    <details key={group} className="card p-3" open={tab !== "all" && gi === 0}>
                      <summary className="cursor-pointer font-bold flex items-center justify-between gap-2">
                        <span>{group}</span>
                        <span className="text-xs font-normal text-[var(--text-dim)]">{items.length} درس</span>
                      </summary>
                      <div className="mt-3 space-y-3">
                        {[...subs.entries()].map(([sub, list]) => (
                          <div key={sub || "_"}>
                            {sub ? <p className="text-xs font-black text-[var(--accent)] mb-1">{sub}</p> : null}
                            <div className="space-y-2">
                              {list.map((l) => (
                                <Link
                                  key={l.id}
                                  href={`/subjects/${s.id}/${l.id}`}
                                  className="card p-3 flex items-center justify-between hover:border-[var(--accent)] transition"
                                >
                                  <span className="font-bold text-sm">{l.title}</span>
                                  <span className="chip"><Icon name="summaries" size={13} /> مراجعة</span>
                                </Link>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </details>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
