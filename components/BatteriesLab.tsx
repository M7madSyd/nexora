"use client";

import { useState } from "react";
import Icon from "./Icon";

export default function BatteriesLab() {
  const [n, setN] = useState(4);
  const [e, setE] = useState(2); // emf لكل بطارية
  const [rint, setRint] = useState(0.5); // مقاومة داخلية لكل بطارية
  const [rext, setRext] = useState(10);
  const [mode, setMode] = useState<"series" | "parallel" | "oppose">("series");

  let etot: number, rtot: number;
  if (mode === "series") {
    etot = n * e;
    rtot = n * rint;
  } else if (mode === "parallel") {
    etot = e; // بطاريات متماثلة على التوازي: القوة الدافعة = قوة الواحدة
    rtot = rint / n;
  } else {
    etot = n === 1 ? e : (n - 2) * e; // بطارية واحدة معكوسة من المجموعة
    rtot = n * rint;
  }
  const valid = etot > 0;
  const i = valid ? etot / (rext + rtot) : 0;
  const vterm = valid ? etot - i * rtot : 0;

  const reset = () => { setN(4); setE(2); setRint(0.5); setRext(10); setMode("series"); };

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-black mb-1 inline-flex items-center gap-1.5"><Icon name="labs" size={18} /> معمل توصيل البطاريات</h3>
        <button onClick={reset} className="chip text-xs shrink-0">إعادة ضبط التجربة</button>
      </div>
      <p className="text-xs text-[var(--text-dim)] mb-4">بطاريات متماثلة لها مقاومة داخلية — على التوالي والتوازي وبحالة عكس إحداها</p>

      <div className="flex flex-wrap gap-2 mb-4">
        <button onClick={() => setMode("series")} className={`chip ${mode === "series" ? "!border-[var(--accent)] !text-[var(--text)]" : ""}`}>على التوالي</button>
        <button onClick={() => setMode("parallel")} className={`chip ${mode === "parallel" ? "!border-[var(--accent)] !text-[var(--text)]" : ""}`}>على التوازي</button>
        <button onClick={() => setMode("oppose")} className={`chip ${mode === "oppose" ? "!border-[var(--accent)] !text-[var(--text)]" : ""}`}>إحداها معكوسة ⚠️</button>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="space-y-3">
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>عدد البطاريات n</span><span className="text-[var(--accent)]">{n}</span></label>
            <input type="range" min={1} max={10} step={1} value={n} onChange={(e) => setN(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>قوة دافعة كل بطارية E</span><span className="text-[var(--accent)]">{e} فولت</span></label>
            <input type="range" min={1} max={6} step={0.5} value={e} onChange={(e) => setE(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>المقاومة الداخلية لكل بطارية r</span><span className="text-[var(--accent)]">{rint} Ω</span></label>
            <input type="range" min={0} max={2} step={0.1} value={rint} onChange={(e) => setRint(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>المقاومة الخارجية R</span><span className="text-[var(--accent)]">{rext} Ω</span></label>
            <input type="range" min={1} max={50} step={1} value={rext} onChange={(e) => setRext(+e.target.value)} />
          </div>
        </div>

        <div className="space-y-3">
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">القوة الدافعة الكلية</p>
            <p className="text-2xl font-black grad-text">{valid ? `${etot.toFixed(1)} فولت` : "صفر — لا يمر تيار!"}</p>
            <p className="text-xs text-[var(--text-dim)]">
              {mode === "series" ? "E_total = nE" : mode === "parallel" ? "E_total = E (زي الواحدة)" : "E_total = (n−2)E بسبب البطارية المعكوسة"}
            </p>
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">المقاومة الداخلية الكلية</p>
            <p className="text-2xl font-black grad-text">{rtot.toFixed(2)} Ω</p>
            <p className="text-xs text-[var(--text-dim)]">{mode === "parallel" ? "r_total = r÷n (أقل من الواحدة!)" : "r_total = nr"}</p>
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">شدة التيار في الدائرة</p>
            <p className="text-2xl font-black grad-text">{i.toFixed(3)} أمبير</p>
            <p className="text-xs text-[var(--text-dim)]">جهد الأطراف V = E_total − I·r_total = {vterm.toFixed(2)} فولت</p>
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
            <p className="font-bold mb-1">💡 قارن:</p>
            <ul className="text-[var(--text-dim)] space-y-1 text-xs">
              <li>• التوالي: قوة دافعة أكبر لكن مقاومة داخلية أكبر — مناسب لمقاومة خارجية كبيرة.</li>
              <li>• التوازي: نفس قوة الواحدة لكن المقاومة الداخلية تقل جدًا — مناسب لمقاومة خارجية صغيرة (تيار أكبر).</li>
              <li>• لو n = 2 وواحدة معكوسة: المحصلة صفر ولا يمر تيار نهائيًا.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
