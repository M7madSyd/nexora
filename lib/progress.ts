"use client";

// General study progress: which lessons were read, the last lesson visited,
// and a per-day activity counter. localStorage-first (works for guests),
// merged with the account copy through lib/userdata when logged in.

import { pushStudyProgress } from "@/lib/userdata";

export const STUDY_KEY = "nexora:study-progress";

export type StudyProgress = {
  reads: Record<string, string>; // "subjectId/lessonId" -> ISO date of last read
  last: { subjectId: string; lessonId: string; at: string } | null;
  activity: Record<string, number>; // "YYYY-MM-DD" -> actions that day
};

const EMPTY: StudyProgress = { reads: {}, last: null, activity: {} };

export function dayKey(d = new Date()): string {
  return d.toISOString().slice(0, 10);
}

function read(): StudyProgress {
  if (typeof window === "undefined") return EMPTY;
  try {
    const v = localStorage.getItem(STUDY_KEY);
    if (!v) return EMPTY;
    const p = JSON.parse(v) as Partial<StudyProgress>;
    return {
      reads: p.reads && typeof p.reads === "object" ? p.reads : {},
      last: p.last && typeof p.last === "object" ? (p.last as StudyProgress["last"]) : null,
      activity: p.activity && typeof p.activity === "object" ? p.activity : {},
    };
  } catch {
    return EMPTY;
  }
}

function write(p: StudyProgress) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STUDY_KEY, JSON.stringify(p));
  } catch {
    /* ignore */
  }
  pushStudyProgress();
}

function bump(p: StudyProgress) {
  const k = dayKey();
  p.activity = { ...p.activity, [k]: (p.activity[k] ?? 0) + 1 };
  // keep only the last 30 days
  const keys = Object.keys(p.activity).sort().slice(-30);
  p.activity = Object.fromEntries(keys.map((d) => [d, p.activity[d]]));
}

/** Mark a lesson as read and make it the resume point. */
export function markLessonRead(subjectId: string, lessonId: string) {
  const p = read();
  const at = new Date().toISOString();
  p.reads = { ...p.reads, [`${subjectId}/${lessonId}`]: at };
  p.last = { subjectId, lessonId, at };
  bump(p);
  write(p);
}

/** Count an action (quiz attempt, etc.) in today's activity without touching reads. */
export function recordActivity() {
  const p = read();
  bump(p);
  write(p);
}

export function getStudyProgress(): StudyProgress {
  return read();
}

export function isLessonRead(subjectId: string, lessonId: string): boolean {
  return Boolean(read().reads[`${subjectId}/${lessonId}`]);
}

export function getLastLesson(): StudyProgress["last"] {
  return read().last;
}

/** Read count for a set of lesson keys (e.g. one subject or one chapter group). */
export function readCount(keys: string[]): number {
  const r = read().reads;
  return keys.filter((k) => r[k]).length;
}

/** Activity for the last n days, oldest first: [{day, count}]. */
export function recentActivity(days = 7): { day: string; count: number }[] {
  const a = read().activity;
  const out: { day: string; count: number }[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000);
    const k = dayKey(d);
    out.push({ day: k, count: a[k] ?? 0 });
  }
  return out;
}

/** Merge local and server copies: union of reads (latest wins), max activity, latest resume point. */
export function mergeStudyProgress(local: unknown, server: unknown): StudyProgress {
  const l = (local && typeof local === "object" ? local : {}) as Partial<StudyProgress>;
  const s = (server && typeof server === "object" ? server : {}) as Partial<StudyProgress>;
  const reads: Record<string, string> = { ...(typeof s.reads === "object" && s.reads ? s.reads : {}) };
  for (const [k, v] of Object.entries(typeof l.reads === "object" && l.reads ? l.reads : {})) {
    if (!reads[k] || String(v) > reads[k]) reads[k] = String(v);
  }
  const activity: Record<string, number> = { ...(typeof s.activity === "object" && s.activity ? s.activity : {}) };
  for (const [k, v] of Object.entries(typeof l.activity === "object" && l.activity ? l.activity : {})) {
    activity[k] = Math.max(activity[k] ?? 0, Number(v) || 0);
  }
  const keys = Object.keys(activity).sort().slice(-30);
  const lastL = l.last && typeof l.last === "object" ? l.last : null;
  const lastS = s.last && typeof s.last === "object" ? s.last : null;
  const last = !lastL ? lastS : !lastS ? lastL : String(lastL.at) >= String(lastS.at) ? lastL : lastS;
  return { reads, last: last ?? null, activity: Object.fromEntries(keys.map((d) => [d, activity[d]])) };
}
