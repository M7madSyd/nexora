"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import { recordChemEvent } from "@/lib/chem/progress";

type Stress = "none" | "addN2" | "addH2" | "removeNH3" | "heat" | "cool" | "pressure" | "catalyst";
type Counts = [number, number, number]; // N2, H2, NH3 (qualitative particle picture, not exact amounts)

const BASE: Counts = [4, 12, 8];

const info: Record<Stress, { label: string; shift: -1 | 0 | 1; why: string; at: Counts; after: Counts; kc: string; small?: boolean; hot?: "up" | "down" }> = {
  none: { label: "النظام متزن", shift: 0, why: "سرعة التفاعل الطردي = سرعة العكسي، والتراكيز ثابتة.", at: BASE, after: BASE, kc: "Kc ثابتة" },
  addN2: { label: "إضافة N₂ (متفاعل)", shift: 1, why: "زيادة تركيز متفاعل ⇒ النظام يستهلكه في الاتجاه الطردي ⇒ يزداد NH₃.", at: [8, 12, 8], after: [7, 9, 10], kc: "Kc ثابتة (نفس الحرارة)" },
  addH2: { label: "إضافة H₂ (متفاعل)", shift: 1, why: "نفس الفكرة: الاتزان يزيح طرديًا للتخلص من الزيادة ⇒ يزداد NH₃.", at: [4, 18, 8], after: [3, 15, 10], kc: "Kc ثابتة (نفس الحرارة)" },
  removeNH3: { label: "سحب NH₃ (ناتج)", shift: 1, why: "نقص ناتج ⇒ النظام يعوضه بمزيد من التفاعل الطردي (وده مبدأ التصنيع الفعلي).", at: [4, 12, 4], after: [3, 9, 6], kc: "Kc ثابتة (نفس الحرارة)" },
  heat: { label: "رفع درجة الحرارة", shift: -1, why: "التفاعل طارد للحرارة ⇒ الحرارة كأنها ناتج. إضافتها تزيح الاتزان عكسيًا (الماص) ⇒ يقل NH₃ وتقل Kc.", at: BASE, after: [5, 15, 6], kc: "Kc تقل", hot: "up" },
  cool: { label: "خفض درجة الحرارة", shift: 1, why: "سحب حرارة من تفاعل طارد ⇒ الاتزان يزيح طرديًا لتعويضها ⇒ يزداد NH₃ وتزداد Kc.", at: BASE, after: [3, 9, 10], kc: "Kc تزيد", hot: "down" },
  catalyst: { label: "إضافة عامل حفاز", shift: 0, why: "العامل الحفاز يقلل طاقة التنشيط فيسرّع التفاعلين الطردي والعكسي بنفس القدر، فيصل النظام للاتزان أسرع دون أن يتغير وضع الاتزان ولا Kc (كما في الكتاب).", at: BASE, after: BASE, kc: "Kc ثابتة" },
  pressure: { label: "زيادة الضغط (تصغير الحجم)", shift: 1, why: "4 مولات غاز ⇒ 2 مول: زيادة الضغط تزيح ناحية العدد الأقل من المولات (النواتج) ⇒ يزداد NH₃. Kc ثابتة.", at: BASE, after: [3, 9, 10], kc: "Kc ثابتة (نفس الحرارة)", small: true },
};

const COLORS = ["#3b82f6", "#e2e8f0", "#22c55e"];
const NAMES = ["N₂", "H₂", "NH₃"];

function Box({ counts, small, hot }: { counts: Counts; small?: boolean; hot?: "up" | "down" }) {
  const items: { sp: number; i: number; x: number; y: number; d: number }[] = [];
  counts.forEach((n, sp) => {
    for (let i = 0; i < n; i++) {
      const r = (a: number) => ((sp * 7919 + i * 104729 + a * 1299709) % 9973) / 9973;
      items.push({ sp, i, x: 6 + r(1) * 88, y: 8 + r(2) * 84, d: r(3) * 2 });
    }
  });
  const speed = hot === "up" ? 0.7 : hot === "down" ? 2.4 : 1.4;
  return (
    <div className="relative mx-auto rounded-xl border-2 overflow-hidden"
      style={{ width: "100%", maxWidth: 360, height: small ? 130 : 200, transition: "height .8s ease, background .8s", borderColor: hot === "up" ? "#ef4444" : hot === "down" ? "#38bdf8" : "var(--border)", background: hot === "up" ? "#ef444414" : hot === "down" ? "#38bdf814" : "var(--bg-soft)" }}>
      <style>{`@keyframes chJig{0%{transform:translate(0,0)}25%{transform:translate(7px,-5px)}50%{transform:translate(-5px,6px)}75%{transform:translate(6px,5px)}100%{transform:translate(0,0)}}@keyframes chIn{from{opacity:0;transform:scale(.2)}to{opacity:1;transform:scale(1)}}@media (prefers-reduced-motion:reduce){.chp{animation:none!important}}`}</style>
      {items.map((p) => (
        <span key={`${p.sp}-${p.i}`} className="chp absolute rounded-full block"
          style={{ left: `${p.x}%`, top: `${p.y * (small ? 0.62 : 1)}%`, width: p.sp === 2 ? 15 : p.sp === 0 ? 13 : 9, height: p.sp === 2 ? 15 : p.sp === 0 ? 13 : 9, background: COLORS[p.sp], border: "1px solid #0004", transition: "top .8s ease", animation: `chIn .5s ease-out both, chJig ${speed + p.d}s ease-in-out ${p.d}s infinite` }} />
      ))}
    </div>
  );
}

export default function LeChatelierLab() {
  const [stress, setStress] = useState<Stress>("none");
  const [phase, setPhase] = useState<"at" | "after">("after");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const st = info[stress];
  const counts = phase === "at" ? st.at : st.after;

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  function apply(k: Stress) {
    if (timer.current) clearTimeout(timer.current);
    setStress(k);
    if (k === "none") { setPhase("after"); return; }
    recordChemEvent("stress");
    setPhase("at");
    timer.current = setTimeout(() => setPhase("after"), 1400);
  }

  const total = counts[0] + counts[1] + counts[2];
  const reactants = counts[0] + counts[1];
  const pct = (n: number) => Math.round((n / total) * 100);

  return (
    <div className="card p-5">
      <h3 className="font-black mb-1 inline-flex items-center gap-1.5"><Icon name="labs" size={18} /> معمل الاتزان الكيميائي (تفاعل هابر)</h3>
      <p className="text-xs text-[var(--text-dim)] mb-3"><span dir="ltr" className="font-mono">N₂ + 3H₂ ⇌ 2NH₃  ΔH = −92 kJ</span> جرّب كل إجهاد وشوف الجزيئات بتتحرك والاتزان بيزيح قدامك. (الرسم نوعي مش كميات دقيقة)</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {(Object.keys(info) as Stress[]).filter((k) => k !== "none").map((k) => (
          <button key={k} onClick={() => apply(k)} className={`btn text-xs px-3 py-2 ${stress === k ? "btn-primary" : "btn-ghost"}`}>{info[k].label}</button>
        ))}
        <button onClick={() => apply("none")} className="btn btn-ghost text-xs px-3 py-2">↺ صفّر</button>
      </div>

      <Box counts={counts} small={stress === "pressure" && phase === "at" ? true : stress === "pressure"} hot={st.hot} />
      <div className="flex justify-center gap-4 text-xs mt-2 mb-3">
        {NAMES.map((n, i) => (<span key={n} className="flex items-center gap-1"><span className="inline-block w-3 h-3 rounded-full border border-[#0004]" style={{ background: COLORS[i] }} />{n} ({counts[i]})</span>))}
      </div>

      <div className="space-y-2 mb-4">
        <div>
          <div className="flex justify-between text-xs mb-1"><span className="font-bold">المتفاعلات (N₂ + H₂)</span><span>{pct(reactants)}%</span></div>
          <div className="h-3 rounded-full bg-[var(--bg-soft)] overflow-hidden border border-[var(--border)]"><div className="h-full bg-[var(--accent)] transition-all duration-700" style={{ width: `${pct(reactants)}%` }} /></div>
        </div>
        <div>
          <div className="flex justify-between text-xs mb-1"><span className="font-bold">الناتج (NH₃)</span><span>{pct(counts[2])}%</span></div>
          <div className="h-3 rounded-full bg-[var(--bg-soft)] overflow-hidden border border-[var(--border)]"><div className="h-full bg-[var(--good)] transition-all duration-700" style={{ width: `${pct(counts[2])}%` }} /></div>
        </div>
      </div>

      <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
        <p className="font-bold mb-1">
          {stress === "none" ? "⚖️ الاتزان ثابت" : phase === "at" ? "⚡ لحظة تطبيق الإجهاد: الاتزان اختل" : st.shift === 1 ? "⬅ الاتزان زاح في الاتجاه الطردي" : "➡ الاتزان زاح في الاتجاه العكسي"}
        </p>
        <p className="text-[var(--text-dim)]">{st.why}</p>
        {stress !== "none" && <p className="text-xs mt-1 font-bold">{st.kc}</p>}
      </div>
    </div>
  );
}
