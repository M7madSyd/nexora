"use client";

import { useState } from "react";
import Icon from "./Icon";

export default function OhmmeterLab() {
  const [e, setE] = useState(3); // V بطارية الأوميتر
  const [ig, setIg] = useState(10); // mA أقصى تيار جلفانومتر
  const [rInt, setRInt] = useState(300); // Ω المقاومة الداخلية الكلية للأوميتر (Rg + مقاومة ضبط)
  const [rx, setRx] = useState(150); // Ω المقاومة المجهولة

  const reset = () => { setE(3); setIg(10); setRInt(300); setRx(150); };

  const igA = ig / 1000;
  // الأوميتر: I = E / (Rداخلية + Rx) — التدريج عكسي وغير منتظم
  const current = e / (rInt + rx);
  const deflection = Math.min(current / igA, 1.2) * 100; // نسبة الانحراف %

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-black mb-1 inline-flex items-center gap-1.5"><Icon name="labs" size={18} /> ️ معمل الأوميتر</h3>
        <button onClick={reset} className="chip text-xs shrink-0">إعادة ضبط التجربة</button>
      </div>
      <p className="text-xs text-[var(--text-dim)] mb-4">جهاز قياس المقاومة مباشرة: بطارية + جلفانومتر + مقاومة ضبط — شوف إزاي انحراف المؤشر بيترجم لمقاومة مجهولة</p>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="space-y-3">
          <svg viewBox="0 0 320 145" className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-soft)]">
            {/* ميناء الأوميتر — تدريج عكسي: الصفر يمين */}
            <path d="M 60 115 A 100 100 0 0 1 260 115" fill="none" stroke="var(--text)" strokeWidth={2.5} />
            <text x={52} y={132} fontSize="10" fill="var(--text-dim)">∞</text>
            <text x={252} y={132} fontSize="10" fill="var(--text-dim)">0Ω</text>
            <text x={152} y={40} fontSize="9" fill="var(--text-dim)">Rx</text>
            {/* المؤشر بزاوية تتبع نسبة الانحراف */}
            <g transform={`rotate(${-45 + (Math.min(deflection, 100) / 100) * 90} 160 115)`}>
              <line x1={160} y1={115} x2={160} y2={30} stroke="#ef4444" strokeWidth={3} />
            </g>
            <circle cx={160} cy={115} r={5} fill="var(--text)" />
            <text x={160} y={75} fontSize="10" fill="var(--text-dim)" textAnchor="middle">
              انحراف {deflection.toFixed(0)}% ⇒ Rx = {rx} Ω
            </text>
            <text x={160} y={90} fontSize="8.5" fill="var(--text-dim)" textAnchor="middle">
              {rx === 0 ? "طرفان ملامسان ⇒ أقصى انحراف (الصفر يمينًا!)" : rx > rInt * 3 ? "مقاومة كبيرة ⇒ انحراف صغير جهة ∞" : "لاحظ التدريج العكسي غير المنتظم"}
            </text>
          </svg>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>بطارية الأوميتر E</span><span className="text-[var(--accent)]">{e} V</span></label>
            <input type="range" min={1.5} max={9} step={0.5} value={e} onChange={(e) => setE(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>أقصى تيار للجلفانومتر Iɢ</span><span className="text-[var(--accent)]">{ig} mA</span></label>
            <input type="range" min={1} max={50} step={1} value={ig} onChange={(e) => setIg(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>المقاومة الداخلية للأوميتر</span><span className="text-[var(--accent)]">{rInt} Ω</span></label>
            <input type="range" min={50} max={1000} step={10} value={rInt} onChange={(e) => setRInt(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>المقاومة المجهولة Rₓ</span><span className="text-[var(--accent)]">{rx} Ω</span></label>
            <input type="range" min={0} max={2000} step={10} value={rx} onChange={(e) => setRx(+e.target.value)} />
          </div>
        </div>

        <div className="space-y-3">
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">التيار المار في الدائرة I</p>
            <p className="text-2xl font-black grad-text" dir="ltr">{(current * 1000).toFixed(2)} mA</p>
            <p className="text-xs text-[var(--text-dim)]">انحراف المؤشر: {deflection.toFixed(0)}% {deflection > 100 ? "⚠️ تجاوز أقصى تدريج — قلل Rₓ أو ظبط الأوميتر" : "من التدريج"}</p>
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm" dir="ltr">
            <p className="font-bold mb-1">📐 I = E / (R<sub>int</sub> + Rₓ)</p>
            <p>= {e} / ({rInt} + {rx})</p>
            <p className="text-xs mt-1 text-[var(--text-dim)]">⇒ Rₓ = E/I − R<sub>int</sub> = {(e / current - rInt).toFixed(0)} Ω ✓</p>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
        <p className="font-bold mb-1">💡 افتكر:</p>
        <ul className="list-disc pr-5 space-y-1 text-[var(--text-dim)]">
          <li>تدريج الأوميتر عكسي: مقاومة صفر ⇒ أقصى انحراف (يمين)، ومقاومة ∞ ⇒ انحراف صفر (شمال). عكس الأميتر والفولتميتر!</li>
          <li>التدريج غير منتظم: التقسيمات بتتباعد في ناحية المقاومات الكبيرة — جرب غيّر Rₓ وشوف الانحراف.</li>
          <li>قبل القياس بنقفل الطرفين على بعض (Rₓ=0) ونظبط المؤشر على أقصى انحراف بمقاومة الضبط.</li>
          <li>مثال محلول: أوميتر بطاريته 3V ومقاومته الداخلية 300Ω، لما وصل مقاومة مجهولة مرّ تيار 6mA ⇒ Rₓ = 3/0.006 − 300 = 200Ω.</li>
        </ul>
      </div>
    </div>
  );
}
