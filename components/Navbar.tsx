"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/", label: "الرئيسية", icon: "🏠" },
  { href: "/subjects", label: "المواد", icon: "📚" },
  { href: "/library", label: "المكتبة", icon: "📂" },
  { href: "/exams", label: "الامتحانات", icon: "📝" },
  { href: "/summaries", label: "الملخصات", icon: "🗒️" },
  { href: "/labs", label: "المعامل", icon: "🧪" },
  { href: "/favorites", label: "المفضلة", icon: "⭐" },
];

export default function Navbar() {
  const pathname = usePathname();
  return (
    <>
      {/* Top bar (desktop) */}
      <nav className="hidden md:block fixed top-0 inset-x-0 z-50 border-b border-[var(--border)] bg-[rgba(11,18,32,.9)] backdrop-blur">
        <div className="mx-auto max-w-5xl px-4 h-14 flex items-center gap-1 overflow-x-auto">
          <Link href="/" className="font-black text-lg grad-text ml-4 whitespace-nowrap">هذاكر معاك</Link>
          {items.map((it) => (
            <Link key={it.href} href={it.href}
              className={`px-3 py-2 rounded-lg text-sm whitespace-nowrap ${pathname === it.href ? "bg-[var(--card-hover)] text-white" : "text-[var(--text-dim)] hover:text-white"}`}>
              {it.icon} {it.label}
            </Link>
          ))}
          <Link href="/login" className="mr-auto px-3 py-2 rounded-lg text-sm text-[var(--text-dim)] hover:text-white whitespace-nowrap">👤 حسابي</Link>
        </div>
      </nav>
      <div className="hidden md:block h-14" />
      {/* Bottom nav (mobile) */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-50 border-t border-[var(--border)] bg-[rgba(11,18,32,.95)] backdrop-blur">
        <div className="grid grid-cols-7">
          {items.map((it) => (
            <Link key={it.href} href={it.href}
              className={`flex flex-col items-center py-2 text-[10px] ${pathname === it.href ? "text-[var(--accent)]" : "text-[var(--text-dim)]"}`}>
              <span className="text-lg">{it.icon}</span>
              {it.label}
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
