import Link from "@/components/HardLink";
import { getStory } from "@/lib/content/stories";
import { ENRICHMENT } from "@/lib/content/al-ayyam-quest";

export const metadata = { title: "مراجعة الأيام — ملخصات ونقاط الامتحان" };

export default function AlAyyamReviewPage() {
  const story = getStory("al-ayyam");
  if (!story) return null;
  return (
    <div>
      <Link href="/stories/al-ayyam" className="text-sm text-[var(--text-dim)]">→ رحلة الأيام</Link>
      <h1 className="text-2xl font-black mt-2 mb-1">📖 مراجعة ليلة الامتحان</h1>
      <p className="text-sm text-[var(--text-dim)] mb-5">ملخص سريع ونقاط الامتحان لكل فصل من «الأيام» — راجع هنا قبل الامتحان مباشرة.</p>
      <div className="space-y-4">
        {story.chapters.map((c, i) => {
          const e = ENRICHMENT[c.id];
          if (!e) return null;
          return (
            <section key={c.id} className="card p-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-7 h-7 rounded-full bg-[var(--bg-soft)] border border-[var(--border)] flex items-center justify-center font-black text-xs">{i}</span>
                <h2 className="font-black">{c.title}</h2>
                <Link href={`/stories/al-ayyam/${c.id}`} className="ms-auto text-xs text-[var(--accent)]">اقرأ الفصل ⬅</Link>
              </div>
              <p className="text-xs font-bold mb-1.5 text-[var(--text-dim)]">📌 الملخص</p>
              <ul className="space-y-1 mb-3">
                {e.summary.map((s, j) => (
                  <li key={j} className="text-sm leading-relaxed flex gap-2"><span className="text-[var(--accent)]">•</span><span>{s}</span></li>
                ))}
              </ul>
              <p className="text-xs font-bold mb-1.5 text-amber-600 dark:text-amber-400">⭐ نقاط الامتحان</p>
              <ul className="space-y-1">
                {e.examPoints.map((s, j) => (
                  <li key={j} className="text-sm leading-relaxed flex gap-2"><span>✔️</span><span>{s}</span></li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
