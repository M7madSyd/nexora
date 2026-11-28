"use client";

import { useState } from "react";

export default function GalvanometerLab() {
  const [mode, setMode] = useState<"ammeter" | "voltmeter">("ammeter");
  const [ig, setIg] = useState(5); // mA أقصى تيار للجلفانومتر
  const [rg, setRg] = useState(20); // Ω مقاومة ملف الجلفانومتر
  const [target, setTarget] = useState(1); // A للأميتر
  const [targetV, setTargetV] = useState(10); // V للفولتميتر

  const reset = () => { setMode("ammeter"); setIg(5); setRg(20); setTarget(1); setTargetV(10); };

  const igA = ig / 1000;
  // تحويل لأميتر: مجزئ تيار على التوازي — Rs = Ig·Rg / (I − Ig)
  const rs = target > igA ? (igA * rg) / (target - igA) : Infinity;
  // تحويل لفولتميتر: مقاومة مضاعفة على التوالي — Rm = V/Ig − Rg
  const rm = targetV / igA - rg;

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-black mb-1">⚙️ معمل الجلفانومتر وتحويلاته</h3>
        <button onClick={reset} className="chip text-xs shrink-0">🔄 إعادة ضبط التجربة</button>
      </div>
      <p className="text-xs text-[var(--text-dim)] mb-4">حوّل الجلفانومتر لأميتر (مجزئ تيار توازي) أو فولتميتر (مقاومة مضاعفة توالي) واحسب قيمة المقاومة المطلوبة</p>

      <div className="flex gap-2 mb-4 flex-wrap">
        <button onClick={() => setMode("ammeter")} className={`chip text-sm ${mode === "ammeter" ? "bg-[var(--accent)] text-white" : ""}`}>🅰️ تحويل لأميتر</button>
        <button onClick={() => setMode("voltmeter")} className={`chip text-sm ${mode === "voltmeter" ? "bg-[var(--accent)] text-white" : ""}`}>🅱️ تحويل لفولتميتر</button>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="space-y-3">
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>أقصى تيار للجلفانومتر Iɢ</span><span className="text-[var(--accent)]">{ig} mA</span></label>
            <input type="range" min={1} max={50} step={1} value={ig} onChange={(e) => setIg(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>مقاومة الجلفانومتر Rɢ</span><span className="text-[var(--accent)]">{rg} Ω</span></label>
            <input type="range" min={1} max={200} step={1} value={rg} onChange={(e) => setRg(+e.target.value)} />
          </div>
          {mode === "ammeter" ? (
            <div>
              <label className="flex justify-between text-sm font-bold mb-1"><span>المدى المطلوب للأميتر I</span><span className="text-[var(--accent)]">{target} A</span></label>
              <input type="range" min={0.1} max={10} step={0.1} value={target} onChange={(e) => setTarget(+e.target.value)} />
            </div>
          ) : (
            <div>
              <label className="flex justify-between text-sm font-bold mb-1"><span>المدى المطلوب للفولتميتر V</span><span className="text-[var(--accent)]">{targetV} V</span></label>
              <input type="range" min={1} max={100} step={1} value={targetV} onChange={(e) => setTargetV(+e.target.value)} />
            </div>
          )}
        </div>

        <div className="space-y-3">
          {mode === "ammeter" ? (
            <>
              <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
                <p className="text-xs text-[var(--text-dim)]">مقاومة مجزئ التيار Rs (توازي)</p>
                <p className="text-2xl font-black grad-text" dir="ltr">{target <= igA ? "—" : rs < 0.01 ? rs.toExponential(3) : rs.toFixed(4)} Ω</p>
                {target <= igA && <p className="text-xs text-red-400 font-bold">⚠️ المدى المطلوب أصغر من Iɢ — مفيش تحويل مطلوب!</p>}
                <p className="text-xs text-[var(--text-dim)] mt-1">المجزئ بياخد الجزء الأكبر من التيار: I−Iɢ = {target > igA ? (target - igA).toFixed(3) : "—"} A</p>
              </div>
              <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm" dir="ltr">
                <p className="font-bold mb-1">📐 Rs = Iɢ × Rɢ / (I − Iɢ)</p>
                <p>= {igA.toFixed(3)} × {rg} / ({target} − {igA.toFixed(3)})</p>
              </div>
            </>
          ) : (
            <>
              <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
                <p className="text-xs text-[var(--text-dim)]">المقاومة المضاعفة Rm (توالي)</p>
                <p className="text-2xl font-black grad-text" dir="ltr">{rm > 0 ? rm.toFixed(1) : "—"} Ω</p>
                {rm <= 0 && <p className="text-xs text-red-400 font-bold">⚠️ المدى أصغر من جهد الجلفانومتر نفسه!</p>}
                <p className="text-xs text-[var(--text-dim)] mt-1">جهد الجلفانومتر: Vɢ = Iɢ × Rɢ = {(igA * rg).toFixed(2)} V فقط</p>
              </div>
              <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm" dir="ltr">
                <p className="font-bold mb-1">📐 Rm = V / Iɢ − Rɢ</p>
                <p>= {targetV} / {igA.toFixed(3)} − {rg}</p>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="mt-4 bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
        <p className="font-bold mb-1">💡 افتكر:</p>
        <ul className="list-disc pr-5 space-y-1 text-[var(--text-dim)]">
          <li>الأميتر: مقاومة صغيرة جدًا على التوازي (مجزئ تيار) عشان مايأثرش على الدائرة — كل ما المدى يكبر، المجزئ يصغّر.</li>
          <li>الفولتميتر: مقاومة كبيرة على التوالي (مضاعفة) عشان تسحب تيار ضئيل — كل ما المدى يكبر، المضاعفة تكبر.</li>
          <li>⚠️ وحّد الوحدات الأول: حوّل المللي أمبير لأمبير قبل التعويض.</li>
          <li>مثال محلول: جلفانومتر Iɢ=10mA وRɢ=5Ω لتحويله لأميتر مداه 3A ⇒ Rs = 0.01×5/2.99 ≈ 0.0167Ω.</li>
        </ul>
      </div>
    </div>
  );
}
