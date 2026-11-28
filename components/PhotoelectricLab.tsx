"use client";

import { useState } from "react";

const H = 6.626e-34;
const C = 3e8;
const E_CHARGE = 1.6e-19;

const METALS = [
  { name: "سيزيوم", workFn: 2.14 }, // eV
  { name: "بوتاسيوم", workFn: 2.29 },
  { name: "صوديوم", workFn: 2.36 },
  { name: "زنك", workFn: 4.31 },
  { name: "نحاس", workFn: 4.7 },
];

export default function PhotoelectricLab() {
  const [metal, setMetal] = useState(0);
  const [lambda, setLambda] = useState(400); // نانومتر
  const [intensity, setIntensity] = useState(50); // شدة الضوء %

  const reset = () => { setMetal(0); setLambda(400); setIntensity(50); };

  const photonE = (H * C) / (lambda * 1e-9) / E_CHARGE; // طاقة الفوتون بالـ eV
  const phi = METALS[metal].workFn;
  const emitted = photonE >= phi;
  const keMax = emitted ? photonE - phi : 0;
  const vs = keMax; // جهد القطع بالفولت = KE بالـ eV عدديًا
  const f0 = (phi * E_CHARGE) / H; // تردد العتبة
  const lambda0 = (C / f0) * 1e9; // طول موجة العتبة نانومتر

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-black mb-1">💡 معمل الظاهرة الكهروضوئية</h3>
        <button onClick={reset} className="chip text-xs shrink-0">🔄 إعادة ضبط التجربة</button>
      </div>
      <p className="text-xs text-[var(--text-dim)] mb-4">سلّط ضوء على سطح فلز وشوف هل هينبعث إلكترونات ولا لأ — معادلة أينشتين: hf = φ + KE<sub>max</sub></p>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="space-y-3">
          <div>
            <label className="text-sm font-bold mb-2 block">الفلز (دالة الشغل φ)</label>
            <div className="flex gap-2 flex-wrap">
              {METALS.map((m, idx) => (
                <button key={m.name} onClick={() => setMetal(idx)} className={`chip text-sm ${metal === idx ? "bg-[var(--accent)] text-white" : ""}`}>{m.name} ({m.workFn} eV)</button>
              ))}
            </div>
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>طول موجة الضوء الساقط λ</span><span className="text-[var(--accent)]">{lambda} nm</span></label>
            <input type="range" min={100} max={800} step={10} value={lambda} onChange={(e) => setLambda(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>شدة الضوء</span><span className="text-[var(--accent)]">{intensity}%</span></label>
            <input type="range" min={10} max={100} step={10} value={intensity} onChange={(e) => setIntensity(+e.target.value)} />
          </div>
        </div>

        <div className="space-y-3">
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">طاقة الفوتون E = hc/λ</p>
            <p className="text-2xl font-black grad-text" dir="ltr">{photonE.toFixed(2)} eV</p>
            <p className="text-xs text-[var(--text-dim)]">عتبة {METALS[metal].name}: λ₀ = {lambda0.toFixed(0)} nm (f₀ = {f0.toExponential(2)} Hz)</p>
          </div>
          <div className={`rounded-xl p-3 border ${emitted ? "bg-[var(--bg-soft)] border-[var(--border)]" : "bg-red-950/30 border-red-800"}`}>
            <p className="text-xs text-[var(--text-dim)]">النتيجة</p>
            {emitted ? (
              <>
                <p className="text-lg font-black text-green-400">✅ انبعاث فوتوإلكترونات</p>
                <p className="text-sm mt-1" dir="ltr">KE<sub>max</sub> = {keMax.toFixed(2)} eV — جهد القطع V<sub>s</sub> = {vs.toFixed(2)} V</p>
                <p className="text-xs text-[var(--text-dim)] mt-1">عدد الإلكترونات المنبعثة يتناسب مع الشدة ({intensity}%)، لكن طاقتها الحركية لا تتأثر بها أبدًا ⚠️</p>
              </>
            ) : (
              <>
                <p className="text-lg font-black text-red-400">❌ لا انبعاث — طاقة الفوتون أقل من دالة الشغل</p>
                <p className="text-xs text-[var(--text-dim)] mt-1">مهما زودت شدة الضوء مش هيحصل انبعاث — الحل: طول موجة أصغر من {lambda0.toFixed(0)} nm</p>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="mt-4 bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
        <p className="font-bold mb-1">💡 افتكر:</p>
        <ul className="list-disc pr-5 space-y-1 text-[var(--text-dim)]">
          <li>الانبعاث فوري ولا يحدث إلا لو تردد الفوتون ≥ تردد العتبة — وده اللي عجزت النظرية الموجية تفسره.</li>
          <li>KE<sub>max</sub> تعتمد على التردد فقط، وعدد الإلكترونات يعتمد على الشدة فقط — أهم مصيدتين في الامتحان.</li>
          <li>جهد القطع: أقل جهد سالب يوقف أسرع إلكترون — eV<sub>s</sub> = KE<sub>max</sub>.</li>
          <li>مثال محلول: ضوء 300nm على صوديوم (φ=2.36eV) ⇒ E=4.14eV، KE<sub>max</sub>=1.78eV، V<sub>s</sub>=1.78V.</li>
        </ul>
      </div>
    </div>
  );
}
