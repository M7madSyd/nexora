"use client";

import { useState } from "react";
import Icon from "./Icon";

const HC_EVNM = 12400; // hc/e بوحدة eV·Å

export default function XRayLab() {
  const [voltage, setVoltage] = useState(20); // kV بين المهبط والمصعد
  const [current, setCurrent] = useState(5); // mA تيار الفتيلة (شدة)

  const reset = () => { setVoltage(20); setCurrent(5); };

  const lamMin = HC_EVNM / (voltage * 1000); // بالأنجستروم — قانون ديوان وهنت
  const ke = voltage; // طاقة حركة الإلكترون بالـ keV عدديًا = الجهد بالـ kV
  const fMax = (voltage * 1000 * 1.6e-19) / 6.626e-34; // Hz

  // منحنى الطيف المستمر التقريبي للرسم: شدة تزيد من λmin لقمة عند ~1.5 λmin ثم تقل
  const specPath = (() => {
    const x0 = 40, w = 320, h = 120, y0 = 130;
    const lamMax = lamMin * 5;
    let d = "";
    for (let i = 0; i <= 60; i++) {
      const lam = lamMin + (i / 60) * (lamMax - lamMin);
      const rel = (lam - lamMin) / lamMin;
      const intensity = Math.max(0, rel * Math.exp(-rel / 1.2)) * (0.4 + current / 8);
      const x = x0 + (i / 60) * w;
      const y = y0 - Math.min(intensity, 1) * h * 0.85;
      d += (i === 0 ? "M" : "L") + x.toFixed(1) + " " + y.toFixed(1) + " ";
    }
    return d;
  })();

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-black mb-1 inline-flex items-center gap-1.5"><Icon name="labs" size={18} /> ️ معمل أشعة X: أنبوبة كولدج</h3>
        <button onClick={reset} className="chip text-xs shrink-0">إعادة ضبط التجربة</button>
      </div>
      <p className="text-xs text-[var(--text-dim)] mb-4">إنتاج أشعة X بتسريع الإلكترونات وقصف هدف معدني — طيف مستمر بحد أدنى للطول الموجي</p>

      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <svg viewBox="0 0 400 220" className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-soft)]">
            {/* جسم الأنبوبة الزجاجي المفرغ */}
            <rect x={30} y={60} width={340} height={100} rx={50} fill="none" stroke="var(--border)" strokeWidth={2.5} />
            {/* المهبط (فتيلة) */}
            <rect x={55} y={95} width={14} height={30} rx={4} fill="#6b7280" />
            <text x={62} y={145} fontSize="9" fill="var(--text-dim)" textAnchor="middle">المهبط</text>
            <text x={62} y={85} fontSize="10" fill="#ef4444" textAnchor="middle" fontWeight="bold">−</text>
            {/* توهج الفتيلة */}
            <circle cx={62} cy={110} r={10} fill="#f97316" opacity={0.5}>
              <animate attributeName="opacity" values="0.3;0.7;0.3" dur="1.2s" repeatCount="indefinite" />
            </circle>
            {/* المصعد (الهدف) المائل */}
            <g transform="rotate(30 330 110)">
              <rect x={322} y={80} width={16} height={60} rx={3} fill="#9ca3af" />
            </g>
            <text x={330} y={175} fontSize="9" fill="var(--text-dim)" textAnchor="middle">المصعد (هدف تنجستن)</text>
            <text x={330} y={70} fontSize="10" fill="#3b82f6" textAnchor="middle" fontWeight="bold">+</text>
            {/* شعاع الإلكترونات المسرّعة */}
            {[0, 1, 2, 3].map((k) => (
              <line key={k} x1={75} y1={100 + k * 8} x2={318} y2={108 + k * 2} stroke="#60a5fa" strokeWidth={2} strokeDasharray="10 8" opacity={0.35 + current / 12}>
                <animate attributeName="stroke-dashoffset" from="0" to={-36 * (voltage / 20)} dur="1s" repeatCount="indefinite" />
              </line>
            ))}
            <text x={190} y={95} fontSize="9" fill="#60a5fa" textAnchor="middle">إلكترونات مسرّعة ({voltage} kV)</text>
            {/* أشعة X المنبعثة */}
            {[0, 1, 2].map((k) => (
              <line key={k} x1={335} y1={100} x2={390} y2={55 - k * 16} stroke="#a855f7" strokeWidth={2} strokeDasharray="6 6" opacity={0.3 + current / 14}>
                <animate attributeName="stroke-dashoffset" from="0" to="-24" dur={`${1.4 - voltage / 150}s`} repeatCount="indefinite" />
              </line>
            ))}
            <text x={365} y={30} fontSize="10" fill="#a855f7" fontWeight="bold" textAnchor="middle">أشعة X</text>
            {/* مصدر الجهد */}
            <text x={200} y={205} fontSize="10" fill="var(--text-dim)" textAnchor="middle">مصدر جهد عالٍ V = {voltage} kV — تيار الفتيلة I = {current} mA</text>
          </svg>
          <div className="mt-3 space-y-3">
            <div>
              <label className="flex justify-between text-sm font-bold mb-1"><span>جهد التسريع V</span><span className="text-[var(--accent)]">{voltage} kV</span></label>
              <input type="range" min={5} max={100} step={5} value={voltage} onChange={(e) => setVoltage(+e.target.value)} />
            </div>
            <div>
              <label className="flex justify-between text-sm font-bold mb-1"><span>تيار الفتيلة I (عدد الإلكترونات)</span><span className="text-[var(--accent)]">{current} mA</span></label>
              <input type="range" min={1} max={10} step={1} value={current} onChange={(e) => setCurrent(+e.target.value)} />
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">أقل طول موجي (قانون ديوان وهنت) λ<sub>min</sub> = hc/eV</p>
            <p className="text-2xl font-black grad-text">{lamMin.toFixed(3)} Å</p>
            <p className="text-xs text-[var(--text-dim)]">= {(lamMin / 10).toFixed(4)} nm — بيعتمد على الجهد بس، مش على التيار ولا مادة الهدف</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
              <p className="text-xs text-[var(--text-dim)]">طاقة حركة الإلكترون</p>
              <p className="text-lg font-black grad-text">{ke} keV</p>
            </div>
            <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
              <p className="text-xs text-[var(--text-dim)]">أقصى تردد ν<sub>max</sub></p>
              <p className="text-lg font-black grad-text">{fMax.toExponential(2)} Hz</p>
            </div>
          </div>
          {/* منحنى الطيف المستمر */}
          <div>
            <p className="text-sm font-bold mb-1">الطيف المستمر لأشعة X (شدة × طول موجة):</p>
            <svg viewBox="0 0 400 160" className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-soft)]">
              <line x1={40} y1={130} x2={380} y2={130} stroke="var(--border)" strokeWidth={1.5} />
              <line x1={40} y1={130} x2={40} y2={20} stroke="var(--border)" strokeWidth={1.5} />
              <text x={210} y={150} fontSize="10" fill="var(--text-dim)" textAnchor="middle">الطول الموجي λ ←</text>
              <text x={14} y={75} fontSize="10" fill="var(--text-dim)" transform="rotate(-90 14 75)" textAnchor="middle">الشدة</text>
              {/* حد λmin */}
              <line x1={40} x2={40} y1={130} y2={30} stroke="#a855f7" strokeWidth={2} strokeDasharray="5 4" />
              <text x={46} y={42} fontSize="10" fill="#a855f7" fontWeight="bold">λmin = {lamMin.toFixed(2)} Å</text>
              <path d={specPath} fill="none" stroke="#a855f7" strokeWidth={2.5} />
              <text x={250} y={55} fontSize="9" fill="var(--text-dim)">القمة ≈ 1.5 λmin</text>
            </svg>
            <p className="text-xs text-[var(--text-dim)] mt-1">زوّد الجهد: λmin تتحرك شمال (موجات أقصر وأكثر نفاذية). زوّد التيار: القمة تعلا (شدة أكبر) وλmin ثابتة.</p>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
        <p className="font-bold mb-1">💡 افتكر:</p>
        <ul className="list-disc pr-5 space-y-1 text-[var(--text-dim)]">
          <li>مثال محلول: جهد 20 kV ⇒ λ<sub>min</sub> = 12400/20000 = 0.62 Å — جرّبه بالسلايدر فوق.</li>
          <li>معظم طاقة الإلكترونات (~99%) بتتحول لحرارة في الهدف — عشان كده الهدف تنجستن (نقطة انصهار عالية) وبيتبرد بالماء أو الزيت.</li>
          <li>الطيف المستمر سببه تباطؤ الإلكترونات المفاجئ (إشعاع الكبح) — وكل إلكترون بيفقد جزء مختلف من طاقته فبتظهر كل الأطوال من λmin لفوق.</li>
          <li>⚠️ فخ امتحان: λmin تعتمد على جهد التسريع فقط — مادة الهدف وتيار الفتيلة مايأثروش عليها. التيار يتحكم في الشدة (عدد الفوتونات) بس.</li>
          <li>أشعة X موجات كهرومغناطيسية لا تنحرف في مجال كهربي ولا مغناطيسي (مشحونات؟ لأ — فوتونات متعادلة).</li>
        </ul>
      </div>
    </div>
  );
}
