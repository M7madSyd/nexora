"use client";

import { useMemo, useRef, useState } from "react";
import Icon from "./Icon";
import { recordChemEvent } from "@/lib/chem/progress";

const SUP: Record<number, string> = { 1: "", 2: "²", 3: "³", 4: "⁴" };

const presets = [
  { name: "مثال الكتاب: I₂ + H₂ ⇌ 2HI", reactants: [{ sym: "I₂", coef: 1, conc: 0.221 }, { sym: "H₂", coef: 1, conc: 0.221 }], products: [{ sym: "HI", coef: 2, conc: 1.563 }] },
  { name: "هابر: N₂ + 3H₂ ⇌ 2NH₃", reactants: [{ sym: "N₂", coef: 1, conc: 0.1 }, { sym: "H₂", coef: 3, conc: 0.3 }], products: [{ sym: "NH₃", coef: 2, conc: 0.2 }] },
  { name: "تحلل HI: 2HI ⇌ H₂ + I₂", reactants: [{ sym: "HI", coef: 2, conc: 0.4 }], products: [{ sym: "H₂", coef: 1, conc: 0.1 }, { sym: "I₂", coef: 1, conc: 0.1 }] },
  { name: "إسترة: CH₃COOH + C₂H₅OH ⇌ Ester + H₂O", reactants: [{ sym: "حمض", coef: 1, conc: 0.5 }, { sym: "كحول", coef: 1, conc: 0.5 }], products: [{ sym: "إستر", coef: 1, conc: 0.3 }, { sym: "ماء", coef: 1, conc: 0.3 }] },
];

export default function KcLab() {
  const [preset, setPreset] = useState(0);
  const [concs, setConcs] = useState<number[][]>(presets.map((p) => [...p.reactants.map((r) => r.conc), ...p.products.map((pr) => pr.conc)]));

  const logged = useRef(false);
  const p = presets[preset];
  const values = concs[preset];
  const species = [...p.reactants.map((r) => ({ ...r, side: "R" as const })), ...p.products.map((r) => ({ ...r, side: "P" as const }))];

  const reacts = species.filter((x) => x.side === "R");
  const prods = species.filter((x) => x.side === "P");
  const val = (sp: (typeof species)[number]) => Math.max(values[species.indexOf(sp)] ?? 0, 0);
  const numV = prods.reduce((a, sp) => a * Math.pow(val(sp), sp.coef), 1);
  const denV = reacts.reduce((a, sp) => a * Math.pow(val(sp), sp.coef), 1);
  const { kc, verdict } = useMemo(() => {
    let num = 1;
    let den = 1;
    species.forEach((s, i) => {
      const c = Math.max(values[i] ?? 0, 0);
      if (s.side === "P") num *= Math.pow(c, s.coef);
      else den *= Math.pow(c, s.coef);
    });
    if (den === 0) return { kc: null, verdict: "تركيز المتفاعلات صفر — Kc غير معرفة" };
    const k = num / den;
    const v = k > 10 ? "Kc كبيرة ⇒ الاتزان يميل بقوة ناحية النواتج ✅" : k < 0.1 ? "Kc صغيرة ⇒ الاتزان يميل ناحية المتفاعلات ⬅️" : "Kc متوسطة ⇒ النواتج والمتفاعلات موجودة بكميات ملحوظة ⚖️";
    return { kc: k, verdict: v };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [values, preset]);

  return (
    <div className="card p-5">
      <h3 className="font-black mb-1 inline-flex items-center gap-1.5"><Icon name="note" size={18} /> حاسبة ثابت الاتزان Kc</h3>
      <p className="text-xs text-[var(--text-dim)] mb-4">غيّر تركيزات الاتزان وشوف قيمة Kc وموضع الاتزان فورًا</p>

      <div className="flex gap-2 mb-4 overflow-x-auto">
        {presets.map((pr, i) => (
          <button key={i} onClick={() => setPreset(i)} className={`chip whitespace-nowrap ${preset === i ? "!border-[var(--accent)] !text-[var(--text)]" : ""}`}>
            {pr.name}
          </button>
        ))}
      </div>

      <div className="space-y-3 mb-4">
        {species.map((s, i) => (
          <div key={s.sym} className="flex items-center gap-3">
            <span className={`chip w-24 justify-center ${s.side === "P" ? "!border-[var(--good)]" : ""}`}>
              {s.sym}{s.coef > 1 ? ` (${s.coef})` : ""}
            </span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={values[i]}
              onChange={(e) => {
                if (!logged.current) { logged.current = true; recordChemEvent("kc"); }
                setConcs((prev) => prev.map((arr, pi) => (pi === preset ? arr.map((v, vi) => (vi === i ? Number(e.target.value) : v)) : arr)));
              }}
              className="flex-1"
            />
            <span className="text-sm font-bold w-16 text-left" dir="ltr">{values[i].toFixed(2)}</span>
          </div>
        ))}
      </div>

      <div className="card p-4 text-center bg-[var(--bg-soft)]">
        {kc === null ? (
          <p className="text-sm text-[var(--bad)]">{verdict}</p>
        ) : (
          <>
            <p className="text-xs text-[var(--text-dim)] mb-1">Kc = حاصل ضرب [النواتج]^معاملاتها ÷ حاصل ضرب [المتفاعلات]^معاملاتها</p>
            <p className="text-3xl font-black grad-text" dir="ltr">{kc >= 1000 || kc < 0.001 ? kc.toExponential(2) : kc.toFixed(3)}</p>
            <p className="text-sm mt-2">{verdict}</p>
          </>
        )}
      </div>

      {kc !== null && (
        <div className="mt-4 rounded-xl p-4 border border-[var(--border)] bg-[var(--bg-soft)] text-sm space-y-2" dir="rtl">
          <p className="font-black">📝 الحل خطوة بخطوة</p>
          <p><b>١) القانون:</b></p>
          <p dir="ltr" className="font-mono text-xs text-left">Kc = {prods.map((s) => `[${s.sym}]${SUP[s.coef] ?? ""}`).join(" × ")} / {reacts.map((s) => `[${s.sym}]${SUP[s.coef] ?? ""}`).join(" × ")}</p>
          <p><b>٢) التعويض بالتراكيز:</b></p>
          <p dir="ltr" className="font-mono text-xs text-left">Kc = {prods.map((s) => `(${val(s).toFixed(2)})${SUP[s.coef] ?? ""}`).join(" × ")} / {reacts.map((s) => `(${val(s).toFixed(2)})${SUP[s.coef] ?? ""}`).join(" × ")}</p>
          <p><b>٣) الحساب:</b></p>
          <p dir="ltr" className="font-mono text-xs text-left">Kc = {numV.toPrecision(3)} / {denV.toPrecision(3)} = {kc >= 1000 || kc < 0.001 ? kc.toExponential(2) : kc.toFixed(3)}</p>
          <p><b>٤) الاستنتاج:</b> {verdict}</p>
        </div>
      )}
      <p className="text-xs text-[var(--text-dim)] mt-3">📘 من الكتاب: Kc &lt; 1 ⇒ التفاعل لا يسير جيدًا نحو النواتج والعكسي فعّال. Kc &gt; 1 ⇒ التفاعل يستمر إلى قرب نهايته. لا يُكتب تركيز المواد الصلبة والماء النقي (كمذيب) في قانون Kc. وقيمة Kc لا تتغير بتغيير التركيزات، وإنما تتغير بدرجة الحرارة فقط. هنا بنغيّر التركيزات كتدريب على تطبيق القانون.</p>
    </div>
  );
}
