"use client";

import { useState } from "react";
import Icon from "./Icon";
import FieldLines from "./FieldLines";

export default function FaradayLab() {
  const [n, setN] = useState(200);
  const [b1, setB1] = useState(0.1);
  const [b2, setB2] = useState(0.5);
  const [a, setA] = useState(300); // سم²
  const [dt, setDt] = useState(2); // ثانية
  const [theta, setTheta] = useState(0); // الزاوية بين المجال والعمودي على المستوى

  const reset = () => { setN(200); setB1(0.1); setB2(0.5); setA(300); setDt(2); setTheta(0); };

  // الفيض: Φ = B A cosθ | emf المتوسطة = −N ΔΦ/Δt
  const aM = a / 10000;
  const phi1 = b1 * aM * Math.cos((theta * Math.PI) / 180);
  const phi2 = b2 * aM * Math.cos((theta * Math.PI) / 180);
  const emf = Math.abs((n * (phi2 - phi1)) / dt);
  const increasing = b2 > b1;

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-black mb-1 inline-flex items-center gap-1.5"><Icon name="labs" size={18} /> معمل فاراداي والفيض المغناطيسي</h3>
        <button onClick={reset} className="chip text-xs shrink-0">إعادة ضبط التجربة</button>
      </div>
      <p className="text-xs text-[var(--text-dim)] mb-4">غيّر المجال المار في ملف واحسب القوة الدافعة المستحثة — جوهر الحث الكهرومغناطيسي</p>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="space-y-3">
          <svg viewBox="0 0 320 150" className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-soft)]">
            {/* مغناطيس + خطوط فيضه المارّة في الملف — الكثافة تتبع المجال */}
            <rect x={28} y={49} width={37} height={60} rx={4} fill="#3b82f6" />
            <text x={46} y={85} fontSize="13" fill="#fff" textAnchor="middle" fontWeight="bold">S</text>
            <rect x={65} y={49} width={37} height={60} rx={4} fill="#ef4444" />
            <text x={83} y={85} fontSize="13" fill="#fff" textAnchor="middle" fontWeight="bold">N</text>
            <FieldLines kind="magnet" strength={Math.min(1, Math.max(b1, b2))} direction={1} cx={65} cy={79} scale={0.5} span={200} />
            {/* الملف */}
            {[0, 1, 2, 3].map((k) => (
              <ellipse key={k} cx={140 + k * 14} cy={79} rx={8} ry={52} fill="none" stroke="#b45309" strokeWidth={2.5} />
            ))}
            {/* مقياس الفيض: شريط يتغير طوله من Φ1 لـ Φ2 خلال Δt */}
            <rect x={20} y={136} width={280} height={1} fill="none" />
            <text x={20} y={18} fontSize="9" fill="var(--text-dim)">الفيض Φ خلال الملف:</text>
            <rect x={120} y={10} height={8} fill="#22c55e" rx={3}>
              <animate attributeName="width" values={`${Math.min(180, Math.abs(phi1) * 400)};${Math.min(180, Math.abs(phi2) * 400)}`} dur={`${dt}s`} repeatCount="indefinite" />
            </rect>
            <text x={305} y={18} fontSize="9" fill="var(--text-dim)" textAnchor="end">Φ₁→Φ₂</text>
            {emf > 0 && (
              <text x={160} y={130} fontSize="12" fill="#22c55e" textAnchor="middle" fontWeight="bold">
                emf مستحثة = {emf.toFixed(2)} V
                <animate attributeName="opacity" values="1;0.4;1" dur="1s" repeatCount="indefinite" />
              </text>
            )}
            {emf === 0 && (
              <text x={160} y={130} fontSize="11" fill="var(--text-dim)" textAnchor="middle">لا تغير في الفيض ⇒ emf = 0</text>
            )}
          </svg>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>عدد اللفات N</span><span className="text-[var(--accent)]">{n}</span></label>
            <input type="range" min={1} max={1000} step={1} value={n} onChange={(e) => setN(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>المجال الابتدائي B₁</span><span className="text-[var(--accent)]">{b1} T</span></label>
            <input type="range" min={0} max={1} step={0.05} value={b1} onChange={(e) => setB1(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>المجال النهائي B₂</span><span className="text-[var(--accent)]">{b2} T</span></label>
            <input type="range" min={0} max={1} step={0.05} value={b2} onChange={(e) => setB2(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>مساحة الملف A</span><span className="text-[var(--accent)]">{a} سم²</span></label>
            <input type="range" min={50} max={1000} step={50} value={a} onChange={(e) => setA(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>زمن التغير Δt</span><span className="text-[var(--accent)]">{dt} ث</span></label>
            <input type="range" min={0.1} max={10} step={0.1} value={dt} onChange={(e) => setDt(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>الزاوية θ (المجال مع العمودي على المستوى)</span><span className="text-[var(--accent)]">{theta}°</span></label>
            <input type="range" min={0} max={90} step={5} value={theta} onChange={(e) => setTheta(+e.target.value)} />
          </div>
        </div>

        <div className="space-y-3">
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">الفيض الابتدائي Φ₁</p>
            <p className="text-lg font-black">{phi1.toExponential(3)} Wb</p>
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">الفيض النهائي Φ₂</p>
            <p className="text-lg font-black">{phi2.toExponential(3)} Wb</p>
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">الق.د.ك المستحثة (متوسطة) |emf|</p>
            <p className="text-2xl font-black grad-text">{emf.toFixed(3)} V</p>
            <p className="text-xs text-[var(--text-dim)]">{b1 === b2 ? "لا تغير في الفيض ⇒ لا يوجد حث" : increasing ? "الفيض يزيد ⇒ التيار المستحث يعاكس الزيادة (قاعدة لنز)" : "الفيض يقل ⇒ التيار المستحث يقاوم النقص"}</p>
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
            <p className="font-bold mb-1">📐 emf = −N ΔΦ/Δt ، Φ = B A cosθ</p>
            <p>= {n} × ({phi2.toExponential(2)} − {phi1.toExponential(2)}) / {dt}</p>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
        <p className="font-bold mb-1">💡 افتكر:</p>
        <ul className="list-disc pr-5 space-y-1 text-[var(--text-dim)]">
          <li>الحث يحدث فقط عند تغير الفيض: مجال ثابت مهما كبر ⇒ emf صفر. جرب خلّي B₁ = B₂.</li>
          <li>كل ما التغير يحصل أسرع (Δt أصغر) القوة الدافعة تكبر.</li>
          <li>إشارة السالب في القانون هي قاعدة لنز: التأثير المستحث يعاكس السبب.</li>
          <li>⚠️ θ هنا بين المجال والعمودي على مستوى الملف (مستوى الملف موازي للمجال ⇒ cos90 = صفر).</li>
          <li>مثال محلول: ملف 100 لفة مساحته 500 سم²، تغير المجال من 0.2 لـ 0.8 تسلا في 0.5 ث ⇒ emf = 100×(0.6×0.05)/0.5 = 6 فولت.</li>
        </ul>
      </div>
    </div>
  );
}
