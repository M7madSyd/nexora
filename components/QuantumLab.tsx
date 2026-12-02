"use client";

import { useState } from "react";
import Icon from "./Icon";

const H = 6.626e-34;
const C = 3e8;
const ME = 9.11e-31;
const MP = 1.67e-27;
const E_CHARGE = 1.6e-19;

export default function QuantumLab() {
  const [mode, setMode] = useState<"compton" | "debroglie" | "blackbody">("compton");
  // كومتون
  const [theta, setTheta] = useState(90);
  // دي برولي
  const [particle, setParticle] = useState<"e" | "p" | "bullet">("e");
  const [speed, setSpeed] = useState(1e6);
  // الجسم الأسود
  const [temp, setTemp] = useState(3000);

  const reset = () => { setMode("compton"); setTheta(90); setParticle("e"); setSpeed(1e6); setTemp(3000); };

  // كومتون: Δλ = (h/mₑc)(1 − cosθ) — h/mc = 0.02426 أنجستروم
  const comptonShift = (H / (ME * C)) * (1 - Math.cos((theta * Math.PI) / 180)) * 1e10; // بالأنجستروم

  // دي برولي: λ = h/mv
  const masses = { e: ME, p: MP, bullet: 0.01 };
  const names = { e: "إلكترون", p: "بروتون", bullet: "طلقة (10 جم)" };
  const dbLambda = H / (masses[particle] * speed);

  // الجسم الأسود: قانون فيين λmax = b/T ، b = 2.898×10⁻³ م.ك
  const lambdaMax = (2.898e-3 / temp) * 1e9; // نانومتر
  const region = lambdaMax < 400 ? "فوق بنفسجي 💜" : lambdaMax < 700 ? "مرئي 🌈" : "تحت أحمر ♨️";

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-black mb-1 inline-flex items-center gap-1.5"><Icon name="labs" size={18} /> ️ معمل الكم: كومتون ودي برولي والجسم الأسود</h3>
        <button onClick={reset} className="chip text-xs shrink-0">إعادة ضبط التجربة</button>
      </div>
      <p className="text-xs text-[var(--text-dim)] mb-4">ثلاث ظواهر أسست للفيزياء الحديثة في صفحة واحدة</p>

      <div className="flex gap-2 mb-4 flex-wrap">
        <button onClick={() => setMode("compton")} className={`chip text-sm ${mode === "compton" ? "bg-[var(--accent)] text-white" : ""}`}>💥 ظاهرة كومتون</button>
        <button onClick={() => setMode("debroglie")} className={`chip text-sm ${mode === "debroglie" ? "bg-[var(--accent)] text-white" : ""}`}>🌊 دي برولي</button>
        <button onClick={() => setMode("blackbody")} className={`chip text-sm ${mode === "blackbody" ? "bg-[var(--accent)] text-white" : ""}`}>⚫ الجسم الأسود</button>
      </div>

      {mode === "compton" && (
        <div className="grid md:grid-cols-2 gap-5">
          <div className="space-y-3">
            <svg viewBox="0 0 320 140" className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-soft)]">
              {(() => {
                const wave = (y0: number, s: number, x1: number, x2: number) => {
                  let d = "";
                  for (let x = x1; x <= x2; x += 3) d += (x === x1 ? "M" : "L") + x + " " + (y0 - 7 * Math.sin((x - x1) / s)).toFixed(1) + " ";
                  return d;
                };
                const rad = (theta * Math.PI) / 180;
                return (<>
                  <path d={wave(45, 5, 15, 140)} fill="none" stroke="#f59e0b" strokeWidth={2}>
                    <animate attributeName="stroke-dashoffset" from="0" to="-20" dur="1s" repeatCount="indefinite" />
                  </path>
                  <text x={70} y={28} fontSize="9" fill="#f59e0b">فوتون X وارد (λ)</text>
                  <circle cx={160} cy={45} r={9} fill="#3b82f6" />
                  <text x={160} y={49} fontSize="9" fill="#fff" textAnchor="middle" fontWeight="bold">e</text>
                  <g transform={`rotate(${-theta} 160 45)`}>
                    <path d={wave(45, 5 * (1 + comptonShift / 0.02), 169, 300)} fill="none" stroke="#a855f7" strokeWidth={2} />
                  </g>
                  <text x={240} y={theta > 90 ? 120 : 25} fontSize="9" fill="#a855f7">فوتون مبعثر (λ′ أكبر)</text>
                  <path d={`M 160 45 L 210 45`} stroke="var(--border)" strokeDasharray="3 3" />
                  <text x={185} y={62} fontSize="10" fill="var(--text-dim)">θ={theta}°</text>
                  <circle r={3.5} fill="#3b82f6">
                    <animateMotion dur="1.4s" repeatCount="indefinite" path="M 160 45 l -40 25" />
                    <animate attributeName="opacity" values="1;0" dur="1.4s" repeatCount="indefinite" />
                  </circle>
                </>);
              })()}
            </svg>
            <div>
              <label className="flex justify-between text-sm font-bold mb-1"><span>زاوية التشتت θ</span><span className="text-[var(--accent)]">{theta}°</span></label>
              <input type="range" min={0} max={180} step={5} value={theta} onChange={(e) => setTheta(+e.target.value)} />
            </div>
          </div>
          <div className="space-y-3">
            <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
              <p className="text-xs text-[var(--text-dim)]">الإزاحة الموجية Δλ = (h/mₑc)(1−cosθ)</p>
              <p className="text-2xl font-black grad-text" dir="ltr">{comptonShift.toFixed(4)} Å</p>
              <p className="text-xs text-[var(--text-dim)]">h/mₑc = 0.02426 Å — أقصى إزاحة عند 180° (ضعف المقدار)</p>
            </div>
          </div>
        </div>
      )}

      {mode === "debroglie" && (
        <div className="grid md:grid-cols-2 gap-5">
          <div className="space-y-3">
            <svg viewBox="0 0 320 110" className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-soft)]">
              {(() => {
                const s = Math.max(2, Math.min(28, 4 + Math.log10(dbLambda / 1e-15) * 4));
                let d = "";
                for (let x = 15; x <= 305; x += 3) d += (x === 15 ? "M" : "L") + x + " " + (50 - 22 * Math.sin((x - 15) / s)).toFixed(1) + " ";
                return (<>
                  <path d={d} fill="none" stroke="#22c55e" strokeWidth={2}>
                    <animate attributeName="stroke-dashoffset" from="0" to="-24" dur="1.2s" repeatCount="indefinite" />
                  </path>
                  <circle r={6} fill="#3b82f6">
                    <animateMotion dur="2s" repeatCount="indefinite" path="M 25 50 H 295" />
                  </circle>
                </>);
              })()}
              <text x={160} y={100} fontSize="10" fill="var(--text-dim)" textAnchor="middle">موجة دي برولي المصاحبة — تباعد القمم يتبع λ (تقريب توضيحي بمقياس لوغاريتمي)</text>
            </svg>
            <div className="flex gap-2 flex-wrap">
              {(["e", "p", "bullet"] as const).map((p) => (
                <button key={p} onClick={() => setParticle(p)} className={`chip text-sm ${particle === p ? "bg-[var(--accent)] text-white" : ""}`}>{names[p]}</button>
              ))}
            </div>
            <div>
              <label className="flex justify-between text-sm font-bold mb-1"><span>السرعة v</span><span className="text-[var(--accent)]" dir="ltr">{speed.toExponential(1)} م/ث</span></label>
              <input type="range" min={4} max={7.5} step={0.1} value={Math.log10(speed)} onChange={(e) => setSpeed(Math.pow(10, +e.target.value))} />
            </div>
          </div>
          <div className="space-y-3">
            <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
              <p className="text-xs text-[var(--text-dim)]">طول موجة دي برولي λ = h/mv</p>
              <p className="text-2xl font-black grad-text" dir="ltr">{dbLambda.toExponential(3)} m</p>
              <p className="text-xs text-[var(--text-dim)]">{particle === "bullet" ? "صغيرة جدًا لا يمكن قياسها — عشان كده الطبيعة الموجية مش بتظهر في حياتنا اليومية" : "قابلة للقياس — أساس الميكروسكوب الإلكتروني"}</p>
            </div>
          </div>
        </div>
      )}

      {mode === "blackbody" && (
        <div className="grid md:grid-cols-2 gap-5">
          <div className="space-y-3">
            <svg viewBox="0 0 320 150" className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-soft)]">
              {(() => {
                let d = "";
                for (let k = 0; k <= 60; k++) {
                  const x = 20 + (k / 60) * 280;
                  const rel = (k / 60) * 4 + 0.12;
                  const yv = Math.pow(rel, 3) / (Math.exp(rel) - 1);
                  const y = 135 - Math.min(115, yv * 700);
                  d += (k === 0 ? "M" : "L") + x.toFixed(1) + " " + y.toFixed(1) + " ";
                }
                const px = 20 + Math.min(1, Math.max(0, (lambdaMax - 100) / 1400)) * 280;
                return (<>
                  <path d={d} fill="none" stroke="#ef4444" strokeWidth={2.5} />
                  <line x1={px} y1={135} x2={px} y2={30} stroke="#f59e0b" strokeWidth={2} strokeDasharray="5 4">
                    <animate attributeName="opacity" values="1;0.4;1" dur="1.2s" repeatCount="indefinite" />
                  </line>
                  <text x={px} y={24} fontSize="9" fill="#f59e0b" textAnchor="middle" fontWeight="bold">λmax={lambdaMax.toFixed(0)}nm</text>
                  <line x1={20} y1={135} x2={305} y2={135} stroke="var(--border)" strokeWidth={1.5} />
                  <text x={290} y={147} fontSize="9" fill="var(--text-dim)" textAnchor="end">λ ←</text>
                </>);
              })()}
            </svg>
            <div>
              <label className="flex justify-between text-sm font-bold mb-1"><span>درجة حرارة الجسم T</span><span className="text-[var(--accent)]">{temp} K</span></label>
              <input type="range" min={500} max={10000} step={100} value={temp} onChange={(e) => setTemp(+e.target.value)} />
            </div>
          </div>
          <div className="space-y-3">
            <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
              <p className="text-xs text-[var(--text-dim)]">قمة منحنى بلانك (قانون فيين) λ<sub>max</sub> = b/T</p>
              <p className="text-2xl font-black grad-text" dir="ltr">{lambdaMax.toFixed(0)} nm</p>
              <p className="text-xs text-[var(--text-dim)]">النطاق: {region}</p>
            </div>
          </div>
        </div>
      )}

      <div className="mt-4 bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
        <p className="font-bold mb-1">💡 افتكر:</p>
        <ul className="list-disc pr-5 space-y-1 text-[var(--text-dim)]">
          <li>كومتون: أشعة X بتتشتت على إلكترون حر ويزيد طولها الموجي — دليل مباشر على الطبيعة الجسيمية للضوء.</li>
          <li>دي برولي: كل جسم متحرك له موجة مصاحبة λ=h/mv — والإلكترون المسرّع بجهد V له λ = h/√(2meV).</li>
          <li>الجسم الأسود: كل ما تسخن، القمة تتحرك للموجات الأقصر (فيين) — والشمس (5800K) قمتها في المرئي عشان كده عينينا اتطورت عليه.</li>
          <li>مثال محلول: إلكترون بسرعة 10⁶ م/ث ⇒ λ = 6.626×10⁻³⁴/(9.11×10⁻³¹×10⁶) ≈ 0.73 نانومتر.</li>
        </ul>
      </div>
    </div>
  );
}
