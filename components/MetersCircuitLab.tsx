"use client";

import { useState } from "react";
import Icon from "./Icon";
import { MetersCircuit } from "./Circuit";

export default function MetersCircuitLab() {
  const [e, setE] = useState(12);
  const [rint, setRint] = useState(1);
  const [r1, setR1] = useState(4); // على التوالي
  const [r2, setR2] = useState(6); // فرع توازي
  const [r3, setR3] = useState(12); // فرع توازي
  const [swOpen, setSwOpen] = useState(false);

  const rParallel = swOpen ? Infinity : (r2 * r3) / (r2 + r3);
  const rTotal = r1 + (swOpen ? 0 : rParallel) + rint;
  const iMain = swOpen ? 0 : e / rTotal;
  const vParallel = iMain * (swOpen ? 0 : rParallel);
  const i2 = swOpen ? 0 : vParallel / r2;
  const i3 = swOpen ? 0 : vParallel / r3;
  const v1 = iMain * r1;
  const vBattery = e - iMain * rint;

  const reset = () => { setE(12); setRint(1); setR1(4); setR2(6); setR3(12); setSwOpen(false); };

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-black mb-1 inline-flex items-center gap-1.5"><Icon name="labs" size={18} /> معمل الدوائر المركبة وقراءة الأجهزة</h3>
        <button onClick={reset} className="chip text-xs shrink-0">إعادة ضبط التجربة</button>
      </div>
      <p className="text-xs text-[var(--text-dim)] mb-4">دائرة مركبة: R₁ على التوالي مع فرعين متوازيين R₂ وR₃ وبطارية لها مقاومة داخلية — افتح واقفل المفتاح وشوف قراءات الأميتر والفولتميتر</p>

      <div className="flex flex-wrap gap-2 mb-4">
        <button onClick={() => setSwOpen(!swOpen)} className={`chip ${swOpen ? "!border-red-400 !text-red-300" : "!border-green-400 !text-green-300"}`}>
          المفتاح: {swOpen ? "مفتوح ⭘" : "مغلق ●"}
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="space-y-3">
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>القوة الدافعة E</span><span className="text-[var(--accent)]">{e} فولت</span></label>
            <input type="range" min={1} max={24} step={1} value={e} onChange={(e) => setE(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>المقاومة الداخلية r</span><span className="text-[var(--accent)]">{rint} Ω</span></label>
            <input type="range" min={0} max={5} step={0.5} value={rint} onChange={(e) => setRint(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>R₁ (توالي)</span><span className="text-[var(--accent)]">{r1} Ω</span></label>
            <input type="range" min={1} max={20} step={1} value={r1} onChange={(e) => setR1(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>R₂ (فرع)</span><span className="text-[var(--accent)]">{r2} Ω</span></label>
            <input type="range" min={1} max={30} step={1} value={r2} onChange={(e) => setR2(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>R₃ (فرع)</span><span className="text-[var(--accent)]">{r3} Ω</span></label>
            <input type="range" min={1} max={30} step={1} value={r3} onChange={(e) => setR3(+e.target.value)} />
          </div>
        </div>

        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
              <p className="text-xs text-[var(--text-dim)]">Ⓐ الأميتر (التيار الكلي)</p>
              <p className="text-xl font-black grad-text">{iMain.toFixed(2)} A</p>
            </div>
            <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
              <p className="text-xs text-[var(--text-dim)]">Ⓥ فولتميتر البطارية</p>
              <p className="text-xl font-black grad-text">{vBattery.toFixed(2)} V</p>
            </div>
            <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
              <p className="text-xs text-[var(--text-dim)]">جهد R₁</p>
              <p className="text-xl font-black grad-text">{v1.toFixed(2)} V</p>
            </div>
            <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
              <p className="text-xs text-[var(--text-dim)]">جهد فرعي التوازي</p>
              <p className="text-xl font-black grad-text">{vParallel.toFixed(2)} V</p>
            </div>
            <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
              <p className="text-xs text-[var(--text-dim)]">تيار R₂</p>
              <p className="text-xl font-black grad-text">{i2.toFixed(2)} A</p>
            </div>
            <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
              <p className="text-xs text-[var(--text-dim)]">تيار R₃</p>
              <p className="text-xl font-black grad-text">{i3.toFixed(2)} A</p>
            </div>
          </div>
          <p className="text-xs text-[var(--accent)] font-bold" dir="ltr">KCL: {i2.toFixed(2)} + {i3.toFixed(2)} = {(i2 + i3).toFixed(2)} = I ✓</p>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
            <p className="font-bold mb-1">💡 لاحظ:</p>
            <ul className="text-[var(--text-dim)] space-y-1 text-xs">
              <li>• الأميتر يُوصل على التوالي (مقاومته صغيرة جدًا مُهملة) والفولتميتر على التوازي (مقاومته كبيرة جدًا).</li>
              <li>• V(R₁) + V(التوازي) = {`${v1.toFixed(2)} + ${vParallel.toFixed(2)} = ${(v1 + vParallel).toFixed(2)}`} = جهد البطارية الخارجي ✓</li>
              <li>• افتح المفتاح: يختفي التيار ويقرأ فولتميتر البطارية القوة الدافعة E كاملة.</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
        <p className="font-bold mb-2 text-sm">🔌 الدائرة حية — شوف التيار ماشي قدامك:</p>
        <MetersCircuit e={e} rint={rint} r1={r1} r2={r2} r3={r3} swOpen={swOpen} iMain={iMain} vParallel={vParallel} />
      </div>
    </div>
  );
}