"use client";

import { syncAttempt, syncFavorite, fetchServerAttempts, fetchServerFavorites } from "./sync";
import { writeIfChanged } from "./canonical";

export type LocalUser = { name: string };

const KEY = {
  user: "nexora:user",
  scores: "nexora:scores",
  favorites: "nexora:favorites",
};

function read<T>(k: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const v = localStorage.getItem(k);
    return v ? (JSON.parse(v) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(k: string, v: unknown) {
  if (typeof window === "undefined") return;
  // skip the write (and the reload it can trigger) when the value did not change
  writeIfChanged(k, v);
}

export function getUser(): LocalUser | null {
  return read<LocalUser | null>(KEY.user, null);
}
export function setUser(u: LocalUser | null) {
  if (u) write(KEY.user, u);
  else if (typeof window !== "undefined") localStorage.removeItem(KEY.user);
}

export type Attempt = { score: number; total: number; at: string; synced?: boolean };
export type Score = { best: number; total: number; attempts: number; lastAt: string; history?: Attempt[] };

export function getScores(): Record<string, Score> {
  return read(KEY.scores, {});
}
export function recordScore(quizId: string, score: number, total: number) {
  const all = getScores();
  const prev = all[quizId];
  const at = new Date().toISOString();
  const history = [...(prev?.history ?? []), { score, total, at }].slice(-10);
  all[quizId] = {
    best: Math.max(prev?.best ?? 0, score),
    total,
    attempts: (prev?.attempts ?? 0) + 1,
    lastAt: at,
    history,
  };
  write(KEY.scores, all);
  // server sync (fire-and-forget): mark the local entry synced on success so merges never double-count
  void syncAttempt(quizId, score, total).then((ok) => {
    if (!ok) return;
    const cur = getScores();
    const h = cur[quizId]?.history?.find((a) => a.at === at);
    if (h) {
      h.synced = true;
      write(KEY.scores, cur);
    }
  });
}

export function getFavorites(): string[] {
  return read(KEY.favorites, []);
}
export function toggleFavorite(id: string): string[] {
  const favs = getFavorites();
  const on = !favs.includes(id);
  const next = on ? [...favs, id] : favs.filter((f) => f !== id);
  write(KEY.favorites, next);
  void syncFavorite(id, on);
  return next;
}

// ---- server merge (grades + favorites visible from any device) ----

let syncDownPromise: Promise<boolean> | null = null;

/** Pull server attempts + favorites into local storage, push local-only favorites up. Runs once per tab. */
export function resetSyncDown() { syncDownPromise = null; }
export function ensureSyncDown(): Promise<boolean> {
  if (!syncDownPromise) syncDownPromise = doSyncDown();
  return syncDownPromise;
}

async function doSyncDown(): Promise<boolean> {
  try {
    const [attempts, favs] = await Promise.all([fetchServerAttempts(), fetchServerFavorites()]);
    if (attempts === null && favs === null) return false; // guest or offline

    if (attempts) {
      const all = getScores();
      const byQuiz = new Map<string, Attempt[]>();
      for (const r of attempts) {
        const list = byQuiz.get(r.quiz_id) ?? [];
        list.push({ score: r.score, total: r.total, at: r.created_at, synced: true });
        byQuiz.set(r.quiz_id, list);
      }
      for (const [quizId, serverHist] of byQuiz) {
        const local = all[quizId];
        const localUnsynced = (local?.history ?? []).filter((a) => !a.synced);
        const merged = [...serverHist, ...localUnsynced].sort((a, b) => a.at.localeCompare(b.at));
        const last = merged[merged.length - 1];
        all[quizId] = {
          best: Math.max(local?.best ?? 0, ...merged.map((a) => a.score)),
          total: last.total,
          attempts: merged.length,
          lastAt: last.at,
          history: merged.slice(-10),
        };
      }
      write(KEY.scores, all);
    }

    if (favs) {
      const local = getFavorites();
      const localOnly = local.filter((f) => !favs.includes(f));
      write(KEY.favorites, [...new Set([...favs, ...local])]);
      for (const id of localOnly) void syncFavorite(id, true); // push up guest favorites
    }
    return true;
  } catch {
    return false;
  }
}
export function isFavorite(id: string): boolean {
  return getFavorites().includes(id);
}
