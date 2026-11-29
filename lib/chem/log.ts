"use client";
// Local experiment log + notebook note (device-only).
export type LogEntry = { t: number; mode: "cation" | "anion"; reagent: string; obs: string };
const LK = "nexora:chem-log";
const NK = "nexora:chem-note";
export function getLog(): LogEntry[] {
  try { const v = JSON.parse(localStorage.getItem(LK) ?? "[]"); return Array.isArray(v) ? v : []; } catch { return []; }
}
export function addLog(e: LogEntry) {
  const l = [e, ...getLog()].slice(0, 100);
  localStorage.setItem(LK, JSON.stringify(l));
  window.dispatchEvent(new Event("nexora:chemlog"));
}
export function clearLog() { localStorage.removeItem(LK); window.dispatchEvent(new Event("nexora:chemlog")); }
export function getNote() { try { return localStorage.getItem(NK) ?? ""; } catch { return ""; } }
export function setNote(s: string) { try { localStorage.setItem(NK, s.slice(0, 5000)); } catch {} }
