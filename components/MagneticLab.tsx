"use client";

import { useState } from "react";

export default function MagneticLab() {
  const [i, setI] = useState(20);
  const [d, setD] = useState(5);
  const reset = () => { setI(20); setD(5); };

  const dm = d / 100;
  const b = (2e-7 * i) / dm; // تسلا
  const micro = b * 1e6;
  const earth = 50; // μT مجال الأرض تقريبًا

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-black mb-1">🧭 معمل المجال المغناطيسي حول سلك</h3>
        <button onClick={reset} className="chip text-xs shrink-0">🔄 إعادة ضبط التجربة</button>
      </div>
      <p className="text-xs text-[var(--text-dim)] mb-4">سلك مستقيم يمر فيه تيار — غيّر التيار والمسافة وشوف كثافة الفيض B = 2×10⁻⁷ × I ÷ d</p>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="space-y-4">
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>شدة التيار I</span><span className="text-[var(--accent)]">{i} أمبير</span></label>
            <input type="range" min={1} max={60} step={1} value={i} onChange={(e) => setI(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>المسافة من السلك d</span><span className="text-[var(--accent)]">{d} سم</span></label>
            <input type="range" min={1} max={30} step={0.5} value={d} onChange={(e) => setD(+e.target.value)} />
          </div>

          <svg viewBox="0 0 200 140" className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-soft)]">
            <circle cx="100" cy="70" r={Math.min(58, 12 + d * 1.8)} fill="none" stroke="var(--accent)" strokeDasharray="4 4" strokeWidth="1.5">
              <animate attributeName="stroke-dashoffset" from="0" to="-16" dur={`${(61 - i) / 12}s`} repeatCount="indefinite" />
            </circle>
            <circle cx="100" cy="70" r="26" fill="none" stroke="var(--accent-2)" strokeDasharray="3 3" strokeWidth="1">
              <animate attributeName="stroke-dashoffset" from="0" to="-12" dur={`${(61 - i) / 12}s`} repeatCount="indefinite" />
            </circle>
            <circle cx="100" cy="70" r="7" fill="var(--accent)" />
            <text x="100" y="74" textAnchor="middle" fontSize="9" fill="#0b1220" fontWeight="bold">I</text>
            <line x1="100" y1="70" x2={100 + Math.min(58, 12 + d * 1.8)} y2="70" stroke="var(--text-dim)" strokeWidth="1" />
            <text x={100 + Math.min(58, 12 + d * 1.8) / 2} y="62" textAnchor="middle" fontSize="10" fill="var(--text-dim)">d</text>
            <text x="100" y="132" textAnchor="middle" fontSize="9" fill="var(--text-dim)">خطوط المجال دوائر مغلقة حول السلك (قاعدة اليد اليمنى)</text>
          </svg>
        </div>

        <div className="space-y-3">
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">كثافة الفيض B</p>
            <p className="text-2xl font-black grad-text" dir="ltr">{micro.toFixed(1)} μT</p>
            <p className="text-xs text-[var(--text-dim)]" dir="ltr">= {b.toExponential(2)} T</p>
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">مقارنة بمجال الأرض ({earth} μT)</p>
            <div className="h-3 rounded-full bg-[var(--bg)] mt-2 overflow-hidden">
              <div className="h-full rounded-full bg-gradient-to-l from-[var(--accent)] to-[var(--accent-2)]" style={{ width: `${Math.min(100, (micro / (earth * 4)) * 100)}%` }} />
            </div>
            <p className="text-xs text-[var(--text-dim)] mt-1">{micro >= earth ? `أكبر من مجال الأرض ${(micro / earth).toFixed(1)} مرة — البوصلة هتتأثر بوضوح` : "أصغر من مجال الأرض — تأثيره على البوصلة ضعيف"}</p>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
        <p className="font-bold mb-1">💡 جرب بنفسك:</p>
        <ul className="text-[var(--text-dim)] space-y-1">
          <li>• ضاعف التيار I — B تتضاعف معاه (علاقة طردية).</li>
          <li>• ضاعف المسافة d — B تقل للنص (علاقة عكسية).</li>
          <li>• قاعدة أمبير لليد اليمنى: الإبهام مع التيار، وباقي الأصابع تلتف مع اتجاه المجال.</li>
        </ul>
      </div>
    </div>
  );
}
