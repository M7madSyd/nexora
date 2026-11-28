"use client";

import { useState } from "react";

const MU = 4 * Math.PI * 1e-7; // نفاذية الفراغ المغناطيسية

export default function CoilFieldLab() {
  const [shape, setShape] = useState<"loop" | "solenoid">("loop");
  const [n, setN] = useState(50);
  const [i, setI] = useState(4);
  const [r, setR] = useState(10); // سم لنصف قطر الملف الدائري
  const [len, setLen] = useState(25); // سم لطول الملف الحلزوني

  const reset = () => { setShape("loop"); setN(50); setI(4); setR(10); setLen(25); };

  // ملف دائري: B = μ·N·I / 2r    |    ملف حلزوني: B = μ·N·I / L
  const rM = r / 100;
  const lM = len / 100;
  const b = shape === "loop" ? (MU * n * i) / (2 * rM) : (MU * n * i) / lM;

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-black mb-1">🌀 معمل المجال المغناطيسي للملفات</h3>
        <button onClick={reset} className="chip text-xs shrink-0">🔄 إعادة ضبط التجربة</button>
      </div>
      <p className="text-xs text-[var(--text-dim)] mb-4">احسب كثافة الفيض في مركز ملف دائري أو داخل ملف حلزوني — غيّر عدد اللفات والتيار والأبعاد وشوف النتيجة لحظيًا</p>

      <div className="flex gap-2 mb-4">
        <button onClick={() => setShape("loop")} className={`chip text-sm ${shape === "loop" ? "bg-[var(--accent)] text-white" : ""}`}>⭕ ملف دائري</button>
        <button onClick={() => setShape("solenoid")} className={`chip text-sm ${shape === "solenoid" ? "bg-[var(--accent)] text-white" : ""}`}>🧲 ملف حلزوني</button>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="space-y-3">
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>عدد اللفات N</span><span className="text-[var(--accent)]">{n} لفة</span></label>
            <input type="range" min={1} max={500} step={1} value={n} onChange={(e) => setN(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>شدة التيار I</span><span className="text-[var(--accent)]">{i} A</span></label>
            <input type="range" min={0.5} max={20} step={0.5} value={i} onChange={(e) => setI(+e.target.value)} />
          </div>
          {shape === "loop" ? (
            <div>
              <label className="flex justify-between text-sm font-bold mb-1"><span>نصف قطر الملف r</span><span className="text-[var(--accent)]">{r} سم</span></label>
              <input type="range" min={2} max={50} step={1} value={r} onChange={(e) => setR(+e.target.value)} />
            </div>
          ) : (
            <div>
              <label className="flex justify-between text-sm font-bold mb-1"><span>طول الملف L</span><span className="text-[var(--accent)]">{len} سم</span></label>
              <input type="range" min={5} max={100} step={1} value={len} onChange={(e) => setLen(+e.target.value)} />
            </div>
          )}
        </div>

        <div className="space-y-3">
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">كثافة الفيض المغناطيسي B</p>
            <p className="text-2xl font-black grad-text" dir="ltr">{b.toExponential(3)} T</p>
            <p className="text-xs text-[var(--text-dim)]" dir="ltr">= {(b * 1e4).toFixed(3)} جاوس</p>
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm" dir="ltr">
            <p className="font-bold mb-1">📐 القانون المستخدم:</p>
            {shape === "loop" ? (
              <p>B = μ N I / 2r = (4π×10⁻⁷ × {n} × {i}) / (2 × {rM.toFixed(2)})</p>
            ) : (
              <p>B = μ N I / L = (4π×10⁻⁷ × {n} × {i}) / {lM.toFixed(2)}</p>
            )}
          </div>
        </div>
      </div>

      <div className="mt-4 bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
        <p className="font-bold mb-1">💡 افتكر:</p>
        <ul className="list-disc pr-5 space-y-1 text-[var(--text-dim)]">
          <li>المجال يتناسب طرديًا مع عدد اللفات وشدة التيار، وعكسيًا مع نصف القطر (الدائري) أو الطول (الحلزوني).</li>
          <li>المجال داخل الملف الحلزوني منتظم، واتجاهه بقاعدة اليد اليمنى: الأصابع مع التيار والإبهام يشير للقطب الشمالي.</li>
          <li>⚠️ حوّل السنتيمتر لمتر قبل التعويض — أكبر مصيدة في مسائل الباب ده.</li>
          <li>مثال محلول: ملف حلزوني 100 لفة، طوله 0.5 م، يمر به تيار 2 أمبير ⇒ B = 4π×10⁻⁷ × 100 × 2 / 0.5 ≈ 5.03×10⁻⁴ تسلا.</li>
        </ul>
      </div>
    </div>
  );
}
