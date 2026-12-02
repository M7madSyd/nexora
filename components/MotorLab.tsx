"use client";

import { useState } from "react";
import Icon from "./Icon";

export default function MotorLab() {
  const [i, setI] = useState(2); // أمبير
  const [b, setB] = useState(0.4); // تسلا
  const [n, setN] = useState(50); // عدد اللفات

  const reset = () => { setI(2); setB(0.4); setN(50); };

  const a = 0.04; // مساحة الملف م² (ثابتة)
  const torque = b * i * n * a; // عزم الازدواج الأقصى τ = BINA
  // سرعة الدوران النسبية للعرض (للي كهربة متحركة)
  const speed = Math.max(0.4, 6 - torque * 8); // كل ما العزم يزيد الزمن يقل = دوران أسرع

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-black mb-1 inline-flex items-center gap-1.5"><Icon name="labs" size={18} /> معمل المحرك الكهربي</h3>
        <button onClick={reset} className="chip text-xs shrink-0">إعادة ضبط التجربة</button>
      </div>
      <p className="text-xs text-[var(--text-dim)] mb-4">عكس الدينامو: ملف يمر به تيار في مجال مغناطيسي فيدور — حوّل الطاقة الكهربية إلى ميكانيكية</p>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="space-y-3">
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>شدة التيار I</span><span className="text-[var(--accent)]">{i.toFixed(1)} A</span></label>
            <input type="range" min={0} max={10} step={0.5} value={i} onChange={(e) => setI(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>كثافة الفيض B</span><span className="text-[var(--accent)]">{b.toFixed(2)} T</span></label>
            <input type="range" min={0.05} max={1} step={0.05} value={b} onChange={(e) => setB(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>عدد اللفات N</span><span className="text-[var(--accent)]">{n}</span></label>
            <input type="range" min={10} max={200} step={10} value={n} onChange={(e) => setN(+e.target.value)} />
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">عزم الازدواج الأقصى τ = B·I·N·A (المساحة A = 0.04 m²)</p>
            <p className="text-2xl font-black grad-text" dir="ltr">{torque.toFixed(3)} N·m</p>
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-xs">
            <p className="font-bold mb-1">مكونات المحرك:</p>
            <p>ملف مستطيل + مغناطيس قوي + عاكس تيار (نصفا حلقة مشقوقة) + فرشاتان. العاكس يعكس اتجاه التيار كل نصف دورة فيظل العزم في اتجاه واحد.</p>
          </div>
        </div>

        <div className="bg-[var(--bg-soft)] rounded-xl border border-[var(--border)] p-2 flex items-center justify-center" dir="ltr">
          <svg viewBox="0 0 220 200" className="w-full max-w-[280px]">
            <rect x="20" y="30" width="40" height="140" rx="6" fill="#ef4444" />
            <text x="40" y="105" textAnchor="middle" fontSize="14" fill="#fff" fontWeight="bold">N</text>
            <rect x="160" y="30" width="40" height="140" rx="6" fill="#3b82f6" />
            <text x="180" y="105" textAnchor="middle" fontSize="14" fill="#fff" fontWeight="bold">S</text>
            {[70, 100, 130].map((y) => (
              <line key={y} x1="62" y1={y} x2="158" y2={y} stroke="#f59e0b" strokeWidth="1.3" strokeDasharray="5 4" opacity="0.7" markerEnd="url(#arr)" />
            ))}
            <defs>
              <marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#f59e0b" /></marker>
            </defs>
            {/* الملف الدوّار */}
            <g style={{ transformOrigin: "110px 100px", animation: `spin ${i === 0 ? "0s" : speed.toFixed(1) + "s"} linear infinite`, animationPlayState: i === 0 ? "paused" : "running" }}>
              <rect x="82" y="62" width="56" height="76" rx="6" fill="none" stroke="#22c55e" strokeWidth="4" />
              <text x="110" y="58" textAnchor="middle" fontSize="10" fill="#22c55e">الملف</text>
            </g>
            <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
            {/* عاكس التيار والفرشات */}
            <circle cx="110" cy="100" r="10" fill="none" stroke="#a855f7" strokeWidth="3" strokeDasharray="15 16" />
            <rect x="94" y="88" width="8" height="8" fill="#facc15" />
            <rect x="118" y="104" width="8" height="8" fill="#facc15" />
            <text x="110" y="190" textAnchor="middle" fontSize="10" fill="#a855f7">عاكس التيار + فرشاتان</text>
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
        <p className="font-bold mb-1">💡 إزاي تفكر؟</p>
        <p>التيار في ضلعي الملف يتعرض لقوتين متضادتين في الاتجاه (قاعدة فلمنج لليد اليسرى) تكوّنان ازدواجًا يدير الملف. العزم يتناسب طرديًا مع I وB وN وA. زوّد التيار أو الفيض أو اللفات ولاحظ سرعة الدوران.</p>
        <p className="mt-1">⚡ فرق جوهري عن الدينامو: المحرك (كهربية ⇒ حركة)، الدينامو (حركة ⇒ كهربية) — نفس التركيب وعكس التحويل.</p>
      </div>
    </div>
  );
}
