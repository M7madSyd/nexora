"use client";

// Al-Ayyam journey progress: localStorage-first (works without an account),
// challenge scores also flow into the existing quiz_attempts sync when logged in.

import { recordScore } from "@/lib/local";
import { pushProgress } from "@/lib/userdata";

const KEY = "nexora:al-ayyam-progress";

export type ChallengeResult = { score: number; total: number; at: string };

export type AyyamProgress = {
  completed: string[]; // chapter ids the student finished reading
  lastChapter: string | null; // resume point
  points: number;
  badges: string[];
  challenges: Record<string, ChallengeResult>; // chapterId -> best result
};

const EMPTY: AyyamProgress = {
  completed: [],
  lastChapter: null,
  points: 0,
  badges: [],
  challenges: {},
};

function read(): AyyamProgress {
  if (typeof window === "undefined") return EMPTY;
  try {
    const v = localStorage.getItem(KEY);
    if (!v) return EMPTY;
    const p = JSON.parse(v) as Partial<AyyamProgress>;
    return {
      completed: Array.isArray(p.completed) ? p.completed : [],
      lastChapter: typeof p.lastChapter === "string" ? p.lastChapter : null,
      points: typeof p.points === "number" ? p.points : 0,
      badges: Array.isArray(p.badges) ? p.badges : [],
      challenges: p.challenges && typeof p.challenges === "object" ? p.challenges : {},
    };
  } catch {
    return EMPTY;
  }
}

function write(p: AyyamProgress) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(p));
  pushProgress("al-ayyam");
}

export const CHAPTER_POINTS = 10;

export type Badge = { id: string; title: string; icon: string; desc: string; needs: string[] };

// Badge groups follow the chapter order (intro, ch1..ch11).
export const BADGES: Badge[] = [
  { id: "start", title: "بداية الرحلة", icon: "🌅", desc: "قرأت مدخل الكتاب", needs: ["intro"] },
  { id: "village", title: "ذكريات القرية", icon: "🌾", desc: "أنهيت فصول الطفولة والأسرة (1-3)", needs: ["ch1", "ch2", "ch3"] },
  { id: "sheikh", title: "الشيخ الصغير", icon: "📿", desc: "أنهيت فصول حفظ القرآن (4-6)", needs: ["ch4", "ch5", "ch6"] },
  { id: "path", title: "طريق العلم", icon: "🕌", desc: "أنهيت فصلي الاستعداد والعلماء (7-8)", needs: ["ch7", "ch8"] },
  { id: "azhar", title: "ابن الأزهر", icon: "🎓", desc: "أنهيت فصلي القاهرة والأزهر (9-10)", needs: ["ch9", "ch10"] },
  { id: "dean", title: "عميد الأدب", icon: "👑", desc: "أكملت رحلة الأيام كلها حتى العودة أستاذًا", needs: ["ch18"] },
];

export function getProgress(): AyyamProgress {
  return read();
}

export function isChapterUnlocked(chapterIds: string[], id: string, p?: AyyamProgress): boolean {
  const prog = p ?? read();
  const idx = chapterIds.indexOf(id);
  if (idx <= 0) return true;
  return prog.completed.includes(chapterIds[idx - 1]);
}

export function firstIncomplete(chapterIds: string[], p?: AyyamProgress): string {
  const prog = p ?? read();
  for (const id of chapterIds) if (!prog.completed.includes(id)) return id;
  return chapterIds[chapterIds.length - 1];
}

export function completionPct(chapterIds: string[], p?: AyyamProgress): number {
  const prog = p ?? read();
  const done = chapterIds.filter((id) => prog.completed.includes(id)).length;
  return Math.round((done / chapterIds.length) * 100);
}

function applyBadges(p: AyyamProgress): string[] {
  const earned: string[] = [];
  for (const b of BADGES) {
    if (!p.badges.includes(b.id) && b.needs.every((id) => p.completed.includes(id))) {
      p.badges.push(b.id);
      earned.push(b.id);
    }
  }
  return earned;
}

// Mark a chapter as read. Awards points once and returns newly earned badges.
export function completeChapter(id: string): { progress: AyyamProgress; newBadges: string[] } {
  const p = read();
  const first = !p.completed.includes(id);
  if (first) {
    p.completed.push(id);
    p.points += CHAPTER_POINTS;
  }
  p.lastChapter = id;
  const newBadges = applyBadges(p);
  write(p);
  return { progress: p, newBadges };
}

export function setLastChapter(id: string) {
  const p = read();
  p.lastChapter = id;
  write(p);
}

// Record a challenge result. Points = improvement over previous best only
// (no farming by repeating). Also syncs the attempt when logged in.
export function recordChallenge(
  chapterId: string,
  score: number,
  total: number
): { progress: AyyamProgress; delta: number } {
  const p = read();
  const prev = p.challenges[chapterId];
  const best = prev?.score ?? 0;
  const delta = Math.max(0, score - best);
  if (!prev || score > prev.score) {
    p.challenges[chapterId] = { score, total, at: new Date().toISOString() };
  }
  p.points += delta;
  write(p);
  recordScore(`al-ayyam:${chapterId}`, score, total); // syncs to account when logged in
  return { progress: p, delta };
}

export function resetProgress() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(KEY);
}
