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

import { pushProgress } from "@/lib/userdata";
function write(p: MCProgress) { if (typeof window !== "undefined") { localStorage.setItem(KEY, JSON.stringify(p)); pushProgress("monte-cristo"); } }

export function getProgress(): MCProgress { return read(); }

export const CHAPTER_POINTS = 10;

export type Badge = { id: string; title: string; icon: string; desc: string; needs: string[] };

export const BADGES: Badge[] = [
  { id: "start", title: "بداية الرحلة", icon: "⚓", desc: "أنهيت الفصل الأول", needs: ["c1"] },
  { id: "injustice", title: "شاهد على الظلم", icon: "⛓️", desc: "أنهيت فصول المؤامرة والاعتقال (1-3)", needs: ["c1", "c2", "c3"] },
  { id: "hope", title: "سر الكنز", icon: "🕯️", desc: "أنهيت فصول السجن والأمل والكنز (4-6)", needs: ["c4", "c5", "c6"] },
  { id: "escape", title: "الهروب والهوية", icon: "🌊", desc: "أنهيت فصلي الهروب وجزيرة مونتي كريستو (7-8)", needs: ["c7", "c8"] },
  { id: "return", title: "العودة الغامضة", icon: "🎭", desc: "أنهيت فصلي باريس والعدالة (9-10)", needs: ["c9", "c10"] },
  { id: "justice", title: "فجر جديد", icon: "⚖️", desc: "أنهيت الرواية كاملة (12 فصلًا)", needs: ["c1","c2","c3","c4","c5","c6","c7","c8","c9","c10","c11","c12"] },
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
