"use client";

import { useState } from "react";
import Icon from "./Icon";

const MATERIALS = [
  { name: "نحاس", rho: 1.72e-8 },
  { name: "ألومنيوم", rho: 2.82e-8 },
  { name: "حديد", rho: 9.7e-8 },
  { name: "نيكروم", rho: 1.1e-6 },
  { name: "فضة", rho: 1.59e-8 },
];

export default function ResistivityLab() {
  const [mat, setMat] = useState(0);
  const [len, setLen] = useState(2); // متر
  const [dia, setDia] = useState(1); // ملم قطر
  const [fold, setFold] = useState(1); // إعادة التشكيل: عدد مرات مضاعفة الطول

  const rho = MATERIALS[mat].rho;
  const area = Math.PI * Math.pow((dia / 1000) / 2, 2); // م²
  const lEff = len * fold;
  // إعادة التشكيل: الحجم ثابت ⇒ L×A ثابت ⇒ L جديد = L×fold و A جديدة = A÷fold ⇒ R تتضاعف fold²
  const aEff = area / fold;
  const r = (rho * lEff) / aEff;

  const reset = () => { setMat(0); setLen(2); setDia(1); setFold(1); };

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-black mb-1 inline-flex items-center gap-1.5"><Icon name="labs" size={18} /> معمل المقاومة النوعية وإعادة تشكيل السلك</h3>
        <button onClick={reset} className="chip text-xs shrink-0">إعادة ضبط التجربة</button>
      </div>
      <p className="text-xs text-[var(--text-dim)] mb-4">R = ρ×L÷A — غيّر المادة والطول والقطر، وجرب إعادة تشكيل السلك (سحبه لمثلي طوله)</p>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="space-y-4">
          <div>
            <p className="text-sm font-bold mb-2">مادة السلك:</p>
            <div className="flex flex-wrap gap-2">
              {MATERIALS.map((m, i) => (
                <button key={m.name} onClick={() => setMat(i)} className={`chip text-xs ${mat === i ? "!border-[var(--accent)] !text-[var(--text)]" : ""}`}>
                  {m.name}
                </button>
              ))}
            </div>
            <p className="text-xs text-[var(--text-dim)] mt-1" dir="ltr">ρ = {rho.toExponential(2)} Ω·m — التوصيلية σ = {(1 / rho).toExponential(2)} Ω⁻¹·m⁻¹</p>
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>طول السلك L</span><span className="text-[var(--accent)]">{len} متر</span></label>
            <input type="range" min={0.5} max={10} step={0.5} value={len} onChange={(e) => setLen(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>قطر السلك</span><span className="text-[var(--accent)]">{dia} مم</span></label>
            <input type="range" min={0.2} max={3} step={0.1} value={dia} onChange={(e) => setDia(+e.target.value)} />
          </div>
          <div>
            <p className="text-sm font-bold mb-2">إعادة تشكيل السلك (بثبات الحجم):</p>
            <div className="flex flex-wrap gap-2">
              {[1, 2, 3].map((f) => (
                <button key={f} onClick={() => setFold(f)} className={`chip text-xs ${fold === f ? "!border-[var(--accent)] !text-[var(--text)]" : ""}`}>
                  {f === 1 ? "السلك الأصلي" : `سحب لمثلي الطول ×${f}`}
                </button>
              ))}
            </div>
            <p className="text-xs text-[var(--text-dim)] mt-1">الحجم ثابت: الطول ×{fold} ⇒ المساحة ÷{fold} ⇒ المقاومة ×{fold * fold}</p>
          </div>
        </div>

        <div className="space-y-3">
          <svg viewBox="0 0 200 90" className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-soft)]">
            <rect x="15" y={45 - Math.max(4, dia * 6) * (fold === 1 ? 1 : 1 / Math.sqrt(fold)) / 2} width={Math.min(170, 40 + lEff * 12)} height={Math.max(4, dia * 6) / Math.sqrt(fold)} rx="3" fill="var(--accent)" opacity="0.8" />
            <text x="100" y="84" textAnchor="middle" fontSize="9" fill="var(--text-dim)">L = {lEff} م — القطر الفعلي = {(dia / Math.sqrt(fold)).toFixed(2)} مم</text>
          </svg>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">مقاومة السلك R = ρL÷A</p>
            <p className="text-2xl font-black grad-text">{r < 1 ? r.toFixed(4) : r.toFixed(2)} Ω</p>
            <p className="text-xs text-[var(--text-dim)]" dir="ltr">A = {area.toExponential(2)} m² {fold > 1 ? `→ ${aEff.toExponential(2)} m²` : ""}</p>
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
            <p className="font-bold mb-1">💡 افتكر:</p>
            <ul className="text-[var(--text-dim)] space-y-1 text-xs">
              <li>• R تتناسب طرديًا مع الطول وعكسيًا مع مساحة المقطع (يعني عكسيًا مع مربع القطر).</li>
              <li>• ρ خاصية للمادة عند درجة حرارة ثابتة — لا تتغير بتغير أبعاد السلك.</li>
              <li>• إعادة التشكيل: سحب السلك لمثلي طوله يجعل مقاومته 4 أمثال (L×2 وA÷2).</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
