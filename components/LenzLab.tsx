"use client";

import { useState } from "react";
import Icon from "./Icon";
import FieldLines from "./FieldLines";

export default function LenzLab() {
  const [pole, setPole] = useState<"N" | "S">("N"); // القطب المواجه للملف
  const [motion, setMotion] = useState<"in" | "out">("in"); // اقتراب / ابتعاد
  const [speed, setSpeed] = useState(3); // سرعة الحركة

  const reset = () => { setPole("N"); setMotion("in"); setSpeed(3); };

  // قاعدة لنز: وجه الملف المقابل للمغناطيس يصبح قطبًا يعارض الحركة
  // N يقترب ⇒ الوجه N (يتنافر معاه) — N يبتعد ⇒ الوجه S (يجذبه يرجعه)
  // S يقترب ⇒ الوجه S — S يبتعد ⇒ الوجه N
  const faceIsN = (pole === "N" && motion === "in") || (pole === "S" && motion === "out");
  // الوجه N ⇒ تيار عكس عقارب الساعة كما يُرى من جهة المغناطيس؛ الوجه S ⇒ مع عقارب الساعة
  const ccw = faceIsN;
  const fluxIncreasing = motion === "in";
  const dur = (7 - speed).toFixed(1); // مدة دورة الحركة

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-black mb-1 inline-flex items-center gap-1.5"><Icon name="labs" size={18} /> تجربة لنز التفاعلية: تحديد اتجاه التيار المستحث</h3>
        <button onClick={reset} className="chip text-xs shrink-0">إعادة ضبط التجربة</button>
      </div>
      <p className="text-xs text-[var(--text-dim)] mb-4">حرّك المغناطيس ناحية الملف أو بعيد عنه وشوف وجه الملف واتجاه التيار وانحراف الجلفانومتر لحظة بلحظة</p>

      <div className="flex gap-2 mb-4 flex-wrap items-center">
        <span className="text-xs font-bold text-[var(--text-dim)]">القطب المواجه:</span>
        <button onClick={() => setPole("N")} className={`chip text-sm ${pole === "N" ? "bg-red-500 text-white" : ""}`}>N (شمالي)</button>
        <button onClick={() => setPole("S")} className={`chip text-sm ${pole === "S" ? "bg-blue-500 text-white" : ""}`}>S (جنوبي)</button>
        <span className="text-xs font-bold text-[var(--text-dim)] mr-2">الحركة:</span>
        <button onClick={() => setMotion("in")} className={`chip text-sm ${motion === "in" ? "bg-[var(--accent)] text-white" : ""}`}>اقتراب →</button>
        <button onClick={() => setMotion("out")} className={`chip text-sm ${motion === "out" ? "bg-[var(--accent)] text-white" : ""}`}>← ابتعاد</button>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <svg viewBox="0 0 380 200" className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-soft)]">
            {/* المغناطيس المتحرك وخطوط فيضه تتحرك معه */}
            <g>
              <animateTransform attributeName="transform" type="translate"
                values={motion === "in" ? "0 0;80 0;0 0" : "80 0;0 0;80 0"}
                keyTimes={motion === "in" ? "0;0.55;1" : "0;0.55;1"}
                dur={`${dur}s`} repeatCount="indefinite" />
              <FieldLines kind="magnet" strength={0.3 + speed / 8} direction={pole === "N" ? 1 : -1} cx={65} cy={100} scale={0.55} span={290} />
              {/* نصفا المغناطيس — القطب المواجه للملف هو اليمين */}
              <rect x={30} y={70} width={35} height={60} rx={4} fill={pole === "S" ? "#ef4444" : "#3b82f6"} />
              <text x={47} y={104} fontSize="13" fill="#fff" textAnchor="middle" fontWeight="bold">{pole === "S" ? "N" : "S"}</text>
              <rect x={65} y={70} width={35} height={60} rx={4} fill={pole === "N" ? "#ef4444" : "#3b82f6"} />
              <text x={82} y={104} fontSize="13" fill="#fff" textAnchor="middle" fontWeight="bold">{pole}</text>
            </g>
            {/* الملف (4 لفات مرسومة كأنصاف دوائر) */}
            {[0, 1, 2, 3].map((k) => (
              <ellipse key={k} cx={230 + k * 12} cy={100} rx={7} ry={42} fill="none" stroke="#b45309" strokeWidth={2.5} />
            ))}
            {/* أسهم التيار المستحث على اللفات — الاتجاه يعكس مع ccw */}
            {[0, 1, 2, 3].map((k) => (
              <ellipse key={`c${k}`} cx={230 + k * 12} cy={100} rx={7} ry={42} fill="none" stroke="#22c55e" strokeWidth={2} strokeDasharray="10 130">
                <animate attributeName="stroke-dashoffset" from={ccw ? "0" : "140"} to={ccw ? "-140" : "0"} dur="1.2s" repeatCount="indefinite" />
              </ellipse>
            ))}
            {/* تسمية الوجه المستحث */}
            <circle cx={230} cy={100} r={13} fill={faceIsN ? "#ef4444" : "#3b82f6"} opacity={0.9} />
            <text x={230} y={104} fontSize="12" fill="#fff" textAnchor="middle" fontWeight="bold">{faceIsN ? "N" : "S"}</text>
            <text x={230} y={160} fontSize="10" fill="var(--text-dim)" textAnchor="middle">وجه الملف المقابل = {faceIsN ? "شمالي" : "جنوبي"}</text>
            {/* الجلفانومتر */}
            <g>
              <circle cx={330} cy={45} r={26} fill="var(--bg)" stroke="var(--border)" strokeWidth={2} />
              <line x1={330} y1={45} x2={330 + (ccw ? 16 : -16)} y2={28} stroke="#ef4444" strokeWidth={2.5}>
                <animateTransform attributeName="transform" type="rotate" values={`0 330 45;${ccw ? 20 : -20} 330 45;0 330 45`} dur={`${dur}s`} repeatCount="indefinite" />
              </line>
              <text x={330} y={85} fontSize="9" fill="var(--text-dim)" textAnchor="middle">جلفانومتر</text>
              <text x={330} y={97} fontSize="8" fill="var(--text-dim)" textAnchor="middle">ينحرف {ccw ? "يمينًا" : "يسارًا"}</text>
            </g>
            <text x={120} y={30} fontSize="10" fill="var(--text-dim)" textAnchor="middle">
              الفيض عبر الملف {fluxIncreasing ? "يزيد 📈" : "يقل 📉"} — السرعة {speed}
            </text>
          </svg>
          <div className="mt-3">
            <label className="flex justify-between text-sm font-bold mb-1"><span>سرعة تحريك المغناطيس</span><span className="text-[var(--accent)]">{speed}</span></label>
            <input type="range" min={1} max={5} step={1} value={speed} onChange={(e) => setSpeed(+e.target.value)} />
            <p className="text-xs text-[var(--text-dim)]">السرعة الأكبر ⇒ معدل تغير فيض أكبر ⇒ ق.د.ك. وتيار أكبر (فاراداي) — لكن الاتجاه يتبع لنز فقط.</p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">النتيجة الآن</p>
            <p className="text-lg font-black grad-text">التيار المستحث {ccw ? "عكس عقارب الساعة ↺" : "مع عقارب الساعة ↻"}</p>
            <p className="text-xs text-[var(--text-dim)]">كما تُرى من جهة المغناطيس — وجه الملف {faceIsN ? "شمالي N" : "جنوبي S"}</p>
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
            <p className="font-bold mb-1">🧠 خطوات الحل بقاعدة لنز (احفظ الترتيب):</p>
            <ol className="list-decimal pr-5 space-y-1 text-[var(--text-dim)] text-xs">
              <li>حدد اتجاه الفيض الأصلي عبر الملف: {pole === "N" ? "خطوط المجال خارجة من N ⇒ داخلة في وجه الملف ناحية اليمين" : "خطوط المجال داخلة في S ⇒ خارجة من وجه الملف ناحية الشمال"}.</li>
              <li>هل الفيض يزيد أم يقل؟ {fluxIncreasing ? "يزيد (المغناطيس يقترب)" : "يقل (المغناطيس يبتعد)"}.</li>
              <li>التيار المستحث يقاوم التغير: {fluxIncreasing ? "يعاكس الزيادة ⇒ وجه الملف يصبح مثل القطب المقترب (تنافر)" : "يقاوم النقص ⇒ وجه الملف يصبح مخالفًا للقطب المبتعد (تجاذب يعيق الابتعاد)"}.</li>
              <li>بالقاعدة اليمنى للملف: وجه {faceIsN ? "N ⇒ تيار عكس عقارب الساعة" : "S ⇒ تيار مع عقارب الساعة"} كما يُرى من جهة المغناطيس.</li>
            </ol>
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-xs text-[var(--text-dim)]">
            ⚠️ فخ امتحان: لنز بتحدد <b>الاتجاه</b> فقط، وفاراداي بيحدد <b>المقدار</b>. وسؤال «لماذا يقاوم المغناطيس حركته؟» إجابته حفظ الطاقة — الشغل المبذول في التحريك هو اللي بيتحول لطاقة كهربية.
          </div>
        </div>
      </div>

      <div className="mt-4 bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
        <p className="font-bold mb-1">💡 افتكر (الحالات الأربع):</p>
        <ul className="list-disc pr-5 space-y-1 text-[var(--text-dim)]">
          <li>N يقترب ⇒ الوجه N ↺ عكس العقارب | N يبتعد ⇒ الوجه S ↻ مع العقارب</li>
          <li>S يقترب ⇒ الوجه S ↻ مع العقارب | S يبتعد ⇒ الوجه N ↺ عكس العقارب</li>
          <li>قاعدة سريعة: «اقتراب = نفس القطب (تنافر)، ابتعاد = عكس القطب (تجاذب)» — التيار المستحث دائمًا يعادي سببه.</li>
        </ul>
      </div>
    </div>
  );
}
