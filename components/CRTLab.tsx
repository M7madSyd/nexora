"use client";

import { useState } from "react";
import Icon from "./Icon";

const ME = 9.11e-31;
const E_CHARGE = 1.6e-19;

export default function CRTLab() {
  const [vAcc, setVAcc] = useState(5000); // جهد التسريع بالفولت
  const [vDefl, setVDefl] = useState(100); // جهد الانحراف

  const reset = () => { setVAcc(5000); setVDefl(100); };

  // طاقة حركة الإلكترون = eV ⇒ v = √(2eV/m)
  const vElectron = Math.sqrt((2 * E_CHARGE * vAcc) / ME);
  const ke = E_CHARGE * vAcc; // جول
  const keEV = vAcc; // بالـ eV يساوي جهد التسريع عدديًا

  // رسم مبسط لأنبوبة الأشعة المهبطية
  const W = 560, H = 200;
  const screenX = W - 40, gunX = 40;
  // الانحراف يتناسب مع vDefl/vAcc (تقريب صفري تعليمي)
  const bend = Math.min((vDefl / vAcc) * 400, 70);
  const midX = (gunX + screenX) / 2;

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-black mb-1 inline-flex items-center gap-1.5"><Icon name="labs" size={18} /> معمل أنبوبة الأشعة المهبطية (CRT)</h3>
        <button onClick={reset} className="chip text-xs shrink-0">إعادة ضبط التجربة</button>
      </div>
      <p className="text-xs text-[var(--text-dim)] mb-4">مسدس إلكتروني + لوحا انحراف + شاشة فلورسنتية — أساس أجهزة التلفزيون القديمة والأوسيلوسكوب</p>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="space-y-3">
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>جهد التسريع بين المهبط والمصعد</span><span className="text-[var(--accent)]">{vAcc} V</span></label>
            <input type="range" min={500} max={30000} step={500} value={vAcc} onChange={(e) => setVAcc(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>جهد لوحي الانحراف</span><span className="text-[var(--accent)]">{vDefl} V</span></label>
            <input type="range" min={0} max={500} step={10} value={vDefl} onChange={(e) => setVDefl(+e.target.value)} />
          </div>
        </div>

        <div className="space-y-3">
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">سرعة الإلكترون v = √(2eV/m)</p>
            <p className="text-2xl font-black grad-text" dir="ltr">{vElectron.toExponential(3)} م/ث</p>
            <p className="text-xs text-[var(--text-dim)]" dir="ltr">≈ {(vElectron / 3e8 * 100).toFixed(1)}% من سرعة الضوء</p>
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">طاقة حركة الإلكترون</p>
            <p className="text-lg font-black" dir="ltr">{ke.toExponential(3)} J = {keEV} eV</p>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ direction: "ltr" }}>
          <rect x="10" y="10" width={W - 20} height={H - 20} rx="40" fill="none" stroke="var(--border)" strokeWidth="2" />
          <rect x={gunX - 20} y={H / 2 - 25} width="20" height="50" fill="var(--border)" rx="3" />
          <rect x={midX - 30} y={H / 2 - 45} width="60" height="8" fill="var(--border)" rx="2" />
          <rect x={midX - 30} y={H / 2 + 37} width="60" height="8" fill="var(--border)" rx="2" />
          <path d={`M ${gunX} ${H / 2} L ${midX} ${H / 2} L ${screenX} ${H / 2 - bend}`} fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeDasharray="6 4">
            <animate attributeName="stroke-dashoffset" from="0" to="-20" dur={`${(11000 - vAcc) / 5000}s`} repeatCount="indefinite" />
          </path>
          <circle cx={screenX} cy={H / 2 - bend} r="7" fill="var(--accent)">
            <animate attributeName="r" values="7;9;7" dur="0.9s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="1;0.6;1" dur="0.9s" repeatCount="indefinite" />
          </circle>
          <rect x={screenX + 4} y="20" width="6" height={H - 40} fill="var(--border)" rx="3" />
        </svg>
        <p className="text-xs text-[var(--text-dim)] mt-1">البقعة المضيئة على الشاشة بتتحرك مع جهد الانحراف (تصوير تقريبي)</p>
      </div>

      <div className="mt-4 bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
        <p className="font-bold mb-1">💡 افتكر:</p>
        <ul className="list-disc pr-5 space-y-1 text-[var(--text-dim)]">
          <li>الإلكترونات بتنبعث من المهبط الساخن وتتسارع بجهد عالي ناحية المصعد: eV = ½mv².</li>
          <li>لوحا الانحراف الرأسي والأفقي بيتحكموا في مكان البقعة — الرسم على الشاشة عبارة عن مسح سريع جدًا.</li>
          <li>الشاشة مكسوة بمادة فلورسنتية تتوهج عند سقوط الإلكترونات عليها.</li>
          <li>مثال محلول: جهد تسريع 10kV ⇒ v = √(2×1.6×10⁻¹⁹×10⁴/9.11×10⁻³¹) ≈ 5.9×10⁷ م/ث.</li>
        </ul>
      </div>
    </div>
  );
}
