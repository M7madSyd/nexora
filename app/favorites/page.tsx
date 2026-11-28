"use client";

import { useEffect, useState } from "react";
import Link from "@/components/HardLink";
import { getFavorites, getScores } from "@/lib/local";
import { subjects } from "@/lib/content";

export default function FavoritesPage() {
  const [favs, setFavs] = useState<string[]>([]);
  const [scores, setScores] = useState<Record<string, { best: number; total: number; attempts: number }>>({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    Promise.resolve().then(() => {
      setFavs(getFavorites());
      setScores(getScores());
      setReady(true);
    });
  }, []);

  if (!ready) return null;

  const items = favs
    .map((f) => {
      const [sid, lid] = f.split("/");
      const s = subjects.find((x) => x.id === sid);
      const l = s?.lessons.find((x) => x.id === lid);
      return s && l ? { s, l, key: f } : null;
    })
    .filter(Boolean) as { s: (typeof subjects)[number]; l: (typeof subjects)[number]["lessons"][number]; key: string }[];

  const doneQuizzes = Object.entries(scores);

  return (
    <div>
      <h1 className="text-2xl font-black mb-1">⭐ المفضلة ودرجاتك</h1>
      <p className="text-[var(--text-dim)] text-sm mb-5">الدروس اللي حفظتها وأعلى درجاتك في الكويزات</p>

      <h2 className="font-black mb-2">الدروس المفضلة</h2>
      {items.length === 0 ? (
        <div className="card p-5 text-center text-[var(--text-dim)] text-sm mb-6">
          لسه مفيش مفضلة — افتح أي درس ودوس ☆ ضيف للمفضلة
        </div>
      ) : (
        <div className="space-y-2 mb-6">
          {items.map(({ s, l, key }) => (
            <Link key={key} href={`/subjects/${s.id}/${l.id}`} className="card p-3 flex items-center gap-3 hover:border-[var(--accent)] transition">
              <span className="text-2xl">{s.icon}</span>
              <div className="flex-1">
                <p className="font-bold text-sm">{l.title}</p>
                <p className="text-xs text-[var(--text-dim)]">{s.title}</p>
              </div>
              ⭐
            </Link>
          ))}
        </div>
      )}

      <h2 className="font-black mb-2">سجل الكويزات</h2>
      {doneQuizzes.length === 0 ? (
        <div className="card p-5 text-center text-[var(--text-dim)] text-sm">لسه مخدتش كويزات — ابدأ من المواد 💪</div>
      ) : (
        <div className="space-y-2">
          {doneQuizzes.map(([id, sc]) => {
            const [sid, lid] = id.split("/");
            const s = subjects.find((x) => x.id === sid);
            const l = s?.lessons.find((x) => x.id === lid);
            const name = l ? l.title : id === `exam/${sid}` ? "امتحان شامل" : id;
            return (
              <div key={id} className="card p-3 flex items-center gap-3">
                <span className="text-2xl">{s?.icon ?? "📝"}</span>
                <div className="flex-1">
                  <p className="font-bold text-sm">{name}</p>
                  <p className="text-xs text-[var(--text-dim)]">{sc.attempts} محاولة</p>
                </div>
                <span className="chip">🏆 أفضل نتيجة: {sc.best}/{sc.total}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
