"use client";

import { useState } from "react";
import Icon from "./Icon";

const MU = 4 * Math.PI * 1e-7;

export default function MagneticForceLab() {
  const [mode, setMode] = useState<"wire" | "two">("wire");
  // القوة على سلك
  const [b, setB] = useState(0.5);
  const [i, setI] = useState(5);
  const [l, setL] = useState(20); // سم
  const [theta, setTheta] = useState(90);
  // سلكين متوازيين
  const [i1, setI1] = useState(10);
  const [i2, setI2] = useState(10);
  const [d, setD] = useState(5); // سم
  const [sameDir, setSameDir] = useState(true);

  const reset = () => { setMode("wire"); setB(0.5); setI(5); setL(20); setTheta(90); setI1(10); setI2(10); setD(5); setSameDir(true); };

  // F = B I L sinθ
  const fWire = b * i * (l / 100) * Math.sin((theta * Math.PI) / 180);
  // القوة لكل وحدة أطوال بين سلكين: F/L = μ I1 I2 / 2πd
  const fPerL = (MU * i1 * i2) / (2 * Math.PI * (d / 100));

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-black mb-1 inline-flex items-center gap-1.5"><Icon name="labs" size={18} /> معمل القوة المغناطيسية</h3>
        <button onClick={reset} className="chip text-xs shrink-0">إعادة ضبط التجربة</button>
      </div>
      <p className="text-xs text-[var(--text-dim)] mb-4">القوة على سلك يمر به تيار داخل مجال، والقوة المتبادلة بين سلكين متوازيين</p>

      <div className="flex gap-2 mb-4 flex-wrap">
        <button onClick={() => setMode("wire")} className={`chip text-sm ${mode === "wire" ? "bg-[var(--accent)] text-white" : ""}`}>🧵 قوة على سلك</button>
        <button onClick={() => setMode("two")} className={`chip text-sm ${mode === "two" ? "bg-[var(--accent)] text-white" : ""}`}>🧵🧵 سلكين متوازيين</button>
      </div>

      {mode === "wire" ? (
        <div className="grid md:grid-cols-2 gap-5">
          <div className="space-y-3">
            <svg viewBox="0 0 320 150" className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-soft)]">
              {/* خطوط المجال B أفقية */}
              {[0, 1, 2].map((k) => (
                <line key={k} x1={15} y1={35 + k * 40} x2={305} y2={35 + k * 40} stroke="var(--border)" strokeWidth={1.5} strokeDasharray="6 5" markerEnd="url(#arrB)">
                  <animate attributeName="stroke-dashoffset" from="0" to={-11 * (1 + b)} dur="1.5s" repeatCount="indefinite" />
                </line>
              ))}
              <defs>
                <marker id="arrB" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                  <path d="M0,0 L8,4 L0,8 z" fill="var(--text-dim)" />
                </marker>
                <marker id="arrF" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
                  <path d="M0,0 L10,5 L0,10 z" fill="#ef4444" />
                </marker>
              </defs>
              <text x={300} y={22} fontSize="11" fill="var(--text-dim)" textAnchor="end" fontWeight="bold">B ←</text>
              {/* السلك — يتحرك بمقدار يتبع القوة */}
              <g>
                <animateTransform attributeName="transform" type="translate"
                  values={fWire === 0 ? "0 0" : `0 0;${Math.min(45, 8 + fWire * 45)} 0;0 0`}
                  dur="2.2s" repeatCount="indefinite" />
                <line x1={160} y1={20} x2={160} y2={130} stroke="#f59e0b" strokeWidth={4} />
                {/* نقاط التيار تصعد في السلك بسرعة تتبع I */}
                {[0, 1, 2].map((k) => (
                  <circle key={k} r={3.5} fill="#3b82f6">
                    <animateMotion dur={`${(61 - i) / 15}s`} repeatCount="indefinite" path="M 160 125 V 25" />
                  </circle>
                ))}
                {/* سهم القوة */}
                {fWire > 0 && (
                  <line x1={160} y1={75} x2={160 + Math.min(45, 8 + fWire * 45)} y2={75} stroke="#ef4444" strokeWidth={3} markerEnd="url(#arrF)" />
                )}
              </g>
              <text x={160} y={145} fontSize="10" fill="var(--text-dim)" textAnchor="middle">
                {fWire === 0 ? "θ=0 ⇒ لا قوة — السلك موازي للمجال" : `القوة F تدفع السلك جانبًا (فلمنج يسرى) — F = ${fWire.toExponential(2)} N`}
              </text>
            </svg>
            <div>
              <label className="flex justify-between text-sm font-bold mb-1"><span>كثافة الفيض B</span><span className="text-[var(--accent)]">{b} T</span></label>
              <input type="range" min={0.05} max={2} step={0.05} value={b} onChange={(e) => setB(+e.target.value)} />
            </div>
            <div>
              <label className="flex justify-between text-sm font-bold mb-1"><span>شدة التيار I</span><span className="text-[var(--accent)]">{i} A</span></label>
              <input type="range" min={0.5} max={20} step={0.5} value={i} onChange={(e) => setI(+e.target.value)} />
            </div>
            <div>
              <label className="flex justify-between text-sm font-bold mb-1"><span>طول السلك L</span><span className="text-[var(--accent)]">{l} سم</span></label>
              <input type="range" min={5} max={100} step={5} value={l} onChange={(e) => setL(+e.target.value)} />
            </div>
            <div>
              <label className="flex justify-between text-sm font-bold mb-1"><span>الزاوية θ بين السلك والمجال</span><span className="text-[var(--accent)]">{theta}°</span></label>
              <input type="range" min={0} max={90} step={5} value={theta} onChange={(e) => setTheta(+e.target.value)} />
            </div>
          </div>
          <div className="space-y-3">
            <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
              <p className="text-xs text-[var(--text-dim)]">القوة المغناطيسية F</p>
              <p className="text-2xl font-black grad-text">{fWire.toFixed(4)} N</p>
              <p className="text-xs text-[var(--text-dim)]">الاتجاه بقاعدة فلمنج لليد اليسرى {theta === 0 ? "— القوة صفر عند التوازي!" : "— عمودية على المستوى"}</p>
            </div>
            <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
              <p className="font-bold mb-1">📐 F = B I L sinθ</p>
              <p>= {b} × {i} × {(l / 100).toFixed(2)} × sin({theta}°)</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-5">
          <div className="space-y-3">
            <div>
              <label className="flex justify-between text-sm font-bold mb-1"><span>تيار السلك الأول I₁</span><span className="text-[var(--accent)]">{i1} A</span></label>
              <input type="range" min={1} max={50} step={1} value={i1} onChange={(e) => setI1(+e.target.value)} />
            </div>
            <div>
              <label className="flex justify-between text-sm font-bold mb-1"><span>تيار السلك التاني I₂</span><span className="text-[var(--accent)]">{i2} A</span></label>
              <input type="range" min={1} max={50} step={1} value={i2} onChange={(e) => setI2(+e.target.value)} />
            </div>
            <div>
              <label className="flex justify-between text-sm font-bold mb-1"><span>المسافة بين السلكين d</span><span className="text-[var(--accent)]">{d} سم</span></label>
              <input type="range" min={1} max={50} step={1} value={d} onChange={(e) => setD(+e.target.value)} />
            </div>
            <div className="flex gap-2">
              <button onClick={() => setSameDir(true)} className={`chip text-sm ${sameDir ? "bg-[var(--accent)] text-white" : ""}`}>⬆️⬆️ نفس الاتجاه</button>
              <button onClick={() => setSameDir(false)} className={`chip text-sm ${!sameDir ? "bg-[var(--accent)] text-white" : ""}`}>⬆️⬇️ عكس بعض</button>
            </div>
          </div>
          <div className="space-y-3">
            <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
              <p className="text-xs text-[var(--text-dim)]">القوة لكل متر طول F/L</p>
              <p className="text-2xl font-black grad-text">{fPerL.toExponential(3)} N/m</p>
              <p className="text-xs font-bold mt-1">{sameDir ? "🤝 قوة تجاذب — التياران في نفس الاتجاه" : "↔️ قوة تنافر — التياران في اتجاهين متعاكسين"}</p>
            </div>
            <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
              <p className="font-bold mb-1">📐 F/L = μ I₁ I₂ / 2πd</p>
              <p>= (4π×10⁻⁷ × {i1} × {i2}) / (2π × {(d / 100).toFixed(2)})</p>
              <p className="text-xs mt-1 text-[var(--text-dim)]">= 2×10⁻⁷ × {i1} × {i2} / {(d / 100).toFixed(2)}</p>
            </div>
          </div>
        </div>
      )}

      <div className="mt-4 bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
        <p className="font-bold mb-1">💡 افتكر:</p>
        <ul className="list-disc pr-5 space-y-1 text-[var(--text-dim)]">
          <li>القوة على السلك أكبر ما يكون عند θ=90° (sin=1) وصفر عند التوازي θ=0° — جرب حرك الزاوية.</li>
          <li>بين سلكين: نفس الاتجاه تجاذب، عكس بعض تنافر — عكس الكهربية الساكنة!</li>
          <li>مثال محلول: سلك طوله 30 سم يمر به 4 أمبير عموديًا على مجال 0.2 تسلا ⇒ F = 0.2 × 4 × 0.3 = 0.24 نيوتن.</li>
        </ul>
      </div>
    </div>
  );
}
