"use client";

// Syncs lesson/story progress and settings between localStorage and the account (user_data table).
// Local data is never discarded: on login it is merged with the server copy (union / best-of), then both sides are updated.

import { fetchUserData, pushUserData } from "./sync";
import { mergeStudyProgress, STUDY_KEY } from "./progress";

const AY = "nexora:al-ayyam-progress";
const MC = "nexora:monte-cristo-progress";
const MCR = "nexora:monte-cristo-reader";
const THEME = "nexora:theme";
const AYN = "nexora:al-ayyam-night";
const CHEM = "nexora:chem-lab";
const SET_AT = "nexora:settings-at";
const STUDY = STUDY_KEY;

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => !!v && typeof v === "object" && !Array.isArray(v);
const arr = (v: unknown): string[] => (Array.isArray(v) ? (v as string[]) : []);

function lget(k: string): unknown {
  try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch { return null; }
}
function lset(k: string, v: unknown) {
  try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* ignore */ }
}

function mergeBest(a: unknown, b: unknown, scoreField: string): Obj {
  const out: Obj = { ...(isObj(a) ? a : {}) };
  for (const [k, v] of Object.entries(isObj(b) ? b : {})) {
    const cur = out[k];
    if (!isObj(cur) || (isObj(v) && Number(v[scoreField]) > Number(cur[scoreField]))) out[k] = v;
  }
  return out;
}

function mergeProgress(local: unknown, server: unknown, bestKey: "challenges" | "puzzles", scoreField: string): Obj {
  const l = isObj(local) ? local : {};
  const s = isObj(server) ? server : {};
  const completed = [...new Set([...arr(l.completed), ...arr(s.completed)])];
  const badges = [...new Set([...arr(l.badges), ...arr(s.badges)])];
  return {
    completed,
    badges,
    points: Math.max(Number(l.points) || 0, Number(s.points) || 0),
    lastChapter: (l.lastChapter as string | null) ?? (s.lastChapter as string | null) ?? null,
    [bestKey]: mergeBest(l[bestKey], s[bestKey], scoreField),
  };
}

function readSettings(): Obj {
  return {
    theme: localStorage.getItem(THEME),
    ayyamNight: localStorage.getItem(AYN),
    mcReader: lget(MCR),
    at: Number(localStorage.getItem(SET_AT)) || 0,
  };
}
function applySettings(s: Obj) {
  if (typeof s.theme === "string") {
    localStorage.setItem(THEME, s.theme);
    document.documentElement.dataset.theme = s.theme === "light" ? "light" : "dark";
  }
  if (typeof s.ayyamNight === "string") localStorage.setItem(AYN, s.ayyamNight);
  if (isObj(s.mcReader)) lset(MCR, s.mcReader);
  localStorage.setItem(SET_AT, String(Number(s.at) || 0));
}

let running: Promise<boolean> | null = null;

/** Pull + merge + push once per tab. Returns false for guests/offline. */
export function ensureUserDataSync(): Promise<boolean> {
  if (!running) running = doSync().catch(() => false);
  return running;
}
export function resetUserDataSync() { running = null; }

async function doSync(): Promise<boolean> {
  const server = await fetchUserData();
  if (server === null) return false;
  const ay = mergeProgress(lget(AY), server["al-ayyam-progress"], "challenges", "score");
  const mc = mergeProgress(lget(MC), server["monte-cristo-progress"], "puzzles", "solved");
  const lc = isObj(lget(CHEM)) ? (lget(CHEM) as Obj) : {};
  const sc = isObj(server["chem-lab"]) ? (server["chem-lab"] as Obj) : {};
  const counts: Record<string, number> = {};
  for (const src of [lc.counts, sc.counts]) for (const [k, v] of Object.entries(isObj(src) ? src : {})) counts[k] = Math.max(counts[k] ?? 0, Number(v) || 0);
  const chem = { points: Math.max(Number(lc.points) || 0, Number(sc.points) || 0), counts, badges: [...new Set([...arr(lc.badges), ...arr(sc.badges)])] };
  lset(CHEM, chem);
  void pushUserData("chem-lab", chem);
  lset(AY, ay);
  lset(MC, mc);
  const study = mergeStudyProgress(lget(STUDY), server["study-progress"]);
  lset(STUDY, study);
  await Promise.all([pushUserData("al-ayyam-progress", ay), pushUserData("monte-cristo-progress", mc), pushUserData("study-progress", study)]);

  const ls = readSettings();
  const ss = isObj(server.settings) ? server.settings : null;
  if (ss && Number(ss.at) > Number(ls.at)) applySettings(ss);
  else if (ls.theme || ls.mcReader || ls.ayyamNight) await pushUserData("settings", ls);
  return true;
}

/** Call after any local write to progress keys. */
export function pushProgress(which: "al-ayyam" | "monte-cristo") {
  const k = which === "al-ayyam" ? AY : MC;
  void pushUserData(`${which}-progress`, lget(k));
}
/** Call after any local write to the study-progress key. */
export function pushStudyProgress() {
  void pushUserData("study-progress", lget(STUDY));
}

/** Call after a settings change (theme, night reading, reader prefs). */
export function pushSettings() {
  try { localStorage.setItem(SET_AT, String(Date.now())); } catch { /* ignore */ }
  void pushUserData("settings", readSettings());
}
