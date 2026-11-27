"use client";

import { useMemo, useState } from "react";

const presets = [
  { name: "هابر: N₂ + 3H₂ ⇌ 2NH₃", reactants: [{ sym: "N₂", coef: 1, conc: 0.1 }, { sym: "H₂", coef: 3, conc: 0.3 }], products: [{ sym: "NH₃", coef: 2, conc: 0.2 }] },
  { name: "تحلل HI: 2HI ⇌ H₂ + I₂", reactants: [{ sym: "HI", coef: 2, conc: 0.4 }], products: [{ sym: "H₂", coef: 1, conc: 0.1 }, { sym: "I₂", coef: 1, conc: 0.1 }] },
  { name: "إسترة: CH₃COOH + C₂H₅OH ⇌ Ester + H₂O", reactants: [{ sym: "حمض", coef: 1, conc: 0.5 }, { sym: "كحول", coef: 1, conc: 0.5 }], products: [{ sym: "إستر", coef: 1, conc: 0.3 }, { sym: "ماء", coef: 1, conc: 0.3 }] },
];

export default function KcLab() {
  const [preset, setPreset] = useState(0);
  const [concs, setConcs] = useState<number[][]>(presets.map((p) => [...p.reactants.map((r) => r.conc), ...p.products.map((pr) => pr.conc)]));

  const p = presets[preset];
  const values = concs[preset];
  const species = [...p.reactants.map((r) => ({ ...r, side: "R" as const })), ...p.products.map((r) => ({ ...r, side: "P" as const }))];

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
      <h3 className="font-black mb-1">⚖️ حاسبة ثابت الاتزان Kc</h3>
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
              onChange={(e) =>
                setConcs((prev) => prev.map((arr, pi) => (pi === preset ? arr.map((v, vi) => (vi === i ? Number(e.target.value) : v)) : arr)))
              }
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
      <p className="text-xs text-[var(--text-dim)] mt-3">💡 فتكر: Kc لا تتغير بتغيير التركيزات في تجربة حقيقية عند نفس الحرارة — هنا بنحسبها كتدريب على القانون. تتغير فعليًا بدرجة الحرارة بس.</p>
    </div>
  );
}
