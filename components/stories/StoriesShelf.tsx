"use client";

// Stories library shelf: cover-style cards with live per-story progress
// (al-ayyam + monte-cristo progress stores) and a resume link.

import { useEffect, useState } from "react";
import Link from "@/components/HardLink";
import Icon from "@/components/Icon";
import { getProgress as getAyyam, completionPct as ayyamPct, firstIncomplete as ayyamNext } from "@/lib/al-ayyam/progress";
import { getProgress as getMC, completionPct as mcPct, firstIncomplete as mcNext } from "@/lib/monte-cristo/progress";
import { MC_BOOK_CHAPTERS } from "@/lib/content/monte-cristo-book";

export type ShelfStory = {
  id: string;
  title: string;
  enTitle?: string;
  description: string;
  chapterIds: string[];
};

// Per-story cover identity (no emoji: typography + color).
const COVERS: Record<string, { from: string; to: string; accent: string; tag: string }> = {
  "al-ayyam": { from: "#1c1508", to: "#3a2a10", accent: "#f0b429", tag: "سيرة ذاتية · طه حسين" },
  "monte-cristo": { from: "#0b1b3a", to: "#13264d", accent: "#d4af37", tag: "The Count of Monte Cristo" },
};

export default function StoriesShelf({ stories }: { stories: ShelfStory[] }) {
  const [prog, setProg] = useState<Record<string, { pct: number; next: string; done: boolean }>>({});

  useEffect(() => {
    const out: Record<string, { pct: number; next: string; done: boolean }> = {};
    for (const s of stories) {
      if (s.id === "al-ayyam") {
        const p = getAyyam();
        out[s.id] = { pct: ayyamPct(s.chapterIds, p), next: ayyamNext(s.chapterIds, p), done: ayyamPct(s.chapterIds, p) === 100 };
      } else if (s.id === "monte-cristo") {
        const p = getMC();
        const ids = MC_BOOK_CHAPTERS.map((c) => c.id);
        out[s.id] = { pct: mcPct(ids, p), next: mcNext(ids, p), done: mcPct(ids, p) === 100 };
      }
    }
    setProg(out);
  }, [stories]);

  return (
    <div className="grid md:grid-cols-2 gap-4">
      {stories.map((s) => {
        const cover = COVERS[s.id] ?? { from: "#152238", to: "#1b2c49", accent: "var(--accent)", tag: s.enTitle ?? "" };
        const pr = prog[s.id];
        return (
          <div key={s.id} className="card overflow-hidden flex flex-col">
            <Link href={`/stories/${s.id}`} className="block p-6" style={{ background: `linear-gradient(135deg, ${cover.from}, ${cover.to})`, minHeight: 130 }}>
              <p className="text-[11px] font-bold mb-2" style={{ color: cover.accent }}>{cover.tag}</p>
              <h2 className="font-black text-xl leading-snug text-white">{s.title}</h2>
              {s.enTitle && <p className="text-xs mt-1 text-white/60" dir="ltr" style={{ textAlign: "right" }}>{s.enTitle}</p>}
              <p className="text-xs mt-3 text-white/70">{s.chapterIds.length} فصل</p>
            </Link>
            <div className="p-4 flex-1 flex flex-col">
              <p className="text-sm text-[var(--text-dim)] mb-3 flex-1">{s.description}</p>
              {pr && (
                <div className="mb-3">
                  <div className="flex justify-between text-xs text-[var(--text-dim)] mb-1">
                    <span>تقدمك</span>
                    <span>{pr.pct}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[var(--bg-soft)] overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${pr.pct}%`, background: pr.done ? "var(--good)" : "var(--accent)" }} />
                  </div>
                </div>
              )}
              <Link
                href={pr && !pr.done && pr.pct > 0 ? `/stories/${s.id}/${pr.next}` : `/stories/${s.id}`}
                className="btn btn-primary text-sm text-center inline-flex items-center justify-center gap-1.5"
              >
                <Icon name="play" size={16} />
                {pr && !pr.done && pr.pct > 0 ? "كمّل من حيث وقفت" : pr?.done ? "راجع الحكاية من الأول" : "ابدأ القراءة"}
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
}
