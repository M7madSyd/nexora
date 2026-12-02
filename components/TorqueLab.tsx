"use client";

import { useState } from "react";
import Icon from "./Icon";

export default function TorqueLab() {
  const [n, setN] = useState(100);
  const [b, setB] = useState(0.4);
  const [i, setI] = useState(2);
  const [a, setA] = useState(200); // سم² مساحة الملف
  const [theta, setTheta] = useState(90); // الزاوية بين مستوى الملف والمجال

  const reset = () => { setN(100); setB(0.4); setI(2); setA(200); setTheta(90); };

  // عزم الازدواج: τ = N B I A sinθ  (θ بين عمودي الملف/المستوى حسب الصيغة — نستخدم sinθ حيث θ بين مستوى الملف والمجال)
  const aM = a / 10000;
  const tau = n * b * i * aM * Math.sin((theta * Math.PI) / 180);

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-black mb-1 inline-flex items-center gap-1.5"><Icon name="labs" size={18} /> معمل عزم الازدواج على ملف</h3>
        <button onClick={reset} className="chip text-xs shrink-0">إعادة ضبط التجربة</button>
      </div>
      <p className="text-xs text-[var(--text-dim)] mb-4">ملف يمر به تيار داخل مجال مغناطيسي بيتأثر بعزم ازدواج يدوّره — ده مبدأ الجلفانومتر والموتور</p>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="space-y-3">
          <svg viewBox="0 0 320 160" className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-soft)]">
            {/* خطوط المجال */}
            {[0, 1, 2, 3].map((k) => (
              <line key={k} x1={15} y1={30 + k * 32} x2={305} y2={30 + k * 32} stroke="var(--border)" strokeWidth={1.2} strokeDasharray="5 5">
                <animate attributeName="stroke-dashoffset" from="0" to="-10" dur={`${(11 - b * 10) / 2}s`} repeatCount="indefinite" />
              </line>
            ))}
            <text x={300} y={20} fontSize="10" fill="var(--text-dim)" textAnchor="end" fontWeight="bold">B ←</text>
            {/* الملف مائل بزاوية θ مع المجال */}
            <g transform={`rotate(${-theta + 90} 160 80)`}>
              <rect x={110} y={55} width={100} height={50} rx={6} fill="none" stroke="#f59e0b" strokeWidth={3.5} />
              {/* قوة على الجانبين */}
              <line x1={110} y1={80} x2={110} y2={80 - Math.min(30, tau * 60)} stroke="#22c55e" strokeWidth={3} markerEnd="url(#arrT)" />
              <line x1={210} y1={80} x2={210} y2={80 + Math.min(30, tau * 60)} stroke="#22c55e" strokeWidth={3} markerEnd="url(#arrT)" />
            </g>
            <defs>
              <marker id="arrT" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <path d="M0,0 L8,4 L0,8 z" fill="#22c55e" />
              </marker>
            </defs>
            <circle cx={160} cy={80} r={3.5} fill="var(--text)" />
            <text x={160} y={150} fontSize="10" fill="var(--text-dim)" textAnchor="middle">
              θ = {theta}° ⇒ τ = {tau.toExponential(2)} N·m {theta === 0 ? "(لا عزم — الملف موازي المجال)" : ""}
            </text>
          </svg>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>عدد اللفات N</span><span className="text-[var(--accent)]">{n}</span></label>
            <input type="range" min={1} max={500} step={1} value={n} onChange={(e) => setN(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>كثافة الفيض B</span><span className="text-[var(--accent)]">{b} T</span></label>
            <input type="range" min={0.05} max={1} step={0.05} value={b} onChange={(e) => setB(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>شدة التيار I</span><span className="text-[var(--accent)]">{i} A</span></label>
            <input type="range" min={0.1} max={10} step={0.1} value={i} onChange={(e) => setI(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>مساحة الملف A</span><span className="text-[var(--accent)]">{a} سم²</span></label>
            <input type="range" min={50} max={1000} step={50} value={a} onChange={(e) => setA(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>زاوية مستوى الملف مع المجال θ</span><span className="text-[var(--accent)]">{theta}°</span></label>
            <input type="range" min={0} max={90} step={5} value={theta} onChange={(e) => setTheta(+e.target.value)} />
          </div>
        </div>

        <div className="space-y-3">
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">عزم الازدواج τ</p>
            <p className="text-2xl font-black grad-text" dir="ltr">{tau.toFixed(4)} N·m</p>
            <p className="text-xs text-[var(--text-dim)]">{theta === 90 ? "أقصى عزم — المستوى عمودي على... (sin90=1)" : theta === 0 ? "العزم صفر — وضع الاتزان" : "العزم يقل كل ما تقترب من 0°"}</p>
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm" dir="ltr">
            <p className="font-bold mb-1">📐 τ = N B I A sinθ</p>
            <p>= {n} × {b} × {i} × {aM} × sin({theta}°)</p>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
        <p className="font-bold mb-1">💡 افتكر:</p>
        <ul className="list-disc pr-5 space-y-1 text-[var(--text-dim)]">
          <li>العزم أكبر ما يكون عند θ=90° وصفر عند θ=0° (وضع الاتزان المستقر).</li>
          <li>في الجلفانومتر: العزم المغناطيسي بيقاومه عزم نابض حلزوني، والزاوية اللي بيقف عندها المؤشر بتدل على شدة التيار.</li>
          <li>⚠️ حوّل سم² لـ م² (÷ 10000) قبل التعويض.</li>
          <li>مثال محلول: ملف 50 لفة مساحته 400 سم² يمر به 3A في مجال 0.5T عموديًا ⇒ τ = 50×0.5×3×0.04 = 3 نيوتن.متر.</li>
        </ul>
      </div>
    </div>
  );
}
