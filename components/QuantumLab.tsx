"use client";

import { useState } from "react";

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
        <h3 className="font-black mb-1">⚛️ معمل الكم: كومتون ودي برولي والجسم الأسود</h3>
        <button onClick={reset} className="chip text-xs shrink-0">🔄 إعادة ضبط التجربة</button>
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
