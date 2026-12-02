"use client";

import { useState } from "react";
import Icon from "./Icon";

export default function ACCircuitsLab() {
  const [mode, setMode] = useState<"R" | "L" | "C">("R");
  const [v, setV] = useState(220);
  const [f, setF] = useState(50);
  const [r, setR] = useState(100);
  const [l, setL] = useState(0.5); // هنري
  const [c, setC] = useState(50); // ميكروفاراد

  const reset = () => { setMode("R"); setV(220); setF(50); setR(100); setL(0.5); setC(50); };

  const xl = 2 * Math.PI * f * l; // المفاعلة الحثية
  const xc = 1 / (2 * Math.PI * f * (c / 1e6)); // المفاعلة السعوية
  const z = mode === "R" ? r : mode === "L" ? xl : xc;
  const iEff = v / z;

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-black mb-1 inline-flex items-center gap-1.5"><Icon name="labs" size={18} /> معمل دوائر التيار المتردد المفردة</h3>
        <button onClick={reset} className="chip text-xs shrink-0">إعادة ضبط التجربة</button>
      </div>
      <p className="text-xs text-[var(--text-dim)] mb-4">دائرة مقاومة أومية أو ملف حث أو مكثف على التيار المتردد — الممانعة وفرق الطور لكل واحدة</p>

      <div className="flex gap-2 mb-4 flex-wrap">
        <button onClick={() => setMode("R")} className={`chip text-sm ${mode === "R" ? "bg-[var(--accent)] text-white" : ""}`}>⏛ مقاومة R</button>
        <button onClick={() => setMode("L")} className={`chip text-sm ${mode === "L" ? "bg-[var(--accent)] text-white" : ""}`}>🌀 ملف L</button>
        <button onClick={() => setMode("C")} className={`chip text-sm ${mode === "C" ? "bg-[var(--accent)] text-white" : ""}`}>⚡ مكثف C</button>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="space-y-3">
          <svg viewBox="0 0 320 150" className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-soft)]">
            <line x1={10} y1={75} x2={310} y2={75} stroke="var(--border)" strokeWidth={1} />
            {(() => {
              const ph = mode === "L" ? Math.PI / 2 : mode === "C" ? -Math.PI / 2 : 0;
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
            <text x={20} y={20} fontSize="10" fill="#3b82f6" fontWeight="bold">الجهد V</text>
            <text x={20} y={36} fontSize="10" fill="#22c55e" fontWeight="bold">التيار I</text>
            <text x={160} y={140} fontSize="10" fill="var(--text-dim)" textAnchor="middle">
              {mode === "R" ? "دائرة R: التيار والجهد متفقان في الطور تمامًا" : mode === "L" ? "دائرة L: التيار يتأخر عن الجهد بربع دورة (90°)" : "دائرة C: التيار يتقدم على الجهد بربع دورة (90°)"}
            </text>
          </svg>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>الجهد الفعال V</span><span className="text-[var(--accent)]">{v} V</span></label>
            <input type="range" min={10} max={500} step={10} value={v} onChange={(e) => setV(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>التردد f</span><span className="text-[var(--accent)]">{f} Hz</span></label>
            <input type="range" min={10} max={1000} step={10} value={f} onChange={(e) => setF(+e.target.value)} />
          </div>
          {mode === "R" && (
            <div>
              <label className="flex justify-between text-sm font-bold mb-1"><span>المقاومة R</span><span className="text-[var(--accent)]">{r} Ω</span></label>
              <input type="range" min={10} max={1000} step={10} value={r} onChange={(e) => setR(+e.target.value)} />
            </div>
          )}
          {mode === "L" && (
            <div>
              <label className="flex justify-between text-sm font-bold mb-1"><span>معامل الحث L</span><span className="text-[var(--accent)]">{l} H</span></label>
              <input type="range" min={0.05} max={5} step={0.05} value={l} onChange={(e) => setL(+e.target.value)} />
            </div>
          )}
          {mode === "C" && (
            <div>
              <label className="flex justify-between text-sm font-bold mb-1"><span>السعة C</span><span className="text-[var(--accent)]">{c} µF</span></label>
              <input type="range" min={1} max={500} step={1} value={c} onChange={(e) => setC(+e.target.value)} />
            </div>
          )}
        </div>

        <div className="space-y-3">
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">{mode === "R" ? "المقاومة" : mode === "L" ? "المفاعلة الحثية Xʟ = 2πfL" : "المفاعلة السعوية Xᴄ = 1/2πfC"}</p>
            <p className="text-2xl font-black grad-text" dir="ltr">{z.toFixed(2)} Ω</p>
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">التيار الفعال I = V/Z</p>
            <p className="text-2xl font-black grad-text" dir="ltr">{iEff.toFixed(3)} A</p>
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">فرق الطور φ</p>
            <p className="text-lg font-black">{mode === "R" ? "صفر — التيار والجهد في نفس الطور 🟢" : mode === "L" ? "التيار يتأخر عن الجهد 90° 🔵" : "التيار يتقدم على الجهد 90° 🟠"}</p>
            <p className="text-xs text-[var(--text-dim)] mt-1">القدرة المستهلكة: {mode === "R" ? `${(v * iEff).toFixed(1)} W (حقيقية)` : "صفر — عنصر غير مستهلك للقدرة (wattless)"}</p>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
        <p className="font-bold mb-1">💡 افتكر:</p>
        <ul className="list-disc pr-5 space-y-1 text-[var(--text-dim)]">
          <li>المقاومة لا تتأثر بالتردد — جرب غيّر f وشوف: Xʟ تزيد مع التردد، وXᴄ تقل.</li>
          <li>الملف والمكثف لا يستهلكان قدرة (التيار والجهد 90°) — بس المقاومة هي اللي بتسخن.</li>
          <li>عند f منخفض جدًا Xᴄ تكبر جدًا ⇒ المكثف يفصل التيار المستمر تقريبًا.</li>
          <li>مثال محلول: ملف 0.2H على 220V/50Hz ⇒ Xʟ = 2π×50×0.2 ≈ 62.8Ω، I ≈ 3.5A.</li>
        </ul>
      </div>
    </div>
  );
}
