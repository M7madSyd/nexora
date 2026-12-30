"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { getSupabase, supabaseConfigured } from "@/lib/supabase/client";
import Icon from "./Icon";

// Reading is open to visitors (lessons, stories, library, summaries, search, home).
// Account-only: exams, labs, favorites, profile, admin.
const PUBLIC_EXACT = ["/", "/login", "/reset", "/privacy", "/terms", "/search", "/exams"];
const PUBLIC_PREFIX = ["/subjects", "/stories", "/library", "/summaries"];

export default function AuthGate({ children }: { children: React.ReactNode }) {
  const path = usePathname() || "/";
  const isPublic =
    PUBLIC_EXACT.includes(path) ||
    PUBLIC_PREFIX.some((p) => path === p || path.startsWith(p + "/")) ||
    ["/login", "/reset", "/privacy", "/terms"].some((p) => path.startsWith(p + "/"));
  const [state, setState] = useState<"checking" | "in" | "out">(supabaseConfigured() ? "checking" : "in");

  useEffect(() => {
    const sb = getSupabase();
    if (!sb) return;
    let alive = true;
    sb.auth.getSession().then(({ data }) => {
      if (alive) setState(data.session ? "in" : "out");
    });
    const { data } = sb.auth.onAuthStateChange((_e, session) => {
      if (alive) setState(session ? "in" : "out");
    });
    return () => { alive = false; data.subscription.unsubscribe(); };
  }, []);

  useEffect(() => {
    if (state === "out" && !isPublic) {
      const dest = window.location.pathname + window.location.search;
      window.location.replace(dest && dest !== "/" ? `/login?next=${encodeURIComponent(dest)}` : "/login");
    }
  }, [state, isPublic, path]);

  if (isPublic || state === "in") return <>{children}</>;
  return (
    <div className="card p-6 text-center max-w-md mx-auto mt-16 animate-pulse">
      <div className="mb-2 text-[var(--accent)]"><Icon name="book" size={36} /></div>
      <p className="text-sm text-[var(--text-dim)]">{state === "out" ? "لازم تسجّل دخول الأول... ثانية واحدة" : "بنجهّز حسابك..."}</p>
    </div>
  );
}
