"use client";

import { useState } from "react";
import Icon from "./Icon";

export default function InductionLab() {
  const [mode, setMode] = useState<"wire" | "self" | "mutual">("wire");
  // سلك مستقيم متحرك
  const [b, setB] = useState(0.8);
  const [l, setL] = useState(50); // سم
  const [v, setV] = useState(4); // م/ث
  // الحث الذاتي
  const [lCoef, setLCoef] = useState(0.5); // هنري
  const [di, setDi] = useState(6); // A
  const [dt, setDt] = useState(0.2); // ث
  // الحث المتبادل
  const [mCoef, setMCoef] = useState(0.1); // هنري
  const [di1, setDi1] = useState(8); // A في الابتدائي
  const [dt1, setDt1] = useState(0.4); // ث

  const reset = () => { setMode("wire"); setB(0.8); setL(50); setV(4); setLCoef(0.5); setDi(6); setDt(0.2); setMCoef(0.1); setDi1(8); setDt1(0.4); };

  const emfWire = b * (l / 100) * v; // emf = B l v
  const emfSelf = lCoef * (di / dt); // |emf| = L ΔI/Δt
  const emfMutual = mCoef * (di1 / dt1); // |emf2| = M ΔI₁/Δt

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-black mb-1 inline-flex items-center gap-1.5"><Icon name="labs" size={18} /> معمل الحث الذاتي والمتبادل والسلك المتحرك</h3>
        <button onClick={reset} className="chip text-xs shrink-0">إعادة ضبط التجربة</button>
      </div>
      <p className="text-xs text-[var(--text-dim)] mb-4">تلات حالات من حالات الحث: سلك بيتحرك في مجال، حث ذاتي في ملف، وحث متبادل بين ملفين</p>

      <div className="flex gap-2 mb-4 flex-wrap">
        <button onClick={() => setMode("wire")} className={`chip text-sm ${mode === "wire" ? "bg-[var(--accent)] text-white" : ""}`}>🧵 سلك متحرك</button>
        <button onClick={() => setMode("self")} className={`chip text-sm ${mode === "self" ? "bg-[var(--accent)] text-white" : ""}`}>🔄 حث ذاتي</button>
        <button onClick={() => setMode("mutual")} className={`chip text-sm ${mode === "mutual" ? "bg-[var(--accent)] text-white" : ""}`}>🔗 حث متبادل</button>
      </div>

      {mode === "wire" && (
        <div className="grid md:grid-cols-2 gap-5">
          <div className="space-y-3">
            <svg viewBox="0 0 320 140" className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-soft)]">
              {/* المجال للداخل (X) */}
              {[0, 1, 2, 3, 4, 5].map((c) =>
                [0, 1].map((r) => (
                  <g key={`${c}-${r}`}>
                    <line x1={42 + c * 46 - 5} y1={45 + r * 50 - 5} x2={42 + c * 46 + 5} y2={45 + r * 50 + 5} stroke="var(--border)" strokeWidth={1.5} />
                    <line x1={42 + c * 46 + 5} y1={45 + r * 50 - 5} x2={42 + c * 46 - 5} y2={45 + r * 50 + 5} stroke="var(--border)" strokeWidth={1.5} />
                  </g>
                ))
              )}
              <text x={305} y={20} fontSize="10" fill="var(--text-dim)" textAnchor="end" fontWeight="bold">B للداخل ⊗</text>
              {/* السلك المتحرك — سرعته تتبع v */}
              <g>
                <animateTransform attributeName="transform" type="translate" values="0 0;120 0;0 0" dur={`${(21 - v) / 3}s`} repeatCount="indefinite" />
                <line x1={70} y1={25} x2={70} y2={115} stroke="#f59e0b" strokeWidth={4} />
                <text x={70} y={132} fontSize="9" fill="#f59e0b" textAnchor="middle" fontWeight="bold">السلك l</text>
              </g>
              {/* سهم السرعة */}
              <defs>
                <marker id="arrV" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                  <path d="M0,0 L8,4 L0,8 z" fill="#22c55e" />
                </marker>
              </defs>
              <line x1={80} y1={15} x2={130} y2={15} stroke="#22c55e" strokeWidth={2.5} markerEnd="url(#arrV)" />
              <text x={105} y={11} fontSize="9" fill="#22c55e" textAnchor="middle">v</text>
            </svg>
            <div>
              <label className="flex justify-between text-sm font-bold mb-1"><span>كثافة الفيض B</span><span className="text-[var(--accent)]">{b} T</span></label>
              <input type="range" min={0.1} max={2} step={0.1} value={b} onChange={(e) => setB(+e.target.value)} />
            </div>
            <div>
              <label className="flex justify-between text-sm font-bold mb-1"><span>طول السلك l</span><span className="text-[var(--accent)]">{l} سم</span></label>
              <input type="range" min={10} max={200} step={10} value={l} onChange={(e) => setL(+e.target.value)} />
            </div>
            <div>
              <label className="flex justify-between text-sm font-bold mb-1"><span>سرعة السلك v</span><span className="text-[var(--accent)]">{v} م/ث</span></label>
              <input type="range" min={0.5} max={20} step={0.5} value={v} onChange={(e) => setV(+e.target.value)} />
            </div>
          </div>
          <div className="space-y-3">
            <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
              <p className="text-xs text-[var(--text-dim)]">الق.د.ك المستحثة emf</p>
              <p className="text-2xl font-black grad-text" dir="ltr">{emfWire.toFixed(3)} V</p>
              <p className="text-xs text-[var(--text-dim)]">اتجاه التيار بقاعدة فلمنج لليد اليمنى</p>
            </div>
            <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm" dir="ltr">
              <p className="font-bold mb-1">📐 emf = B l v</p>
              <p>= {b} × {(l / 100).toFixed(2)} × {v}</p>
            </div>
          </div>
        </div>
      )}

      {mode === "self" && (
        <div className="grid md:grid-cols-2 gap-5">
          <div className="space-y-3">
            <div>
              <label className="flex justify-between text-sm font-bold mb-1"><span>معامل الحث الذاتي L</span><span className="text-[var(--accent)]">{lCoef} H</span></label>
              <input type="range" min={0.05} max={5} step={0.05} value={lCoef} onChange={(e) => setLCoef(+e.target.value)} />
            </div>
            <div>
              <label className="flex justify-between text-sm font-bold mb-1"><span>تغير التيار ΔI</span><span className="text-[var(--accent)]">{di} A</span></label>
              <input type="range" min={0.5} max={20} step={0.5} value={di} onChange={(e) => setDi(+e.target.value)} />
            </div>
            <div>
              <label className="flex justify-between text-sm font-bold mb-1"><span>زمن التغير Δt</span><span className="text-[var(--accent)]">{dt} ث</span></label>
              <input type="range" min={0.05} max={2} step={0.05} value={dt} onChange={(e) => setDt(+e.target.value)} />
            </div>
          </div>
          <div className="space-y-3">
            <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
              <p className="text-xs text-[var(--text-dim)]">الق.د.ك الذاتية المستحثة</p>
              <p className="text-2xl font-black grad-text" dir="ltr">{emfSelf.toFixed(2)} V</p>
              <p className="text-xs text-[var(--text-dim)]">تعاكس التغير في التيار الأصلي (قاعدة لنز)</p>
            </div>
            <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm" dir="ltr">
              <p className="font-bold mb-1">📐 emf = −L ΔI/Δt</p>
              <p>= {lCoef} × {di} / {dt}</p>
            </div>
          </div>
        </div>
      )}

      {mode === "mutual" && (
        <div className="grid md:grid-cols-2 gap-5">
          <div className="space-y-3">
            <div>
              <label className="flex justify-between text-sm font-bold mb-1"><span>معامل الحث المتبادل M</span><span className="text-[var(--accent)]">{mCoef} H</span></label>
              <input type="range" min={0.01} max={2} step={0.01} value={mCoef} onChange={(e) => setMCoef(+e.target.value)} />
            </div>
            <div>
              <label className="flex justify-between text-sm font-bold mb-1"><span>تغير تيار الملف الابتدائي ΔI₁</span><span className="text-[var(--accent)]">{di1} A</span></label>
              <input type="range" min={0.5} max={30} step={0.5} value={di1} onChange={(e) => setDi1(+e.target.value)} />
            </div>
            <div>
              <label className="flex justify-between text-sm font-bold mb-1"><span>زمن التغير Δt</span><span className="text-[var(--accent)]">{dt1} ث</span></label>
              <input type="range" min={0.05} max={2} step={0.05} value={dt1} onChange={(e) => setDt1(+e.target.value)} />
            </div>
          </div>
          <div className="space-y-3">
            <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
              <p className="text-xs text-[var(--text-dim)]">الق.د.ك المستحثة في الملف الثانوي</p>
              <p className="text-2xl font-black grad-text" dir="ltr">{emfMutual.toFixed(2)} V</p>
              <p className="text-xs text-[var(--text-dim)]">الملف الثانوي مقفول على جلفانومتر يكشف التيار المستحث</p>
            </div>
            <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm" dir="ltr">
              <p className="font-bold mb-1">📐 emf₂ = −M ΔI₁/Δt</p>
              <p>= {mCoef} × {di1} / {dt1}</p>
            </div>
          </div>
        </div>
      )}

      <div className="mt-4 bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
        <p className="font-bold mb-1">💡 افتكر:</p>
        <ul className="list-disc pr-5 space-y-1 text-[var(--text-dim)]">
          <li>السلك المتحرك: emf = Blv — التيار يزيد كل ما السرعة تزيد، وده أساس الدينامو.</li>
          <li>الحث الذاتي: الملف بيقاوم تغير تياره بنفسه — سبب الشرارة عند فتح الدائرة.</li>
          <li>الحث المتبادل: أساس عمل المحول الكهربي — تغير تيار ملف يولّد ق.د.ك في ملف مجاور.</li>
          <li>مثال محلول: قضيب طوله 1م يتحرك 5م/ث عموديًا على مجال 0.4T ⇒ emf = 0.4×1×5 = 2 فولت.</li>
        </ul>
      </div>
    </div>
  );
}
