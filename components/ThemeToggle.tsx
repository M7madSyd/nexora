"use client";

import { useEffect, useState } from "react";
import { pushSettings } from "@/lib/userdata";

const KEY = "nexora:theme";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const saved = (typeof window !== "undefined" && localStorage.getItem(KEY)) || "dark";
    const t = saved === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = t;
    Promise.resolve().then(() => setTheme(t));
  }, []);

  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem(KEY, next);
    pushSettings();
  }

  return (
    <button
      onClick={toggle}
      className="chip hover:border-[var(--accent)]"
      title={theme === "dark" ? "الوضع النهاري" : "الوضع الليلي"}
      aria-label="تبديل المظهر"
    >
      {theme === "dark" ? "☀️" : "🌙"}
    </button>
  );
}
