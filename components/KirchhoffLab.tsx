"use client";

import { useState } from "react";
import Icon from "./Icon";
import { KirchhoffCircuit } from "./Circuit";

export default function KirchhoffLab() {
  const [e1, setE1] = useState(10);
  const [e2, setE2] = useState(6);
  const [r1, setR1] = useState(4);
  const [r2, setR2] = useState(6);
  const [r3, setR3] = useState(8);

  const reset = () => { setE1(10); setE2(6); setR1(4); setR2(6); setR3(8); };

  // دائرة فرعين: E1 مع R1، وE2 مع R2، والمقاومة R3 مشتركة في الفرع الأوسط
  // E1 = I1(R1+R3) + I2·R3   |   E2 = I1·R3 + I2(R2+R3)
  const a = r1 + r3;
  const b = r3;
  const c = r2 + r3;
  const det = a * c - b * b;
  const i1 = (e1 * c - e2 * b) / det;
  const i2 = (e2 * a - e1 * b) / det;
  const i3 = i1 + i2;

  const dir = (x: number) => (x >= 0 ? "في الاتجاه المفترض" : "عكس الاتجاه المفترض ↩️");
  const fmt = (x: number) => `${x >= 0 ? "+" : "−"}${Math.abs(x).toFixed(3)}`;

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-black mb-1 inline-flex items-center gap-1.5"><Icon name="labs" size={18} /> معمل قوانين كيرشوف</h3>
        <button onClick={reset} className="chip text-xs shrink-0">إعادة ضبط التجربة</button>
      </div>
      <p className="text-xs text-[var(--text-dim)] mb-4">دائرة فرعين ببطاريتين — غيّر القيم وشوف تيار كل فرع بيتحسب بقاعدة كيرشوف الأولى والتانية</p>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="space-y-3">
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>البطارية E₁</span><span className="text-[var(--accent)]">{e1} فولت</span></label>
            <input type="range" min={1} max={24} step={1} value={e1} onChange={(e) => setE1(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>البطارية E₂</span><span className="text-[var(--accent)]">{e2} فولت</span></label>
            <input type="range" min={1} max={24} step={1} value={e2} onChange={(e) => setE2(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>مقاومة الفرع الأول R₁</span><span className="text-[var(--accent)]">{r1} Ω</span></label>
            <input type="range" min={1} max={20} step={1} value={r1} onChange={(e) => setR1(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>مقاومة الفرع التاني R₂</span><span className="text-[var(--accent)]">{r2} Ω</span></label>
            <input type="range" min={1} max={20} step={1} value={r2} onChange={(e) => setR2(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>المقاومة المشتركة R₃</span><span className="text-[var(--accent)]">{r3} Ω</span></label>
            <input type="range" min={1} max={20} step={1} value={r3} onChange={(e) => setR3(+e.target.value)} />
          </div>
        </div>

        <div className="space-y-3">
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">تيار الفرع الأول I₁</p>
            <p className="text-2xl font-black grad-text" dir="ltr">{fmt(i1)} A</p>
            <p className="text-xs text-[var(--text-dim)]">{dir(i1)}</p>
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">تيار الفرع التاني I₂</p>
            <p className="text-2xl font-black grad-text" dir="ltr">{fmt(i2)} A</p>
            <p className="text-xs text-[var(--text-dim)]">{dir(i2)}</p>
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">تيار الفرع المشترك I₃ = I₁ + I₂</p>
            <p className="text-2xl font-black grad-text" dir="ltr">{fmt(i3)} A</p>
            <p className="text-xs text-[var(--text-dim)]">{dir(i3)}</p>
            <p className="text-xs mt-1 text-[var(--accent)] font-bold" dir="ltr">KCL: {fmt(i1)} + {fmt(i2)} = {fmt(i3)} ✓</p>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
        <p className="font-bold mb-2 text-sm">🔌 الدائرة حية — شوف التيار ماشي قدامك:</p>
        <KirchhoffCircuit e1={e1} e2={e2} r1={r1} r2={r2} r3={r3} i1={i1} i2={i2} i3={i3} />
      </div>

      <div className="mt-4 bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
        <p className="font-bold mb-1">💡 افتكر:</p>
        <ul className="text-[var(--text-dim)] space-y-1">
          <li>• قانون كيرشوف الأولى: مجموع التيارات الداخلة لأي نقطة = مجموع الخارجة منها — وبناءً عليه I₃ = I₁ + I₂ بالإشارات الجبرية (لو فرع طلع بالسالب، بيطرح مش بيتجمع).</li>
          <li>• قانون كيرشوف التانية: مجموع القوى الدافعة في أي مصار مغلق = مجموع IR فيه.</li>
          <li>• لو تيار طلع بالسالب يبقى اتجاهه الحقيقي عكس اللي افترضناه — والقيمة صح برضه.</li>
        </ul>
      </div>
    </div>
  );
}
