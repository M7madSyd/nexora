"use client";

import { useEffect, useState } from "react";
import Icon from "../Icon";
import { CHEM_BADGES, getChem, type ChemProgress } from "@/lib/chem/progress";

export default function ChemProgressPanel() {
  const [p, setP] = useState<ChemProgress>({ points: 0, counts: {}, badges: [] });
  useEffect(() => {
    const upd = () => setP(getChem());
    upd();
    window.addEventListener("nexora:chem", upd);
    return () => window.removeEventListener("nexora:chem", upd);
  }, []);
  const solved = (p.counts["cation-solved"] ?? 0) + (p.counts["anion-solved"] ?? 0);
  return (
    <div className="card p-4 mb-5">
      <div className="flex items-center justify-between mb-2">
        <p className="font-black inline-flex items-center gap-1.5"><Icon name="favorites" size={18} /> إنجازاتك في المعمل</p>
        <p className="text-sm"><b>{p.points}</b> نقطة · <b>{solved}</b> عينة محلولة</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {CHEM_BADGES.map((b) => {
          const on = p.badges.includes(b.id);
          return (
            <span key={b.id} title={b.desc} className={`chip ${on ? "!border-[var(--good)]" : "opacity-40"}`}>
              <Icon name={b.icon} size={12} className="inline-block ml-1" />{b.title}
            </span>
          );
        })}
      </div>
    </div>
  );
}
