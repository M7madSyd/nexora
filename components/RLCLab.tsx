"use client";

import { useState } from "react";
import Icon from "./Icon";

export default function RLCLab() {
  const [v, setV] = useState(220);
  const [r, setR] = useState(40);
  const [l, setL] = useState(0.3); // هنري
  const [c, setC] = useState(30); // ميكروفاراد
  const [f, setF] = useState(50);

  const reset = () => { setV(220); setR(40); setL(0.3); setC(30); setF(50); };

  const xl = 2 * Math.PI * f * l;
  const xc = 1 / (2 * Math.PI * f * (c / 1e6));
  const z = Math.sqrt(r * r + (xl - xc) * (xl - xc));
  const iEff = v / z;
  const phi = Math.atan2(xl - xc, r) * (180 / Math.PI);
  const f0 = 1 / (2 * Math.PI * Math.sqrt(l * (c / 1e6))); // تردد الرنين
  const nearResonance = Math.abs(f - f0) / f0 < 0.05;

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-black mb-1 inline-flex items-center gap-1.5"><Icon name="labs" size={18} /> معمل دائرة RLC والرنين</h3>
        <button onClick={reset} className="chip text-xs shrink-0">إعادة ضبط التجربة</button>
      </div>
      <p className="text-xs text-[var(--text-dim)] mb-4">مقاومة وملف ومكثف على التوالي — حرّك التردد لحد ما توصل للرنين وتشوف التيار أكبر ما يكون</p>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="space-y-3">
          <svg viewBox="0 0 320 165" className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-soft)]">
            {(() => {
              const f0 = 1 / (2 * Math.PI * Math.sqrt(l * c * 1e-6));
              const iOf = (ff: number) => {
                const xl = 2 * Math.PI * ff * l, xc = 1 / (2 * Math.PI * ff * c * 1e-6);
                return v / Math.sqrt(r * r + (xl - xc) * (xl - xc));
              };
              const iMax = iOf(f0);
              let d = "";
              for (let k = 0; k <= 60; k++) {
                const ff = 10 + (k / 60) * 240;
                const x = 20 + (k / 60) * 280;
                const y = 140 - Math.min(115, (iOf(ff) / iMax) * 115);
                d += (k === 0 ? "M" : "L") + x.toFixed(1) + " " + y.toFixed(1) + " ";
              }
              const fx = 20 + Math.min(1, Math.max(0, (f - 10) / 240)) * 280;
              const fy = 140 - Math.min(115, (iOf(f) / iMax) * 115);
              const f0x = 20 + Math.min(1, Math.max(0, (f0 - 10) / 240)) * 280;
              const atRes = Math.abs(f - f0) / f0 < 0.03;
              return (<>
                <path d={d} fill="none" stroke="#a855f7" strokeWidth={2.5} />
                <line x1={f0x} y1={140} x2={f0x} y2={25} stroke="#22c55e" strokeWidth={1.5} strokeDasharray="5 4" />
                <text x={f0x} y={18} fontSize="9" fill="#22c55e" textAnchor="middle" fontWeight="bold">f₀={f0.toFixed(0)}Hz</text>
                <circle cx={fx} cy={fy} r={6} fill="var(--accent)" stroke="#fff" strokeWidth={1.5}>
                  <animate attributeName="r" values="6;8;6" dur="1s" repeatCount="indefinite" />
                </circle>
                <line x1={20} y1={140} x2={305} y2={140} stroke="var(--border)" strokeWidth={1.5} />
                <text x={160} y={158} fontSize="10" fill="var(--text-dim)" textAnchor="middle">
                  {atRes ? "🔔 رنين! التيار أقصى ما يمكن — XL = XC والممانعة = R فقط" : `f = ${f} Hz — التيار ${(iOf(f)).toFixed(2)} A من أصل ${iMax.toFixed(2)} A عند الرنين`}
                </text>
              </>);
            })()}
          </svg>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>الجهد الفعال V</span><span className="text-[var(--accent)]">{v} V</span></label>
            <input type="range" min={10} max={500} step={10} value={v} onChange={(e) => setV(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>المقاومة R</span><span className="text-[var(--accent)]">{r} Ω</span></label>
            <input type="range" min={1} max={500} step={1} value={r} onChange={(e) => setR(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>معامل الحث L</span><span className="text-[var(--accent)]">{l} H</span></label>
            <input type="range" min={0.01} max={2} step={0.01} value={l} onChange={(e) => setL(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>السعة C</span><span className="text-[var(--accent)]">{c} µF</span></label>
            <input type="range" min={1} max={200} step={1} value={c} onChange={(e) => setC(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>التردد f</span><span className="text-[var(--accent)]">{f} Hz</span></label>
            <input type="range" min={10} max={500} step={1} value={f} onChange={(e) => setF(+e.target.value)} />
          </div>
        </div>

        <div className="space-y-3">
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]" dir="ltr">
            <p className="text-xs text-[var(--text-dim)]">Xʟ / Xᴄ</p>
            <p className="text-lg font-black">{xl.toFixed(1)} Ω / {xc.toFixed(1)} Ω</p>
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">الممانعة الكلية Z = √(R² + (Xʟ−Xᴄ)²)</p>
            <p className="text-2xl font-black grad-text" dir="ltr">{z.toFixed(1)} Ω</p>
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">التيار الفعال I</p>
            <p className="text-2xl font-black grad-text" dir="ltr">{iEff.toFixed(3)} A</p>
            {nearResonance && <p className="text-xs font-bold text-green-400 mt-1">🎯 قريب من الرنين! التيار أقصى ما يمكن</p>}
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">فرق الطور φ = tan⁻¹((Xʟ−Xᴄ)/R)</p>
            <p className="text-lg font-black" dir="ltr">{phi.toFixed(1)}°</p>
            <p className="text-xs text-[var(--text-dim)]">{Math.abs(phi) < 5 ? "الدائرة أومية (رنين)" : phi > 0 ? "حثية — التيار يتأخر" : "سعوية — التيار يتقدم"}</p>
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">تردد الرنين f₀ = 1/(2π√LC)</p>
            <p className="text-lg font-black" dir="ltr">{f0.toFixed(1)} Hz</p>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
        <p className="font-bold mb-1">💡 افتكر:</p>
        <ul className="list-disc pr-5 space-y-1 text-[var(--text-dim)]">
          <li>عند الرنين: Xʟ = Xᴄ ⇒ Z = R (أقل ممانعة) والتيار أقصى ما يمكن = V/R وفرق الطور صفر.</li>
          <li>قبل الرنين (f صغير) الدائرة سعوية، بعده (f كبير) حثية — جرب تحرك f حوالين f₀.</li>
          <li>الرنين هو أساس ضبط محطات الراديو: بتغير C لحد ما f₀ يطابق تردد المحطة.</li>
          <li>مثال محلول: L=0.5H وC=20µF ⇒ f₀ = 1/(2π√(0.5×20×10⁻⁶)) ≈ 50.3 هرتز.</li>
        </ul>
      </div>
    </div>
  );
}
