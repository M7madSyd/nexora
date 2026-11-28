"use client";

import { useEffect, useState } from "react";
import { getSupabase } from "@/lib/supabase/client";

type Announcement = { id: string; body: string; created_at: string };
const DISMISS_KEY = "nexora:announcements:dismissed";

function dismissed(): string[] {
  try {
    return JSON.parse(localStorage.getItem(DISMISS_KEY) ?? "[]") as string[];
  } catch {
    return [];
  }
}

export default function Announcements() {
  const [items, setItems] = useState<Announcement[]>([]);

  useEffect(() => {
    const sb = getSupabase();
    if (!sb) return;
    sb.auth.getSession().then(async ({ data }) => {
      if (!data.session) return;
      const { data: rows } = await sb
        .from("announcements")
        .select("id,body,created_at")
        .order("created_at", { ascending: false })
        .limit(3);
      if (!rows) return;
      const hidden = dismissed();
      setItems((rows as Announcement[]).filter((r) => !hidden.includes(r.id)));
    });
  }, []);

  function dismiss(id: string) {
    localStorage.setItem(DISMISS_KEY, JSON.stringify([...dismissed(), id].slice(-20)));
    setItems((prev) => prev.filter((x) => x.id !== id));
  }

  if (items.length === 0) return null;

  return (
    <div className="space-y-2 mb-6">
      {items.map((a) => (
        <div key={a.id} className="card p-4 border-[var(--accent)] flex items-start gap-3">
          <span className="text-xl">📢</span>
          <div className="flex-1">
            <p className="text-sm font-bold whitespace-pre-line">{a.body}</p>
            <p className="text-[10px] text-[var(--text-dim)] mt-1">
              {new Date(a.created_at).toLocaleDateString("ar-EG")}
            </p>
          </div>
          <button onClick={() => dismiss(a.id)} aria-label="إخفاء الإعلان" className="text-[var(--text-dim)] hover:text-[var(--text)] text-lg leading-none">
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
