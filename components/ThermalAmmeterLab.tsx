"use client";

import { useState } from "react";
import Icon from "./Icon";

export default function ThermalAmmeterLab() {
  const [i, setI] = useState(1.5); // التيار الفعال أمبير
  const [ac, setAc] = useState(true); // متردد أم مستمر

  const reset = () => { setI(1.5); setAc(true); };

  // الحرارة ∝ I²R ⇒ انحراف المؤشر ∝ I² (تدريج غير منتظم)
  const maxI = 5;
  const angle = -70 + 140 * (i / maxI) ** 2; // زاوية المؤشر من -70 إلى +70
  const heat = i * i * 0.5; // قدرة حرارية نسبية (R=0.5Ω نموذج السلك)

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-black mb-1 inline-flex items-center gap-1.5"><Icon name="labs" size={18} /> ️ معمل الأميتر الحراري</h3>
        <button onClick={reset} className="chip text-xs shrink-0">إعادة ضبط التجربة</button>
      </div>
      <p className="text-xs text-[var(--text-dim)] mb-4">يقيس التيار المتردد اعتمادًا على التأثير الحراري: سلك يسخن فيتمدد ويشد سلكًا آخر يحرك مؤشرًا — بدون مغناطيس ولا ملف</p>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="space-y-3">
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>التيار الفعال I</span><span className="text-[var(--accent)]">{i.toFixed(2)} A</span></label>
            <input type="range" min={0} max={5} step={0.1} value={i} onChange={(e) => setI(+e.target.value)} />
          </div>
          <div className="flex gap-2">
            <button onClick={() => setAc(true)} className={`chip text-sm flex-1 ${ac ? "border-green-500" : ""}`}>〜 تيار متردد</button>
            <button onClick={() => setAc(false)} className={`chip text-sm flex-1 ${!ac ? "border-green-500" : ""}`}>⎓ تيار مستمر</button>
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">الحرارة المتولدة Q ∝ I²Rt — تعتمد على مربع التيار لا اتجاهه</p>
            <p className="text-2xl font-black grad-text" dir="ltr">{heat.toFixed(2)} W</p>
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-xs">
            <p className="font-bold mb-1">ليه مناسب للمتردد؟</p>
            <p>الجهاز المتحرك (الجلفانومتر/الأميتر الأمبيري) لا يصلح للمتردد لأن العزم يعكس اتجاهه 50 مرة/ث فلا يستطيع المؤشر الاستجابة. أما الحراري فالحرارة تتولد في نصفَي الدورة معًا ⇒ يقيس القيمة الفعالة مباشرة، ويصلح للمستمر أيضًا.</p>
          </div>
        </div>

        <div className="bg-[var(--bg-soft)] rounded-xl border border-[var(--border)] p-2 flex items-center justify-center" dir="ltr">
          <svg viewBox="0 0 240 190" className="w-full max-w-[300px]">
            {/* التدريج القوسي غير المنتظم */}
            {Array.from({ length: 11 }, (_, k) => {
              const t = k / 10;
              const a = (-70 + 140 * t * t) * (Math.PI / 180);
              const x1 = 120 + 78 * Math.sin(a), y1 = 150 - 78 * Math.cos(a);
              const x2 = 120 + 92 * Math.sin(a), y2 = 150 - 92 * Math.cos(a);
              return <line key={k} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#94a3b8" strokeWidth="2" />;
            })}
            <text x="120" y="185" textAnchor="middle" fontSize="10" fill="#94a3b8">تدريج غير منتظم (∝ I²)</text>
            {/* السلك الساخن */}
            <path d="M30,150 Q75,128 120,150 T210,150" fill="none" stroke={i > 3 ? "#ef4444" : i > 1.5 ? "#f97316" : "#facc15"} strokeWidth="3">
              <animate attributeName="stroke-opacity" values="1;0.55;1" dur={`${(3 - i / 2.5).toFixed(1)}s`} repeatCount="indefinite" />
            </path>
            <text x="32" y="140" fontSize="10" fill="#f97316">السلك الساخن</text>
            {/* المؤشر */}
            <g style={{ transformOrigin: "120px 150px", transform: `rotate(${angle.toFixed(1)}deg)`, transition: "transform 0.4s" }}>
              <line x1="120" y1="150" x2="120" y2="66" stroke="#22c55e" strokeWidth="3" />
              <circle cx="120" cy="150" r="5" fill="#22c55e" />
            </g>
            <text x="120" y="56" textAnchor="middle" fontSize="12" fill="#22c55e" fontWeight="bold">{i.toFixed(2)} A</text>
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
        <p className="font-bold mb-1">💡 إزاي تفكر؟</p>
        <p>لأن الانحراف ∝ مربع التيار، التدريج متباعد عند القيم الكبيرة ومتراص عند الصغيرة — لاحظ المسافات بين الخطوط في الرسم. جرب بدّل بين متردد ومستمر عند نفس القيمة الفعالة: القراءة واحدة لأن الحرارة لا تعرف الاتجاه.</p>
        <p className="mt-1">⚠️ سؤال امتحان: الأميتر الحراري يقيس القيمة <b>الفعالة</b> للتيار المتردد، وقراءته ثابتة رغم تغير اتجاه التيار.</p>
      </div>
    </div>
  );
}
