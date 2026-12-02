"use client";

import { useState } from "react";
import Icon from "./Icon";

export default function RLLab() {
  const [v, setV] = useState(220);
  const [r, setR] = useState(60);
  const [l, setL] = useState(0.5);
  const [f, setF] = useState(50);

  const reset = () => { setV(220); setR(60); setL(0.5); setF(50); };

  const xl = 2 * Math.PI * f * l;
  const z = Math.sqrt(r * r + xl * xl);
  const iEff = v / z;
  const phi = Math.atan2(xl, r) * (180 / Math.PI);
  const vr = iEff * r;
  const vl = iEff * xl;
  const cosPhi = r / z; // معامل القدرة

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-black mb-1 inline-flex items-center gap-1.5"><Icon name="labs" size={18} /> معمل دائرة RL (مقاومة + ملف حث)</h3>
        <button onClick={reset} className="chip text-xs shrink-0">إعادة ضبط التجربة</button>
      </div>
      <p className="text-xs text-[var(--text-dim)] mb-4">مقاومة أومية وملف حث على التوالي مع مصدر متردد — شوف التيار بيتأخر عن الجهد بزاوية φ</p>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="space-y-3">
          <svg viewBox="0 0 320 150" className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-soft)]">
            <line x1={10} y1={75} x2={310} y2={75} stroke="var(--border)" strokeWidth={1} />
            {(() => {
              const xl = 2 * Math.PI * f * l;
              const ph = Math.atan(xl / r);
              let dv = "", di = "";
              for (let x = 10; x <= 310; x += 5) {
                const t = ((x - 10) / 300) * Math.PI * 4;
                dv += (x === 10 ? "M" : "L") + x + " " + (75 - 45 * Math.sin(t)).toFixed(1) + " ";
                di += (x === 10 ? "M" : "L") + x + " " + (75 - 30 * Math.sin(t - ph)).toFixed(1) + " ";
              }
              return (<>
                <path d={dv} fill="none" stroke="#3b82f6" strokeWidth={2.5} />
                <path d={di} fill="none" stroke="#22c55e" strokeWidth={2.5} strokeDasharray="7 5">
                  <animate attributeName="stroke-dashoffset" from="0" to="-12" dur={`${(110 - f) / 40}s`} repeatCount="indefinite" />
                </path>
              </>);
            })()}
            <text x={20} y={20} fontSize="10" fill="#3b82f6" fontWeight="bold">V</text>
            <text x={20} y={36} fontSize="10" fill="#22c55e" fontWeight="bold">I (متأخر)</text>
            <text x={160} y={140} fontSize="10" fill="var(--text-dim)" textAnchor="middle">
              زاوية الطور φ = {(Math.atan((2 * Math.PI * f * l) / r) * 180 / Math.PI).toFixed(1)}° تأخير — XL = {(2 * Math.PI * f * l).toFixed(1)} Ω
            </text>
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
            <label className="flex justify-between text-sm font-bold mb-1"><span>معامل الحث L</span><span className="text-[var(--accent)]">{l.toFixed(2)} H</span></label>
            <input type="range" min={0.01} max={2} step={0.01} value={l} onChange={(e) => setL(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>التردد f</span><span className="text-[var(--accent)]">{f} Hz</span></label>
            <input type="range" min={10} max={500} step={5} value={f} onChange={(e) => setF(+e.target.value)} />
          </div>
        </div>

        <div className="space-y-3">
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]" dir="ltr">
            <p className="text-xs text-[var(--text-dim)]">المفاعلة الحثية Xʟ = 2πfL</p>
            <p className="text-lg font-black">{xl.toFixed(1)} Ω</p>
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">الممانعة Z = √(R² + Xʟ²)</p>
            <p className="text-2xl font-black grad-text" dir="ltr">{z.toFixed(1)} Ω</p>
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">التيار الفعال I = V/Z</p>
            <p className="text-2xl font-black grad-text" dir="ltr">{iEff.toFixed(3)} A</p>
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]" dir="ltr">
            <p className="text-xs text-[var(--text-dim)]">Vʀ / Vʟ</p>
            <p className="text-lg font-black">{vr.toFixed(1)} V / {vl.toFixed(1)} V</p>
            <p className="text-xs text-[var(--text-dim)]">V ≠ Vʀ + Vʟ عدديًا — بل √(Vʀ² + Vʟ²) = {Math.sqrt(vr * vr + vl * vl).toFixed(1)} V</p>
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">زاوية الطور φ = tan⁻¹(Xʟ/R) — التيار يتأخر عن الجهد</p>
            <p className="text-lg font-black" dir="ltr">{phi.toFixed(1)}°</p>
            <p className="text-xs text-[var(--text-dim)]">معامل القدرة cos φ = R/Z = {cosPhi.toFixed(3)}</p>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
        <p className="font-bold mb-1">💡 إزاي تفكر؟</p>
        <p>الملف يولّد ق.د.ك. حثية ذاتية تعارض تغير التيار (قانون لنز) ⇒ المفاعلة الحثية Xʟ تزيد بزيادة التردد أو معامل الحث. جرب رفع f ولاحظ التيار يقل والزاوية تقرب من 90°.</p>
        <p className="mt-1">⚠️ في دائرة RL التيار يتأخر عن الجهد — عكس دائرة RC اللي بيتقدم فيها.</p>
      </div>
    </div>
  );
}
