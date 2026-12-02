"use client";

import { useState } from "react";
import Icon from "./Icon";

export default function EddyCurrentsLab() {
  const [b, setB] = useState(0.5); // تسلا
  const [v, setV] = useState(2); // م/ث سرعة الصفيحة
  const [laminated, setLaminated] = useState(false);

  const reset = () => { setB(0.5); setV(2); setLaminated(false); };

  // نموذج: قوة كبح التيارات الدوامية على صفيحة تخترق مجالًا F ∝ B²v (ثابت شكل = 12 لوحدة العرض)
  const k = 12;
  let force = k * b * b * v;
  if (laminated) force *= 0.08; // الشرائح المعزولة تقطع مسارات الدوامات فتقل القوة كثيرًا
  const heat = force * v; // القدرة الحرارية المتبددة P = F·v

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-black mb-1 inline-flex items-center gap-1.5"><Icon name="labs" size={18} /> معمل التيارات الدوامية</h3>
        <button onClick={reset} className="chip text-xs shrink-0">إعادة ضبط التجربة</button>
      </div>
      <p className="text-xs text-[var(--text-dim)] mb-4">صفيحة معدنية تتحرك في مجال مغناطيسي — شوف التيارات الدوامية بتتولد إزاي وبتكبح الحركة، وجرب الشرائح المعزولة</p>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="space-y-3">
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>كثافة الفيض B</span><span className="text-[var(--accent)]">{b.toFixed(2)} T</span></label>
            <input type="range" min={0.1} max={1.5} step={0.05} value={b} onChange={(e) => setB(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>سرعة الصفيحة v</span><span className="text-[var(--accent)]">{v.toFixed(1)} m/s</span></label>
            <input type="range" min={0.5} max={8} step={0.5} value={v} onChange={(e) => setV(+e.target.value)} />
          </div>
          <button onClick={() => setLaminated(!laminated)} className={`chip text-sm w-full ${laminated ? "border-green-500" : ""}`}>
            {laminated ? "✅ قلب من شرائح معزولة (مثل المحول)" : "⬜ قلب مصمت — اضغط للتحويل لشرائح معزولة"}
          </button>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">قوة الكبح F ∝ B²·v</p>
            <p className="text-2xl font-black grad-text" dir="ltr">{force.toFixed(1)} N</p>
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">القدرة الحرارية المتبددة P = F·v</p>
            <p className="text-lg font-black" dir="ltr">{heat.toFixed(1)} W</p>
          </div>
        </div>

        <div className="bg-[var(--bg-soft)] rounded-xl border border-[var(--border)] p-2 flex items-center justify-center" dir="ltr">
          <svg viewBox="0 0 220 200" className="w-full max-w-[280px]">
            {/* قطبان المغناطيس */}
            <rect x="60" y="10" width="100" height="24" rx="4" fill="#ef4444" />
            <text x="110" y="27" textAnchor="middle" fontSize="13" fill="#fff" fontWeight="bold">N</text>
            <rect x="60" y="166" width="100" height="24" rx="4" fill="#3b82f6" />
            <text x="110" y="183" textAnchor="middle" fontSize="13" fill="#fff" fontWeight="bold">S</text>
            {/* خطوط المجال */}
            {[80, 110, 140].map((x) => (
              <line key={x} x1={x} y1="36" x2={x} y2="164" stroke="#f59e0b" strokeWidth="1.4" strokeDasharray="4 4" opacity="0.7" />
            ))}
            {/* الصفيحة */}
            <g>
              <rect x="20" y="76" width="90" height="48" rx="4" fill={laminated ? "#94a3b8" : "#cbd5e1"} stroke="#64748b" strokeWidth="1.5">
                <animate attributeName="x" values="20;110;20" dur={`${(9 - v).toFixed(1)}s`} repeatCount="indefinite" />
              </rect>
              {laminated && [84, 92, 100, 108].map((y) => (
                <line key={y} x1="20" y1={y} x2="110" y2={y} stroke="#475569" strokeWidth="1">
                  <animate attributeName="x1" values="20;110;20" dur={`${(9 - v).toFixed(1)}s`} repeatCount="indefinite" />
                  <animate attributeName="x2" values="110;200;110" dur={`${(9 - v).toFixed(1)}s`} repeatCount="indefinite" />
                </line>
              ))}
            </g>
            {/* حلقات التيارات الدوامية */}
            {[0, 1, 2].map((i) => (
              <circle key={i} cx="150" cy="100" r={12 + i * 8} fill="none" stroke="#f97316" strokeWidth="2" strokeDasharray="6 4" opacity={laminated ? 0.12 : 0.85}>
                <animate attributeName="stroke-dashoffset" from="0" to={i % 2 ? "-40" : "40"} dur={`${(3.5 - b).toFixed(1)}s`} repeatCount="indefinite" />
              </circle>
            ))}
            <text x="150" y="140" textAnchor="middle" fontSize="10" fill="#f97316">دوامات التيار</text>
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
        <p className="font-bold mb-1">💡 إزاي تفكر؟</p>
        <p>حركة الصفيحة في المجال تغيّر الفيض خلالها ⇒ تتولد تيارات حثية مغلقة في جسم المعدن نفسه (دوامية) تعارض سبب تولدها (قانون لنز) فتكبح الحركة وتحوّل الطاقة الميكانيكية إلى حرارة.</p>
        <p className="mt-1">تطبيقات مفيدة: فرامل القطارات الكهرومغناطيسية، تخميد مؤشر الجلفانومتر، المواقد الحثية. ولتقليلها في المحولات يُصنع القلب الحديدي من شرائح معزولة {laminated ? "— جربتها بنفسك: القوة قلّت لأقل من العُشر! ✂️" : "— جرب الزرار اللي فوق 👆"}</p>
      </div>
    </div>
  );
}
