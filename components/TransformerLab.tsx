"use client";

import { useState } from "react";
import Icon from "./Icon";

export default function TransformerLab() {
  const [vp, setVp] = useState(220);
  const [np, setNp] = useState(1000);
  const [ns, setNs] = useState(100);
  const [ip, setIp] = useState(2);
  const [eff, setEff] = useState(100); // كفاءة %

  const reset = () => { setVp(220); setNp(1000); setNs(100); setIp(2); setEff(100); };

  // المحول المثالي: Vs/Vp = Ns/Np = Ip/Is
  const vs = vp * (ns / np);
  const isIdeal = ip * (np / ns);
  // بالكفاءة: η = Vs·Is / Vp·Ip ⇒ Is = η/100 × Vp·Ip/Vs
  const is = vs > 0 ? (eff / 100) * (vp * ip) / vs : 0;
  const pIn = vp * ip;
  const pOut = vs * is;
  const stepUp = ns > np;

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-black mb-1 inline-flex items-center gap-1.5"><Icon name="labs" size={18} /> معمل المحول الكهربي</h3>
        <button onClick={reset} className="chip text-xs shrink-0">إعادة ضبط التجربة</button>
      </div>
      <p className="text-xs text-[var(--text-dim)] mb-4">رافع أو خافض للجهد — غيّر عدد اللفات والكفاءة وشوف الجهد والتيار والقدرة في الملفين</p>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="space-y-3">
          <svg viewBox="0 0 320 160" className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-soft)]">
            {/* القلب الحديدي */}
            <rect x={95} y={20} width={130} height={14} fill="#9ca3af" opacity={0.65} />
            <rect x={95} y={126} width={130} height={14} fill="#9ca3af" opacity={0.65} />
            <rect x={95} y={20} width={14} height={120} fill="#9ca3af" opacity={0.65} />
            <rect x={211} y={20} width={14} height={120} fill="#9ca3af" opacity={0.65} />
            {/* الفيض المتردد في القلب */}
            <line x1={112} y1={27} x2={208} y2={27} stroke="#3b82f6" strokeWidth={2} strokeDasharray="8 6">
              <animate attributeName="stroke-dashoffset" from="0" to="-14" dur="1.1s" repeatCount="indefinite" />
            </line>
            {/* لفات الابتدائي */}
            {Array.from({ length: Math.min(8, Math.max(2, Math.round(np / 150))) }).map((_, k) => (
              <ellipse key={k} cx={88} cy={32 + k * 13} rx={11} ry={6} fill="none" stroke="#f59e0b" strokeWidth={2} />
            ))}
            {/* لفات الثانوي */}
            {Array.from({ length: Math.min(8, Math.max(2, Math.round(ns / 150))) }).map((_, k) => (
              <ellipse key={k} cx={232} cy={32 + k * 13} rx={11} ry={6} fill="none" stroke="#22c55e" strokeWidth={2} />
            ))}
            <text x={70} y={152} fontSize="9" fill="#f59e0b" fontWeight="bold">ابتدائي {np} لفة — {vp}V</text>
            <text x={250} y={152} fontSize="9" fill="#22c55e" fontWeight="bold" textAnchor="end">ثانوي {ns} لفة — {vs.toFixed(1)}V</text>
            <text x={160} y={60} fontSize="11" fill="var(--text)" textAnchor="middle" fontWeight="bold">{stepUp ? "⬆️ رافع للجهد" : stepUp === false && ns < np ? "⬇️ خافض للجهد" : "1:1"}</text>
            <text x={160} y={76} fontSize="9" fill="var(--text-dim)" textAnchor="middle">Vs/Vp = Ns/Np — الكفاءة {eff}%</text>
          </svg>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>جهد الابتدائي Vp</span><span className="text-[var(--accent)]">{vp} V</span></label>
            <input type="range" min={10} max={500} step={10} value={vp} onChange={(e) => setVp(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>لفات الابتدائي Np</span><span className="text-[var(--accent)]">{np}</span></label>
            <input type="range" min={50} max={5000} step={50} value={np} onChange={(e) => setNp(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>لفات الثانوي Ns</span><span className="text-[var(--accent)]">{ns}</span></label>
            <input type="range" min={50} max={5000} step={50} value={ns} onChange={(e) => setNs(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>تيار الابتدائي Ip</span><span className="text-[var(--accent)]">{ip} A</span></label>
            <input type="range" min={0.5} max={20} step={0.5} value={ip} onChange={(e) => setIp(+e.target.value)} />
          </div>
          <div>
            <label className="flex justify-between text-sm font-bold mb-1"><span>الكفاءة η</span><span className="text-[var(--accent)]">{eff}%</span></label>
            <input type="range" min={60} max={100} step={1} value={eff} onChange={(e) => setEff(+e.target.value)} />
          </div>
        </div>

        <div className="space-y-3">
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">نوع المحول</p>
            <p className="text-lg font-black">{ns === np ? "⚖️ نسبة 1:1" : stepUp ? "⬆️ رافع للجهد (خافض للتيار)" : "⬇️ خافض للجهد (رافع للتيار)"}</p>
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">جهد الثانوي Vs</p>
            <p className="text-2xl font-black grad-text" dir="ltr">{vs.toFixed(1)} V</p>
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">تيار الثانوي Is {eff < 100 ? `(بكفاءة ${eff}%)` : "(مثالي)"}</p>
            <p className="text-2xl font-black grad-text" dir="ltr">{is.toFixed(2)} A</p>
            {eff === 100 && <p className="text-xs text-[var(--text-dim)]" dir="ltr">المثالي: Is = {isIdeal.toFixed(2)} A من نسبة اللفات مباشرة</p>}
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
            <p className="text-xs text-[var(--text-dim)]">القدرة: داخلة / خارجة (فقد)</p>
            <p className="text-lg font-black" dir="ltr">{pIn.toFixed(1)} W / {pOut.toFixed(1)} W ({(pIn - pOut).toFixed(1)} W)</p>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm" dir="ltr">
        <p className="font-bold mb-1">📐 Vs/Vp = Ns/Np = Ip/Is (مثالي) — η = Vs·Is / Vp·Ip</p>
        <p>Vs = {vp} × {ns}/{np} = {vs.toFixed(1)} V</p>
      </div>

      <div className="mt-4 bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
        <p className="font-bold mb-1">💡 افتكر:</p>
        <ul className="list-disc pr-5 space-y-1 text-[var(--text-dim)]">
          <li>المحول يشتغل بالحث المتبادل — لازم تيار متردد، ومتيارش على البطارية (DC).</li>
          <li>نقل الكهرباء لمسافات بعيدة بجهد عالي عشان الفقد في الأسلاك (I²R) يقل — وده سبب أهمية المحول.</li>
          <li>الفقد في المحول الحقيقي: تيارات دوامية في القلب الحديدي (عشان كده شرائح معزولة) + تسخين الأسلاك.</li>
          <li>مثال محلول: محول 220V لفاته 1100/100 ⇒ Vs = 220×100/1100 = 20 فولت (خافض).</li>
        </ul>
      </div>
    </div>
  );
}
