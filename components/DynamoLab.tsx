"use client";

import { useState } from "react";
import Icon from "./Icon";

export default function DynamoLab() {
  const [n, setN] = useState(100);
  const [b, setB] = useState(0.5);
  const [a, setA] = useState(400); // سم²
  const [freq, setFreq] = useState(50); // هرتز
  const [phase, setPhase] = useState(90); // زاوية الطور بالدرجات

  const reset = () => { setN(100); setB(0.5); setA(400); setFreq(50); setPhase(90); };

  const omega = 2 * Math.PI * freq;
  const em = n * b * (a / 10000) * omega; // القيمة العظمى Em = NBAω
  const instant = em * Math.sin((phase * Math.PI) / 180);
  const rms = em / Math.sqrt(2);

  // رسم بياني SVG لموجة جيبية واحدة
  const W = 560, H = 160, midY = H / 2, amp = 60;
  const pts: string[] = [];
  for (let x = 0; x <= W; x += 4) {
    const deg = (x / W) * 360;
    const y = midY - amp * Math.sin((deg * Math.PI) / 180);
    pts.push(`${x},${y.toFixed(1)}`);
  }
  const phaseX = (phase / 360) * W;
  const phaseY = midY - amp * Math.sin((phase * Math.PI) / 180);

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-black mb-1 inline-flex items-center gap-1.5"><Icon name="labs" size={18} /> معمل الدينامو (مولد التيار المتردد)</h3>
        <button onClick={reset} className="chip text-xs shrink-0">إعادة ضبط التجربة</button>
      </div>
      <p className="text-xs text-[var(--text-dim)] mb-4">ملف بيدور في مجال مغناطيسي منتظم ⇒ ق.د.ك جيبية مترددة — حرّك الطور وشوف قيمة اللحظة على المنحنى</p>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="space-y-3">
          <svg viewBox="0 0 320 150" className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-soft)]">
            {/* قطبان */}
            <rect x={15} y={35} width={35} height={80} rx={5} fill="#ef4444" />
            <text x={32} y={79} fontSize="13" fill="#fff" textAnchor="middle" fontWeight="bold">N</text>
            <rect x={270} y={35} width={35} height={80} rx={5} fill="#3b82f6" />
            <text x={287} y={79} fontSize="13" fill="#fff" textAnchor="middle" fontWeight="bold">S</text>
            {/* خطوط المجال */}
            {[0, 1, 2].map((k) => (
              <line key={k} x1={52} y1={50 + k * 25} x2={268} y2={50 + k * 25} stroke="var(--border)" strokeWidth={1} strokeDasharray="4 4" />
            ))}
            {/* الملف الدوّار — سرعة الدوران تتبع التردد */}
            <g>
              <animateTransform attributeName="transform" type="rotate" from="0 160 75" to="360 160 75" dur={`${(110 - freq) / 22}s`} repeatCount="indefinite" />
              <rect x={135} y={50} width={50} height={50} rx={4} fill="none" stroke="#f59e0b" strokeWidth={3.5} />
              <circle cx={135} cy={75} r={4} fill="#f59e0b" />
              <circle cx={185} cy={75} r={4} fill="none" stroke="#f59e0b" strokeWidth={2} />
            </g>
            {/* محور الدوران */}
            <circle cx={160} cy={75} r={3} fill="var(--text)" />
            <text x={160} y={135} fontSize="10" fill="var(--text-dim)" textAnchor="middle">
              ملف يدور بتردد {freq} Hz ⇒ الفيض يتغير جيبيًا ⇒ emf جيبية
            </text>
          </svg>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>عدد اللفات N</span><span className="text-[var(--accent)]">{n}</span></label>
            <input type="range" min={10} max={500} step={10} value={n} onChange={(e) => setN(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>كثافة الفيض B</span><span className="text-[var(--accent)]">{b} T</span></label>
            <input type="range" min={0.1} max={1.5} step={0.05} value={b} onChange={(e) => setB(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>مساحة الملف A</span><span className="text-[var(--accent)]">{a} سم²</span></label>
            <input type="range" min={100} max={2000} step={100} value={a} onChange={(e) => setA(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>التردد f</span><span className="text-[var(--accent)]">{freq} Hz</span></label>
            <input type="range" min={10} max={100} step={5} value={freq} onChange={(e) => setFreq(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>زاوية الطور ωt</span><span className="text-[var(--accent)]">{phase}°</span></label>
            <input type="range" min={0} max={360} step={5} value={phase} onChange={(e) => setPhase(+e.target.value)} />
          </div>
        </div>

        <div className="space-y-3">
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">القيمة العظمى E<sub>m</sub> = NBAω</p>
            <p className="text-2xl font-black grad-text" dir="ltr">{em.toFixed(2)} V</p>
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">القيمة اللحظية e = E<sub>m</sub> sin ωt عند {phase}°</p>
            <p className="text-2xl font-black grad-text" dir="ltr">{instant.toFixed(2)} V</p>
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">القيمة الفعالة E<sub>rms</sub> = E<sub>m</sub>/√2</p>
            <p className="text-lg font-black" dir="ltr">{rms.toFixed(2)} V</p>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ direction: "ltr" }}>
          <line x1="0" y1={midY} x2={W} y2={midY} stroke="var(--border)" strokeWidth="1" />
          <polyline points={pts.join(" ")} fill="none" stroke="var(--accent)" strokeWidth="2.5" />
          <circle cx={phaseX} cy={phaseY} r="6" fill="var(--accent)" />
          <line x1={phaseX} y1={midY} x2={phaseX} y2={phaseY} stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="4 3" />
        </svg>
        <p className="text-xs text-[var(--text-dim)] mt-1">النقطة على المنحنى = القيمة اللحظية عند الطور المختار</p>
      </div>

      <div className="mt-4 bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
        <p className="font-bold mb-1">💡 افتكر:</p>
        <ul className="list-disc pr-5 space-y-1 text-[var(--text-dim)]">
          <li>القيمة العظمى عند 90° و270° (مستوى الملف موازي للمجال)، وصفر عند 0° و180° (الوضع العمودي).</li>
          <li>ω = 2πf — كل ما الدوران أسرع، القيمة العظمى والتردد يزيدوا.</li>
          <li>الأميتر الحراري يقيس القيمة الفعالة: E<sub>rms</sub> = E<sub>m</sub>/√2.</li>
          <li>مثال محلول: دينامو 200 لفة، مساحة 0.02م²، مجال 0.5T، يدور 50 لفة/ث ⇒ E<sub>m</sub> = 200×0.5×0.02×2π×50 ≈ 628 فولت.</li>
        </ul>
      </div>
    </div>
  );
}
