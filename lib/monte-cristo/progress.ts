"use client";

// Monte Cristo journey progress: localStorage-first, same pattern as al-ayyam.

const KEY = "nexora:monte-cristo-progress";

export type PuzzleResult = { solved: number; total: number; at: string };

export type MCProgress = {
  completed: string[];
  lastChapter: string | null;
  points: number;
  badges: string[];
  puzzles: Record<string, PuzzleResult>;
};

const EMPTY: MCProgress = { completed: [], lastChapter: null, points: 0, badges: [], puzzles: {} };

function read(): MCProgress {
  if (typeof window === "undefined") return EMPTY;
  try {
    const v = localStorage.getItem(KEY);
    if (!v) return EMPTY;
    const p = JSON.parse(v) as Partial<MCProgress>;
    return {
      completed: Array.isArray(p.completed) ? p.completed : [],
      lastChapter: typeof p.lastChapter === "string" ? p.lastChapter : null,
      points: typeof p.points === "number" ? p.points : 0,
      badges: Array.isArray(p.badges) ? p.badges : [],
      puzzles: p.puzzles && typeof p.puzzles === "object" ? p.puzzles : {},
    };
  } catch {
    return EMPTY;
  }
}

function write(p: MCProgress) { if (typeof window !== "undefined") localStorage.setItem(KEY, JSON.stringify(p)); }

export function getProgress(): MCProgress { return read(); }

export const CHAPTER_POINTS = 10;

export type Badge = { id: string; title: string; icon: string; desc: string; needs: string[] };

export const BADGES: Badge[] = [
  { id: "start", title: "بداية الرحلة", icon: "⚓", desc: "قرأت مدخل الرواية", needs: ["intro"] },
  { id: "injustice", title: "شاهد على الظلم", icon: "⛓️", desc: "أنهيت فصول الوصول والمؤامرة والاعتقال", needs: ["ch1-3"] },
  { id: "hope", title: "سر الكنز", icon: "🕯️", desc: "أنهيت فصول السجن والأمل", needs: ["ch4-6"] },
  { id: "escape", title: "الهروب العبقري", icon: "🌊", desc: "أنهيت فصول الهروب والكنز", needs: ["ch7-8"] },
  { id: "return", title: "العودة الغامضة", icon: "🎭", desc: "أنهيت فصول العودة ومكافأة الوفيين", needs: ["ch9-10"] },
  { id: "justice", title: "حكاية العدالة", icon: "⚖️", desc: "أنهيت الرواية كاملة", needs: ["intro", "ch1-3", "ch4-6", "ch7-8", "ch9-10", "ch11-12"] },
];

export function setLastChapter(id: string) { const p = read(); p.lastChapter = id; write(p); }

export function completeChapter(id: string): { newBadges: Badge[]; pointsAdded: number } {
  const p = read();
  let added = 0;
  if (!p.completed.includes(id)) { p.completed.push(id); added = CHAPTER_POINTS; p.points += added; }
  p.lastChapter = id;
  const newBadges: Badge[] = [];
  for (const b of BADGES) {
    if (!p.badges.includes(b.id) && b.needs.every((n) => p.completed.includes(n))) {
      p.badges.push(b.id);
      newBadges.push(b);
    }
  }
  write(p);
  return { newBadges, pointsAdded: added };
}

export function recordPuzzle(chapterId: string, solved: number, total: number) {
  const p = read();
  const prev = p.puzzles[chapterId];
  if (!prev || solved > prev.solved) p.puzzles[chapterId] = { solved, total, at: new Date().toISOString() };
  write(p);
}

export function firstIncomplete(ids: string[], p?: MCProgress): string {
  const pr = p ?? read();
  return ids.find((id) => !pr.completed.includes(id)) ?? ids[ids.length - 1];
}

export function completionPct(ids: string[], p?: MCProgress): number {
  const pr = p ?? read();
  if (!ids.length) return 0;
  return Math.round((ids.filter((id) => pr.completed.includes(id)).length / ids.length) * 100);
}
