"use client";

import { useState } from "react";
import Icon from "../Icon";
import { recordChemEvent } from "@/lib/chem/progress";

// Book experiment (Ch.3, Fig 3-4): 2NO2 (brown) ⇌ N2O4 (colourless) + heat.
type T = "cold" | "room" | "hot";
const STATES: Record<T, { label: string; color: string; no2: number; text: string }> = {
  cold: { label: "مخلوط مبرد", color: "#fde8d8", no2: 2, text: "اللون البني يخف تدريجيًا حتى يزول: الاتزان يزاح طرديًا (الطارد للحرارة) فيزيد N₂O₄ عديم اللون." },
  room: { label: "درجة حرارة الغرفة 25°C", color: "#d97706", no2: 6, text: "لون بني باهت: خليط من NO₂ و N₂O₄ في حالة اتزان." },
  hot: { label: "ماء ساخن", color: "#7c2d12", no2: 10, text: "اللون البني المحمر يزداد: الاتزان يزاح عكسيًا (الماص للحرارة) فيزيد NO₂." },
};

export default function No2Lab() {
  const [t, setT] = useState<T>("room");
  const st = STATES[t];
  return (
    <div className="card p-5">
      <h3 className="font-black mb-1 inline-flex items-center gap-1.5"><Icon name="bolt" size={18} /> اتزان NO₂ / N₂O₄ (تجربة الكتاب)</h3>
      <p dir="ltr" className="font-mono text-xs text-[var(--accent)] mb-2 text-left">2NO₂(g) ⇌ N₂O₄(g) + Heat</p>
      <p className="text-xs text-[var(--text-dim)] mb-3">NO₂ بني محمر، و N₂O₄ عديم اللون. غيّر درجة الحرارة وشوف لون الدورق.</p>
      <div className="flex gap-2 mb-3 flex-wrap">
        {(["cold", "room", "hot"] as T[]).map((k) => (
          <button key={k} onClick={() => { setT(k); recordChemEvent("stress"); }} className={`chip ${t === k ? "!border-[var(--accent)] !text-[var(--accent)]" : ""}`}>{k === "cold" ? "❄️ تبريد" : k === "hot" ? "♨️ تسخين" : "🌡️ حرارة الغرفة"}</button>
        ))}
      </div>
      <div className="flex items-center gap-4">
        <svg viewBox="0 0 120 150" className="w-28 shrink-0">
          <rect x="45" y="6" width="30" height="18" rx="3" fill="none" stroke="var(--accent)" strokeWidth="2.5" />
          <path d="M48 24 L48 44 Q10 70 14 118 Q18 142 60 142 Q102 142 106 118 Q110 70 72 44 L72 24" fill={st.color} fillOpacity="0.85" stroke="var(--accent)" strokeWidth="2.5" style={{ transition: "fill .9s" }} />
          {Array.from({ length: st.no2 }).map((_, i) => (
            <circle key={i} cx={34 + ((i * 37) % 54)} cy={78 + ((i * 53) % 50)} r="4" fill="#7c2d12" opacity="0.8" style={{ transition: "all .9s" }} />
          ))}
        </svg>
        <div className="text-sm">
          <p className="font-bold mb-1">{st.label}</p>
          <p className="text-xs leading-relaxed">{st.text}</p>
          <p className="text-xs text-[var(--text-dim)] mt-2">الاستنتاج (الكتاب): التفاعل الطردي طارد للحرارة.</p>
        </div>
      </div>
    </div>
  );
}
