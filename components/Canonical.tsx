"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const BASE = "https://hazakerm3ak.vercel.app";

/** Injects an absolute canonical URL (always the Vercel host) so the Netlify mirror consolidates into one indexed copy. */
export default function Canonical() {
  const pathname = usePathname();
  useEffect(() => {
    const href = `${BASE}${pathname === "/" ? "/" : pathname}`;
    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = href;
  }, [pathname]);
  return null;
}
