"use client";

import { useState } from "react";
import Icon from "./Icon";
import { OhmCircuit } from "./Circuit";

export default function OhmLab() {
  const [v, setV] = useState(12);
  const [r, setR] = useState(6);
  const [internal, setInternal] = useState(0);
  const reset = () => { setV(12); setR(6); setInternal(0); };
  const i = v / (r + internal);
  const p = i * i * r;
  const vOut = i * r;

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-black mb-1 inline-flex items-center gap-1.5"><Icon name="labs" size={18} /> معمل قانون أوم والدائرة المغلقة</h3>
        <button onClick={reset} className="chip text-xs shrink-0">إعادة ضبط التجربة</button>
      </div>
      <p className="text-xs text-[var(--text-dim)] mb-4">غيّر الجهد والمقاومات وشوف التيار والقدرة بتتغير إزاي — نفس حسابات I = E÷(R+r)</p>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="space-y-4">
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>القوة الدافعة E</span><span className="text-[var(--accent)]">{v} فولت</span></label>
            <input type="range" min={1} max={24} step={1} value={v} onChange={(e) => setV(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>المقاومة الخارجية R</span><span className="text-[var(--accent)]">{r} Ω</span></label>
            <input type="range" min={1} max={50} step={1} value={r} onChange={(e) => setR(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>المقاومة الداخلية r</span><span className="text-[var(--accent)]">{internal} Ω</span></label>
            <input type="range" min={0} max={10} step={0.5} value={internal} onChange={(e) => setInternal(+e.target.value)} />
          </div>
        </div>

        <div className="space-y-3">
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">شدة التيار I = E ÷ (R + r)</p>
            <p className="text-2xl font-black grad-text">{i.toFixed(2)} أمبير</p>
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">جهد المقاومة الخارجية V = E − Ir</p>
            <p className="text-2xl font-black grad-text">{vOut.toFixed(2)} فولت</p>
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">القدرة المستهلكة خارجيًا P = I²R</p>
            <p className="text-2xl font-black grad-text">{p.toFixed(2)} وات</p>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
        <p className="font-bold mb-2 text-sm">🔌 الدائرة حية — شوف التيار ماشي قدامك:</p>
        <OhmCircuit e={v} r={r} rInt={internal} i={i} />
      </div>

      <div className="mt-4 bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
        <p className="font-bold mb-1">💡 جرب بنفسك:</p>
        <ul className="text-[var(--text-dim)] space-y-1">
          <li>• خلي المقاومة الداخلية صفر وشوف V بقى = E — دي البطارية المثالية.</li>
          <li>• زوّد r وشوف قراءة الفولتميتر (V) بتقل عن E بمقدار Ir.</li>
          <li>• ثبّت E وحرّك R: التيار يتناسب عكسي مع المقاومة الكلية.</li>
        </ul>
      </div>
    </div>
  );
}
