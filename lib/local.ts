"use client";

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
  localStorage.setItem(k, JSON.stringify(v));
}

export function getUser(): LocalUser | null {
  return read<LocalUser | null>(KEY.user, null);
}
export function setUser(u: LocalUser | null) {
  if (u) write(KEY.user, u);
  else if (typeof window !== "undefined") localStorage.removeItem(KEY.user);
}

export type Attempt = { score: number; total: number; at: string };
export type Score = { best: number; total: number; attempts: number; lastAt: string; history?: Attempt[] };

export function getScores(): Record<string, Score> {
  return read(KEY.scores, {});
}
export function recordScore(quizId: string, score: number, total: number) {
  const all = getScores();
  const prev = all[quizId];
  const history = [...(prev?.history ?? []), { score, total, at: new Date().toISOString() }].slice(-10);
  all[quizId] = {
    best: Math.max(prev?.best ?? 0, score),
    total,
    attempts: (prev?.attempts ?? 0) + 1,
    lastAt: new Date().toISOString(),
    history,
  };
  write(KEY.scores, all);
}

export function getFavorites(): string[] {
  return read(KEY.favorites, []);
}
export function toggleFavorite(id: string): string[] {
  const favs = getFavorites();
  const next = favs.includes(id) ? favs.filter((f) => f !== id) : [...favs, id];
  write(KEY.favorites, next);
  return next;
}
export function isFavorite(id: string): boolean {
  return getFavorites().includes(id);
}
