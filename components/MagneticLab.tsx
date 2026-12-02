"use client";

import { useState } from "react";
import Icon from "./Icon";

const CX = 110;
const CY = 80;
const RADII = [18, 30, 42, 54];
const ARROW_ANGLES = [20, 140, 260];

export default function MagneticLab() {
  const [i, setI] = useState(20);
  const [d, setD] = useState(5);
  const [out, setOut] = useState(true); // ⊙ التيار خارج من الصفحة
  const reset = () => { setI(20); setD(5); setOut(true); };

  const dm = d / 100;
  const b = (2e-7 * i) / dm; // تسلا
  const micro = b * 1e6;
  const earth = 50; // μT مجال الأرض تقريبًا

  // شدة الخطوط تتبع شدة التيار
  const strength = 0.45 + 0.55 * (i / 60);
  const dur = `${(61 - i) / 8 + 1}s`; // كل ما التيار يزيد الدوران يبقى أسرع
  const spinTo = out ? 360 : -360; // الاتجاه يتبع اتجاه التيار (قاعدة اليد اليمنى)
  const rD = Math.min(56, 16 + d * 1.4); // نصف قطر نقطة القياس

  return (
    <div className="card p-4 md:p-5">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-black mb-1 inline-flex items-center gap-1.5"><Icon name="labs" size={18} /> معمل المجال المغناطيسي حول سلك</h3>
        <button onClick={reset} className="chip text-xs shrink-0">إعادة ضبط التجربة</button>
      </div>
      <p className="text-xs text-[var(--text-dim)] mb-2 md:mb-4">سلك مستقيم يمر فيه تيار — غيّر التيار والمسافة وشوف كثافة الفيض B = 2×10⁻⁷ × I ÷ d</p>

      <div className="grid md:grid-cols-2 gap-3 md:gap-5">
        <div className="space-y-2 md:space-y-4">
          <div>
            <label className="flex justify-between text-xs md:text-sm font-bold mb-0.5 md:mb-1"><span>شدة التيار I</span><span className="text-[var(--accent)]">{i} أمبير</span></label>
            <input type="range" min={1} max={60} step={1} value={i} onChange={(e) => setI(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-xs md:text-sm font-bold mb-0.5 md:mb-1"><span>المسافة من السلك d</span><span className="text-[var(--accent)]">{d} سم</span></label>
            <input type="range" min={1} max={30} step={0.5} value={d} onChange={(e) => setD(+e.target.value)} />
          </div>
          <div className="flex gap-2">
            <button onClick={() => setOut(true)} className={`chip text-xs ${out ? "border-[var(--accent)] text-[var(--accent)]" : ""}`}>⊙ التيار خارج</button>
            <button onClick={() => setOut(false)} className={`chip text-xs ${!out ? "border-[var(--accent)] text-[var(--accent)]" : ""}`}>⊗ التيار داخل</button>
          </div>

          <svg viewBox="0 0 220 170" className="w-full max-h-[32vh] md:max-h-none rounded-xl border border-[var(--border)] bg-[var(--bg-soft)]">
            {/* خطوط الفيض: دوائر متحدة المركز، أوضح وأقوى جنب السلك */}
            {RADII.map((r, idx) => (
              <circle
                key={r}
                cx={CX}
                cy={CY}
                r={r}
                fill="none"
                stroke="var(--accent)"
                strokeWidth={3 - idx * 0.55}
                opacity={strength * (1 - idx * 0.16)}
              />
            ))}

            {/* أسهم اتجاه المجال تدور حول السلك */}
            <g>
              <animateTransform attributeName="transform" type="rotate" from={`0 ${CX} ${CY}`} to={`${spinTo} ${CX} ${CY}`} dur={dur} repeatCount="indefinite" />
              {RADII.map((r, ri) =>
                ARROW_ANGLES.map((a) => {
                  const rad = (a * Math.PI) / 180;
                  const x = CX + r * Math.cos(rad);
                  const y = CY + r * Math.sin(rad);
                  const rot = out ? a + 90 : a - 90; // عكس عقارب الساعة للخارج، معها للداخل
                  return (
                    <path
                      key={`${ri}-${a}`}
                      d="M0,-3.2 L7,0 L0,3.2 Z"
                      fill="var(--accent)"
                      opacity={strength * (1 - ri * 0.16)}
                      transform={`translate(${x} ${y}) rotate(${rot})`}
                    />
                  );
                })
              )}
            </g>

            {/* نقطة القياس عند المسافة d */}
            <line x1={CX} y1={CY} x2={CX + rD} y2={CY} stroke="var(--text-dim)" strokeWidth="1" strokeDasharray="2 3" />
            <circle cx={CX + rD} cy={CY} r="3.5" fill="var(--accent-2)" />
            <text x={CX + rD / 2} y={CY - 7} textAnchor="middle" fontSize="11" fill="var(--text-dim)" fontWeight="bold">d</text>

            {/* السلك (مقطع عرضي) */}
            <circle cx={CX} cy={CY} r="10" fill="var(--accent)" stroke="var(--bg)" strokeWidth="2" />
            {out ? (
              <circle cx={CX} cy={CY} r="3.2" fill="#0b1220" />
            ) : (
              <g stroke="#0b1220" strokeWidth="2" strokeLinecap="round">
                <line x1={CX - 3.4} y1={CY - 3.4} x2={CX + 3.4} y2={CY + 3.4} />
                <line x1={CX - 3.4} y1={CY + 3.4} x2={CX + 3.4} y2={CY - 3.4} />
              </g>
            )}
            <text x={CX} y={CY + 24} textAnchor="middle" fontSize="10" fill="var(--text-dim)" fontWeight="bold">I</text>

            <text x={CX} y="162" textAnchor="middle" fontSize="9" fill="var(--text-dim)">
              {out ? "التيار خارج ⊙ — المجال عكس عقارب الساعة (قاعدة اليد اليمنى)" : "التيار داخل ⊗ — المجال مع عقارب الساعة (قاعدة اليد اليمنى)"}
            </text>
          </svg>
        </div>

        <div className="space-y-2 md:space-y-3">
          <div className="bg-[var(--bg-soft)] rounded-xl p-2.5 md:p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">كثافة الفيض B عند المسافة d</p>
            <p className="text-xl md:text-2xl font-black grad-text" dir="ltr">{micro.toFixed(1)} μT</p>
            <p className="text-[10px] md:text-xs text-[var(--text-dim)]" dir="ltr">= {b.toExponential(2)} T</p>
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-2.5 md:p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">مقارنة بمجال الأرض ({earth} μT)</p>
            <div className="h-2.5 md:h-3 rounded-full bg-[var(--bg)] mt-1.5 md:mt-2 overflow-hidden">
              <div className="h-full rounded-full bg-[var(--accent-solid)]" style={{ width: `${Math.min(100, (micro / (earth * 4)) * 100)}%` }} />
            </div>
            <p className="text-xs text-[var(--text-dim)] mt-1">{micro >= earth ? `أكبر ${(micro / earth).toFixed(1)} مرة — البوصلة هتتأثر بوضوح` : "أصغر من مجال الأرض — تأثيره على البوصلة ضعيف"}</p>
          </div>
        </div>
      </div>

      <div className="mt-2 md:mt-4 bg-[var(--bg-soft)] rounded-xl p-2.5 md:p-3 border border-[var(--border)] text-xs md:text-sm">
        <p className="font-bold mb-1">💡 جرب بنفسك:</p>
        <ul className="text-[var(--text-dim)] space-y-0.5 md:space-y-1">
          <li>• ضاعف التيار I — B تتضاعف معاه وخطوط المجال توضح وتلف أسرع.</li>
          <li>• ضاعف المسافة d — B تقل للنص (علاقة عكسية).</li>
          <li>• بدّل اتجاه التيار (⊙/⊗) — اتجاه لفّ خطوط المجال يعكس (قاعدة اليد اليمنى).</li>
        </ul>
      </div>
    </div>
  );
}
