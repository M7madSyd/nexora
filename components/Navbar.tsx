"use client";

import Link from "@/components/HardLink";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";
import Icon, { type IconName } from "./Icon";
import { getSupabase } from "@/lib/supabase/client";

const items: { href: string; label: string; icon: IconName }[] = [
  { href: "/", label: "الرئيسية", icon: "home" },
  { href: "/subjects", label: "المواد", icon: "subjects" },
  { href: "/library", label: "المكتبة", icon: "library" },
  { href: "/exams", label: "الامتحانات", icon: "exams" },
  { href: "/summaries", label: "الملخصات", icon: "summaries" },
  { href: "/labs", label: "المعامل", icon: "labs" },
  { href: "/stories", label: "الحكايات", icon: "stories" },
  { href: "/review", label: "المراجعة", icon: "exams" },
  { href: "/favorites", label: "المفضلة", icon: "favorites" },
];

const primary = items.slice(0, 4);
const secondary = items.slice(4);

export default function Navbar() {
  const pathname = usePathname();
  const [isAdmin, setIsAdmin] = useState(false);
  const [more, setMore] = useState(false);
  useEffect(() => { setMore(false); }, [pathname]);
  useEffect(() => {
    const sb = getSupabase();
    if (!sb) return;
    let cancelled = false;
    async function check() {
      const { data } = await sb!.auth.getSession();
      const uid = data.session?.user.id;
      if (!uid) { if (!cancelled) setIsAdmin(false); return; }
      // flaky connections: retry the role read a few times before giving up
      for (let attempt = 0; attempt < 3; attempt++) {
        const { data: p, error } = await sb!.from("profiles").select("role").eq("id", uid).single();
        if (cancelled) return;
        if (p?.role === "admin") { setIsAdmin(true); return; }
        if (!error) return; // definitive answer: not admin
        await new Promise((r) => setTimeout(r, 1500 * (attempt + 1)));
      }
    }
    check();
    const { data: sub } = sb.auth.onAuthStateChange(() => check());
    return () => { cancelled = true; sub.subscription.unsubscribe(); };
  }, []);
  return (
    <>
      {/* Top bar (desktop) */}
      <nav className="hidden md:block fixed top-0 inset-x-0 z-50 border-b border-[var(--border)] backdrop-blur" style={{ background: "var(--nav-bg)" }}>
        <div className="mx-auto max-w-5xl px-4 min-h-14 py-1 flex items-center justify-center gap-1 flex-wrap">
          <Link href="/" className="font-black text-lg text-[var(--accent)] ml-4 whitespace-nowrap inline-flex items-center gap-2">
            <Icon name="book" size={20} />
            هذاكر معاك
          </Link>
          {items.map((it) => (
            <Link key={it.href} href={it.href}
              className={`px-3 py-2 rounded-lg text-sm whitespace-nowrap ${pathname === it.href ? "bg-[var(--card-hover)] text-[var(--text)]" : "text-[var(--text-dim)] hover:text-[var(--text)]"}`}>
              <Icon name={it.icon} size={15} className="ml-1" /> {it.label}
            </Link>
          ))}
          {isAdmin && (
            <Link href="/admin" className={`px-3 py-2 rounded-lg text-sm whitespace-nowrap ${pathname === "/admin" ? "bg-[var(--card-hover)] text-[var(--text)]" : "text-[var(--text-dim)] hover:text-[var(--text)]"}`}><Icon name="admin" size={15} className="ml-1" /> المدير</Link>
          )}
          <Link href="/login" className="mr-auto px-3 py-2 rounded-lg text-sm text-[var(--text-dim)] hover:text-[var(--text)] whitespace-nowrap"><Icon name="account" size={15} className="ml-1" /> حسابي</Link>
          <ThemeToggle />
        </div>
      </nav>
      <div className="hidden md:block h-14" />
      {/* Bottom nav (mobile): four primary tabs + a "more" sheet, so labels never collide at 390px */}
      {more && (
        <button type="button" aria-label="إغلاق القائمة" onClick={() => setMore(false)} className="md:hidden fixed inset-0 z-40 bg-black/40" />
      )}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-50 border-t border-[var(--border)] backdrop-blur" style={{ background: "var(--nav-bg)" }}>
        <div className="grid grid-cols-5">
          {primary.map((it) => (
            <Link key={it.href} href={it.href}
              className={`flex flex-col items-center justify-center gap-0.5 py-2 text-[10px] leading-tight ${pathname === it.href ? "text-[var(--accent)]" : "text-[var(--text-dim)]"}`}>
              <Icon name={it.icon} size={20} />
              <span>{it.label}</span>
            </Link>
          ))}
          <button type="button" onClick={() => setMore((v) => !v)} aria-expanded={more} aria-label="المزيد من الأقسام"
            className={`flex flex-col items-center justify-center gap-0.5 py-2 text-[10px] leading-tight ${more ? "text-[var(--accent)]" : "text-[var(--text-dim)]"}`}>
            <Icon name="arrow" size={20} className={more ? "rotate-90" : "-rotate-90"} />
            <span>المزيد</span>
          </button>
        </div>
        {more && (
          <div className="absolute bottom-full inset-x-0 mb-2 mx-2 rounded-2xl border border-[var(--border)] shadow-xl p-2 grid grid-cols-3 gap-1" style={{ background: "var(--nav-bg)" }}>
            {secondary.map((it) => (
              <Link key={it.href} href={it.href}
                className={`flex flex-col items-center gap-1 rounded-xl px-1 py-3 text-[11px] leading-tight ${pathname === it.href ? "bg-[var(--card-hover)] text-[var(--accent)]" : "text-[var(--text-dim)]"}`}>
                <Icon name={it.icon} size={20} />
                <span>{it.label}</span>
              </Link>
            ))}
            <Link href="/login" className={`flex flex-col items-center gap-1 rounded-xl px-1 py-3 text-[11px] leading-tight ${pathname === "/login" ? "bg-[var(--card-hover)] text-[var(--accent)]" : "text-[var(--text-dim)]"}`}>
              <Icon name="account" size={20} />
              <span>حسابي</span>
            </Link>
            {isAdmin && (
              <Link href="/admin" className={`flex flex-col items-center gap-1 rounded-xl px-1 py-3 text-[11px] leading-tight ${pathname === "/admin" ? "bg-[var(--card-hover)] text-[var(--accent)]" : "text-[var(--text-dim)]"}`}>
                <Icon name="admin" size={20} />
                <span>المدير</span>
              </Link>
            )}
            <div className="flex flex-col items-center justify-center gap-1 rounded-xl px-1 py-3 text-[11px] text-[var(--text-dim)]">
              <ThemeToggle />
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
