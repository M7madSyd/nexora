"use client";

// Chemistry lab progress: points, solved samples, achievements. localStorage first, synced to the account via user_data.
import { pushUserData } from "@/lib/sync";

const KEY = "nexora:chem-lab";
export type ChemProgress = { points: number; counts: Record<string, number>; badges: string[] };

export const CHEM_BADGES: { id: string; icon: string; title: string; desc: string; test: (p: ChemProgress) => boolean }[] = [
  { id: "first-test", icon: "labs", title: "أول تجربة", desc: "جرّبت أول كاشف", test: (p) => (p.counts.test ?? 0) >= 1 },
  { id: "cation-1", icon: "search", title: "محلل كاتيونات", desc: "حددت كاتيون مجهول", test: (p) => (p.counts["cation-solved"] ?? 0) >= 1 },
  { id: "anion-1", icon: "chemistry", title: "محلل أنيونات", desc: "حددت أنيون مجهول", test: (p) => (p.counts["anion-solved"] ?? 0) >= 1 },
  { id: "five", icon: "favorites", title: "خمس عينات", desc: "حللت 5 عينات مجهولة", test: (p) => (p.counts["cation-solved"] ?? 0) + (p.counts["anion-solved"] ?? 0) >= 5 },
  { id: "kc", icon: "note", title: "خبير Kc", desc: "حسبت Kc خطوة بخطوة", test: (p) => (p.counts.kc ?? 0) >= 1 },
  { id: "equilibrium", icon: "bolt", title: "لوشاتيليه", desc: "جرّبت 3 إجهادات على الاتزان", test: (p) => (p.counts.stress ?? 0) >= 3 },
];

export function getChem(): ChemProgress {
  const empty: ChemProgress = { points: 0, counts: {}, badges: [] };
  if (typeof window === "undefined") return empty;
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "null");
    return v && typeof v === "object" ? { points: Number(v.points) || 0, counts: v.counts ?? {}, badges: Array.isArray(v.badges) ? v.badges : [] } : empty;
  } catch { return empty; }
}

function save(p: ChemProgress) {
  localStorage.setItem(KEY, JSON.stringify(p));
  window.dispatchEvent(new Event("nexora:chem"));
  void pushUserData("chem-lab", p);
}

export function recordChemEvent(kind: string, points = 0) {
  const p = getChem();
  p.counts[kind] = (p.counts[kind] ?? 0) + 1;
  p.points += points;
  for (const b of CHEM_BADGES) if (!p.badges.includes(b.id) && b.test(p)) p.badges.push(b.id);
  save(p);
}
export function addChemPoints(points: number, kind: string) { recordChemEvent(kind, points); }
