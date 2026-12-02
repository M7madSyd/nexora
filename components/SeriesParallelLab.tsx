"use client";

import { useState } from "react";
import Icon from "./Icon";
import { SeriesParallelCircuit } from "./Circuit";

export default function SeriesParallelLab() {
  const [mode, setMode] = useState<"series" | "parallel">("series");
  const [v, setV] = useState(12);
  const [rs, setRs] = useState([4, 6, 8]);
  const reset = () => { setMode("series"); setV(12); setRs([4, 6, 8]); };

  const series = mode === "series";
  const req = series ? rs.reduce((s, r) => s + r, 0) : 1 / rs.reduce((s, r) => s + 1 / r, 0);
  const itotal = v / req;
  const per = rs.map((r) =>
    series ? { i: itotal, v: itotal * r } : { i: v / r, v }
  );

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-black mb-1 inline-flex items-center gap-1.5"><Icon name="labs" size={18} /> معمل التوالي والتوازي</h3>
        <button onClick={reset} className="chip text-xs shrink-0">إعادة ضبط التجربة</button>
      </div>
      <p className="text-xs text-[var(--text-dim)] mb-4">3 مقاومات وبطارية — بدّل بين التوالي والتوازي وقارن التيار والجهد على كل مقاومة</p>

      <div className="flex gap-2 mb-4">
        <button onClick={() => setMode("series")} className={`chip ${series ? "!border-[var(--accent)] !text-[var(--text)]" : ""}`}>على التوالي ➡️➡️➡️</button>
        <button onClick={() => setMode("parallel")} className={`chip ${!series ? "!border-[var(--accent)] !text-[var(--text)]" : ""}`}>على التوازي ⫴</button>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="space-y-3">
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>جهد البطارية V</span><span className="text-[var(--accent)]">{v} فولت</span></label>
            <input type="range" min={1} max={24} step={1} value={v} onChange={(e) => setV(+e.target.value)} />
          </div>
          {rs.map((r, i) => (
            <div key={i}>
              <label className="flex justify-between text-sm font-bold mb-1"><span>المقاومة R{i + 1}</span><span className="text-[var(--accent)]">{r} Ω</span></label>
              <input type="range" min={1} max={20} step={1} value={r} onChange={(e) => setRs((prev) => prev.map((x, xi) => (xi === i ? +e.target.value : x)))} />
            </div>
          ))}
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">المقاومة المكافئة R̄ {series ? "= R₁+R₂+R₃" : ": 1÷R̄ = 1÷R₁+1÷R₂+1÷R₃"}</p>
            <p className="text-2xl font-black grad-text">{req.toFixed(2)} Ω</p>
            <p className="text-xs text-[var(--text-dim)] mt-1">التيار الكلي من البطارية: {itotal.toFixed(2)} أمبير</p>
          </div>
        </div>

        <div className="space-y-3">
          {per.map((p, i) => (
            <div key={i} className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] flex justify-between items-center">
              <span className="font-bold">R{i + 1} = {rs[i]} Ω</span>
              <span className="text-sm text-left">
                <span className="block text-[var(--accent)] font-black">{p.i.toFixed(2)} أمبير</span>
                <span className="block text-xs text-[var(--text-dim)]">{p.v.toFixed(2)} فولت</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
        <p className="font-bold mb-2 text-sm">🔌 الدائرة حية — شوف التيار ماشي قدامك:</p>
        <SeriesParallelCircuit series={series} v={v} rs={rs} req={req} per={per} />
      </div>

      <div className="mt-4 bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
        <p className="font-bold mb-1">💡 قارن بنفسك:</p>
        <ul className="text-[var(--text-dim)] space-y-1">
          <li>• في التوالي: التيار واحد في الكل، والجهد يتوزع بنسبة المقاومات — والمكافئة أكبر من أكبر مقاومة.</li>
          <li>• في التوازي: الجهد واحد على الكل، والتيار يتوزع عكس المقاومات — والمكافئة أصغر من أصغر مقاومة.</li>
        </ul>
      </div>
    </div>
  );
}
