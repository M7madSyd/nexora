"use client";

import { getSupabase } from "./supabase/client";

const USER_KEYS = ["nexora:scores", "nexora:favorites", "nexora:al-ayyam-progress", "nexora:monte-cristo-progress", "nexora:settings-at", "nexora:chem-lab"];

/** Everything above is already synced to the account, so it is cleared on sign-out (no leaking into the next user on a shared device). */
export async function signOutAndClear() {
  const sb = getSupabase();
  if (sb) await sb.auth.signOut();
  try { USER_KEYS.forEach((k) => localStorage.removeItem(k)); sessionStorage.removeItem("nexora:synced-reload"); } catch { /* ignore */ }
}

export function friendlyAuthError(message: string): string {
  const m = message.toLowerCase();
  if (m.includes("invalid login")) return "الإيميل أو الباسورد غلط. راجعهم وجرّب تاني.";
  if (m.includes("email not confirmed")) return "لسه ما أكدتش الإيميل. افتح لينك التأكيد اللي بعتناهولك.";
  if (m.includes("already registered") || m.includes("already been registered")) return "الإيميل ده عليه حساب بالفعل. سجّل دخول أو استعمل «نسيت الباسورد».";
  if (m.includes("password") && m.includes("least")) return "الباسورد قصيرة. لازم ٨ حروف على الأقل.";
  if (m.includes("rate limit") || m.includes("too many")) return "محاولات كتير. استنى دقيقة وجرّب تاني.";
  if (m.includes("invalid email") || m.includes("unable to validate email")) return "الإيميل مكتوب غلط.";
  if (m.includes("network") || m.includes("fetch")) return "مفيش اتصال بالنت. جرّب تاني.";
  if (m.includes("same password") || m.includes("different from the old")) return "الباسورد الجديدة لازم تختلف عن القديمة.";
  return "حصلت مشكلة. جرّب تاني بعد شوية.";
}

export const PASSWORD_MIN = 8;
export function passwordProblem(p: string): string | null {
  if (p.length < PASSWORD_MIN) return `الباسورد لازم تكون ${PASSWORD_MIN} حروف على الأقل`;
  return null;
}

/** Only same-site relative paths are allowed as a post-login destination (blocks open redirects). */
export function safeNext(raw: string | null | undefined): string {
  if (!raw) return "/";
  try {
    const v = decodeURIComponent(raw);
    if (!v.startsWith("/") || v.startsWith("//") || v.startsWith("/\\") || v.includes("://")) return "/";
    if (v === "/login" || v.startsWith("/login?") || v.startsWith("/reset")) return "/";
    return v;
  } catch {
    return "/";
  }
}

export class AuthTimeout extends Error {
  constructor() { super("network timeout"); }
}

/** Never leave a button or spinner hanging: rejects after ms if the server does not answer. */
export function withTimeout<T>(p: PromiseLike<T>, ms = 15000): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const t = setTimeout(() => reject(new AuthTimeout()), ms);
    Promise.resolve(p).then(
      (v) => { clearTimeout(t); resolve(v); },
      (e) => { clearTimeout(t); reject(e); },
    );
  });
}

export function passwordStrength(p: string): 0 | 1 | 2 | 3 {
  if (!p) return 0;
  let s = 0;
  if (p.length >= PASSWORD_MIN) s++;
  if (p.length >= 12 || (/[a-zA-Z]/.test(p) && /\d/.test(p))) s++;
  if (/[^a-zA-Z0-9]/.test(p) && p.length >= PASSWORD_MIN) s++;
  return Math.max(p.length < PASSWORD_MIN ? 1 : s, 1) as 1 | 2 | 3;
}
