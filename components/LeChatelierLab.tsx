"use client";

import { useMemo, useState } from "react";

type Stress = "none" | "addN2" | "addH2" | "removeNH3" | "heat" | "cool" | "pressure";

const info: Record<Stress, { label: string; shift: -1 | 0 | 1; why: string }> = {
  none: { label: "النظام متزن", shift: 0, why: "سرعة التفاعل الطردي = سرعة العكسي، والتراكيز ثابتة." },
  addN2: { label: "إضافة N₂ (متفاعل)", shift: 1, why: "زيادة تركيز متفاعل ⇒ النظام يستهلكه في الاتجاه الطردي ⇒ يزداد NH₃." },
  addH2: { label: "إضافة H₂ (متفاعل)", shift: 1, why: "نفس الفكرة: الاتزان يزيح طرديًا للتخلص من الزيادة ⇒ يزداد NH₃." },
  removeNH3: { label: "سحب NH₃ (ناتج)", shift: 1, why: "نقص ناتج ⇒ النظام يعوضه بمزيد من التفاعل الطردي — وده مبدأ التصنيع الفعلي." },
  heat: { label: "رفع درجة الحرارة", shift: -1, why: "التفاعل طارد ⇒ الحرارة ناتج. إضافتها تزيح الاتزان عكسيًا (الماص) ⇒ يقل NH₃ وتقل Kc." },
  cool: { label: "خفض درجة الحرارة", shift: 1, why: "سحب حرارة من تفاعل طارد ⇒ الاتزان يزيح طرديًا لتعويضها ⇒ يزداد NH₃ وتزداد Kc." },
  pressure: { label: "زيادة الضغط", shift: 1, why: "4 مولات غاز ⇒ 2 مول: الضغط يدفع ناحية العدد الأقل من المولات (النواتج) ⇒ يزداد NH₃. Kc ثابتة." },
};

export default function LeChatelierLab() {
  const [stress, setStress] = useState<Stress>("none");
  const st = info[stress];

  const bars = useMemo(() => {
    const base = { reactants: 50, products: 50 };
    if (st.shift === 1) return { reactants: 30, products: 70 };
    if (st.shift === -1) return { reactants: 70, products: 30 };
    return base;
  }, [st.shift]);

  return (
    <div className="card p-5">
      <h3 className="font-black mb-1">🧪 معمل الاتزان الكيميائي (تفاعل هابر)</h3>
      <p className="text-xs text-[var(--text-dim)] mb-3">N₂ + 3H₂ ⇌ 2NH₃ + حرارة — جرّب كل إجهاد وشوف لوشاتلييه شغال قدامك</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {(Object.keys(info) as Stress[]).filter((k) => k !== "none").map((k) => (
          <button key={k} onClick={() => setStress(k)} className={`btn text-xs px-3 py-2 ${stress === k ? "btn-primary" : "btn-ghost"}`}>{info[k].label}</button>
        ))}
        <button onClick={() => setStress("none")} className="btn btn-ghost text-xs px-3 py-2">↺ صفّر</button>
      </div>

      <div className="space-y-2 mb-4">
        <div>
          <div className="flex justify-between text-xs mb-1"><span className="font-bold">المتفاعلات (N₂ + H₂)</span><span>{bars.reactants}%</span></div>
          <div className="h-4 rounded-full bg-[var(--bg-soft)] overflow-hidden border border-[var(--border)]">
            <div className="h-full bg-[var(--accent)] transition-all duration-700" style={{ width: `${bars.reactants}%` }} />
          </div>
        </div>
        <div>
          <div className="flex justify-between text-xs mb-1"><span className="font-bold">الناتج (NH₃)</span><span>{bars.products}%</span></div>
          <div className="h-4 rounded-full bg-[var(--bg-soft)] overflow-hidden border border-[var(--border)]">
            <div className="h-full bg-[var(--good)] transition-all duration-700" style={{ width: `${bars.products}%` }} />
          </div>
        </div>
      </div>

      <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
        <p className="font-bold mb-1">{st.shift === 1 ? "⬅ الاتزان بيزيح في الاتجاه الطردي" : st.shift === -1 ? "➡ الاتزان بيزيح في الاتجاه العكسي" : "⚖️ الاتزان ثابت"}</p>
        <p className="text-[var(--text-dim)]">{st.why}</p>
      </div>
    </div>
  );
}
