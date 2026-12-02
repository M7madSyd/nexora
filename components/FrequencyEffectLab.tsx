"use client";

import { useState } from "react";
import Icon from "./Icon";

export default function FrequencyEffectLab() {
  const [f, setF] = useState(50);
  const [l, setL] = useState(0.5);
  const [c, setC] = useState(20); // µF

  const reset = () => { setF(50); setL(0.5); setC(20); };

  const v = 220; // جهد ثابت
  const r = 40;  // مقاومة المصباح في كل فرع
  const xl = 2 * Math.PI * f * l;
  const xc = 1 / (2 * Math.PI * f * (c / 1e6));
  const iL = v / Math.sqrt(r * r + xl * xl); // تيار فرع الملف
  const iC = v / Math.sqrt(r * r + xc * xc); // تيار فرع المكثف
  const iMax = v / r; // أقصى تيار ممكن (بدون مفاعلة)
  const brightL = Math.min(1, iL / iMax);
  const brightC = Math.min(1, iC / iMax);

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-black mb-1 inline-flex items-center gap-1.5"><Icon name="labs" size={18} /> معمل تأثير التردد على المفاعلات</h3>
        <button onClick={reset} className="chip text-xs shrink-0">إعادة ضبط التجربة</button>
      </div>
      <p className="text-xs text-[var(--text-dim)] mb-4">مصباحان متماثلان: أحدهما على التوالي مع ملف والآخر مع مكثف — حرّك التردد وشوف مين بيتوهج ومين بيخفت</p>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="space-y-3">
          <svg viewBox="0 0 320 165" className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-soft)]">
            {(() => {
              const xl = 2 * Math.PI * f * l;
              const xc = 1 / (2 * Math.PI * f * c * 1e-6);
              const r0 = 100;
              const mx = Math.max(xl, xc, r0, 1);
              const bar = (val: number, x: number, col: string, name: string) => (
                <g key={name}>
                  <rect x={x} y={135 - (val / mx) * 105} width={55} height={(val / mx) * 105} fill={col} rx={4} opacity={0.85} />
                  <text x={x + 27} y={150} fontSize="9" fill="var(--text-dim)" textAnchor="middle">{name}</text>
                  <text x={x + 27} y={128 - (val / mx) * 105} fontSize="9" fill={col} textAnchor="middle" fontWeight="bold">{val.toFixed(0)}Ω</text>
                </g>
              );
              return (<>
                {bar(xl, 30, "#f59e0b", "XL=2πfL")}
                {bar(r0, 132, "#9ca3af", "R")}
                {bar(xc, 234, "#3b82f6", "XC=1/2πfC")}
                <text x={160} y={14} fontSize="10" fill="var(--text-dim)" textAnchor="middle">
                  f = {f} Hz: XL {Math.abs(xl - xc) < mx * 0.05 ? "≈ XC — دي نقطة الرنين!" : xl > xc ? "> XC (الدائرة حثية)" : "< XC (الدائرة سعوية)"}
                </text>
              </>);
            })()}
          </svg>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>التردد f</span><span className="text-[var(--accent)]">{f} Hz</span></label>
            <input type="range" min={10} max={1000} step={10} value={f} onChange={(e) => setF(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>معامل الحث L</span><span className="text-[var(--accent)]">{l.toFixed(2)} H</span></label>
            <input type="range" min={0.05} max={2} step={0.05} value={l} onChange={(e) => setL(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>السعة C</span><span className="text-[var(--accent)]">{c} µF</span></label>
            <input type="range" min={1} max={200} step={1} value={c} onChange={(e) => setC(+e.target.value)} />
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]" dir="ltr">
            <p className="text-xs text-[var(--text-dim)]">Xʟ = 2πfL (طردي مع f)</p>
            <p className="text-lg font-black">{xl.toFixed(1)} Ω</p>
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]" dir="ltr">
            <p className="text-xs text-[var(--text-dim)]">Xᴄ = 1/(2πfC) (عكسي مع f)</p>
            <p className="text-lg font-black">{xc.toFixed(1)} Ω</p>
          </div>
        </div>

        <div className="space-y-3">
          {/* فرع الملف */}
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold">🧲 فرع الملف + المصباح</p>
              <span className="text-2xl" style={{ filter: `brightness(${0.4 + brightL * 1.2})`, opacity: 0.35 + brightL * 0.65 }}>💡</span>
            </div>
            <div className="h-3 rounded-full bg-[var(--border)] mt-2 overflow-hidden" dir="ltr">
              <div className="h-full rounded-full bg-yellow-400 transition-all" style={{ width: `${(brightL * 100).toFixed(0)}%` }} />
            </div>
            <p className="text-xs text-[var(--text-dim)] mt-1" dir="ltr">I = {iL.toFixed(3)} A — توهج {f > 300 ? "خافت جدًا (تردد عالٍ ⇒ Xʟ كبيرة)" : f < 100 ? "قوي (تردد منخفض ⇒ Xʟ صغيرة)" : "متوسط"}</p>
          </div>
          {/* فرع المكثف */}
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold">🔋 فرع المكثف + المصباح</p>
              <span className="text-2xl" style={{ filter: `brightness(${0.4 + brightC * 1.2})`, opacity: 0.35 + brightC * 0.65 }}>💡</span>
            </div>
            <div className="h-3 rounded-full bg-[var(--border)] mt-2 overflow-hidden" dir="ltr">
              <div className="h-full rounded-full bg-cyan-400 transition-all" style={{ width: `${(brightC * 100).toFixed(0)}%` }} />
            </div>
            <p className="text-xs text-[var(--text-dim)] mt-1" dir="ltr">I = {iC.toFixed(3)} A — توهج {f > 300 ? "قوي (تردد عالٍ ⇒ Xᴄ صغيرة)" : f < 100 ? "خافت جدًا (تردد منخفض ⇒ Xᴄ كبيرة)" : "متوسط"}</p>
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-xs">
            <p className="font-bold">شدة الإضاءة مقياس عملي لشدة التيار — سلوك المصباحين متعاكس تمامًا مع التردد.</p>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
        <p className="font-bold mb-1">💡 إزاي تفكر؟</p>
        <p>المفاعلة الحثية تزيد بزيادة التردد (Xʟ ∝ f) فمصباح الملف يخفت كلما زاد f، والمفاعلة السعوية تقل بزيادة التردد (Xᴄ ∝ 1/f) فمصباح المكثف يزداد توهجًا. جرب f = 1000 Hz ثم f = 10 Hz وقارن.</p>
        <p className="mt-1">⚠️ سؤال امتحان: أيّ المصباحين يضيء أكثر عند زيادة التردد؟ — مصباح المكثف، لأن Xᴄ تقل بينما Xʟ تزداد.</p>
      </div>
    </div>
  );
}
