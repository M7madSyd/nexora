"use client";

import { useState } from "react";
import Icon from "./Icon";

const R = 1.097e7; // ثابت ريدبرج m⁻¹
const H = 6.626e-34;
const C = 3e8;
const EV = 1.6e-19;

const SERIES: Record<number, { name: string; region: string }> = {
  1: { name: "لايمان", region: "فوق بنفسجي 💜" },
  2: { name: "بالمر", region: "مرئي 🌈" },
  3: { name: "باشن", region: "تحت أحمر ♨️" },
  4: { name: "براكت", region: "تحت أحمر ♨️" },
  5: { name: "فوند", region: "تحت أحمر ♨️" },
};

function lambdaNm(nLow: number, nHigh: number) {
  return 1 / (R * (1 / (nLow * nLow) - 1 / (nHigh * nHigh))) * 1e9;
}
function energyEv(n: number) {
  return -13.6 / (n * n);
}
function waveColor(nm: number) {
  if (nm < 380) return "#8b5cf6";
  if (nm < 450) return "#7c3aed";
  if (nm < 495) return "#3b82f6";
  if (nm < 570) return "#22c55e";
  if (nm < 590) return "#eab308";
  if (nm < 620) return "#f97316";
  if (nm <= 750) return "#ef4444";
  return "#a3a3a3";
}

export default function BohrLab() {
  const [mode, setMode] = useState<"levels" | "transition" | "spectrum">("levels");
  const [level, setLevel] = useState(1);
  const [nFrom, setNFrom] = useState(3);
  const [nTo, setNTo] = useState(2);

  const reset = () => { setMode("levels"); setLevel(1); setNFrom(3); setNTo(2); };

  // الانتقال
  const emission = nFrom > nTo;
  const absorption = nFrom < nTo;
  const valid = nFrom !== nTo;
  const nLow = Math.min(nFrom, nTo);
  const nHigh = Math.max(nFrom, nTo);
  const lam = valid ? lambdaNm(nLow, nHigh) : 0;
  const photonE = valid ? 13.6 * (1 / (nLow * nLow) - 1 / (nHigh * nHigh)) : 0; // eV
  const freq = valid ? (photonE * EV) / H : 0;
  const region = lam < 380 ? "فوق بنفسجي 💜" : lam <= 750 ? "مرئي 🌈" : "تحت أحمر ♨️";
  const series = SERIES[nLow];

  // مدارات بور للرسم — نصف القطر ∝ n²
  const rFor = (n: number) => 18 + n * n * 3.4;
  const cx = 150, cy = 150;

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-black mb-1 inline-flex items-center gap-1.5"><Icon name="labs" size={18} /> ️ معمل بور: مستويات الطاقة وأطياف الهيدروجين</h3>
        <button onClick={reset} className="chip text-xs shrink-0">إعادة ضبط التجربة</button>
      </div>
      <p className="text-xs text-[var(--text-dim)] mb-4">نموذج بور، انتقالات الإلكترون، المتسلسلات الطيفية، وطيف ذرة الهيدروجين</p>

      <div className="flex gap-2 mb-4 flex-wrap">
        <button onClick={() => setMode("levels")} className={`chip text-sm ${mode === "levels" ? "bg-[var(--accent)] text-white" : ""}`}>🪐 نموذج بور</button>
        <button onClick={() => setMode("transition")} className={`chip text-sm ${mode === "transition" ? "bg-[var(--accent)] text-white" : ""}`}>↕️ الانتقالات والمتسلسلات</button>
        <button onClick={() => setMode("spectrum")} className={`chip text-sm ${mode === "spectrum" ? "bg-[var(--accent)] text-white" : ""}`}>🌈 طيف الهيدروجين</button>
      </div>

      {mode === "levels" && (
        <div className="grid md:grid-cols-2 gap-5">
          <div>
            <svg viewBox="0 0 300 300" className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-soft)]">
              {/* النواة */}
              <circle cx={cx} cy={cy} r={9} fill="#ef4444" />
              <text x={cx} y={cy + 3.5} fontSize="9" fill="#fff" textAnchor="middle" fontWeight="bold">+e</text>
              {/* المدارات */}
              {[1, 2, 3, 4].map((n) => (
                <g key={n}>
                  <circle cx={cx} cy={cy} r={rFor(n)} fill="none" stroke={n === level ? "var(--accent)" : "var(--border)"} strokeWidth={n === level ? 2 : 1} strokeDasharray={n === level ? "" : "4 3"} />
                  <text x={cx + rFor(n) + 4} y={cy + 4} fontSize="10" fill="var(--text-dim)">n={n}</text>
                </g>
              ))}
              {/* الإلكترون يدور في المدار المختار */}
              <g>
                <circle r={6} fill="#3b82f6" stroke="#fff" strokeWidth={1.5}>
                  <animateMotion dur={`${(2 + level * 1.3).toFixed(1)}s`} repeatCount="indefinite" path={`M ${cx - rFor(level)} ${cy} a ${rFor(level)} ${rFor(level)} 0 1 0 ${2 * rFor(level)} 0 a ${rFor(level)} ${rFor(level)} 0 1 0 ${-2 * rFor(level)} 0`} />
                </circle>
                <text fontSize="10" fill="#3b82f6" fontWeight="bold">
                  <animateMotion dur={`${(2 + level * 1.3).toFixed(1)}s`} repeatCount="indefinite" path={`M ${cx - rFor(level) - 8} ${cy - 10} a ${rFor(level)} ${rFor(level)} 0 1 0 ${2 * rFor(level)} 0 a ${rFor(level)} ${rFor(level)} 0 1 0 ${-2 * rFor(level)} 0`} />
                  −e
                </text>
              </g>
            </svg>
            <div className="mt-3">
              <label className="flex justify-between text-sm font-bold mb-1"><span>المستوى الرئيسي n</span><span className="text-[var(--accent)]">{level}</span></label>
              <input type="range" min={1} max={6} step={1} value={level} onChange={(e) => setLevel(+e.target.value)} />
              <p className="text-xs text-[var(--text-dim)]">الرسم يعرض أول 4 مدارات — n=5 و6 أكبر من حجم الشاشة (r ∝ n²)</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
              <p className="text-xs text-[var(--text-dim)]">طاقة المستوى Eₙ = −13.6/n²</p>
              <p className="text-2xl font-black grad-text">{energyEv(level).toFixed(2)} eV</p>
            </div>
            <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
              <p className="text-xs text-[var(--text-dim)]">نصف قطر المدار rₙ = 0.53 n² Å</p>
              <p className="text-2xl font-black grad-text">{(0.53 * level * level).toFixed(2)} Å</p>
            </div>
            <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
              <p className="font-bold mb-1">📌 فرضيات بور:</p>
              <ul className="list-disc pr-5 space-y-1 text-[var(--text-dim)] text-xs">
                <li>الإلكترون يدور في مدارات محددة (كمّية) دون أن يشع طاقة.</li>
                <li>العزم الزاوي مكمّى: mvr = n·h/2π — من هنا جت المدارات المحددة.</li>
                <li>الإشعاع يحدث فقط عند الانتقال بين مستويين: hν = E<sub>عالي</sub> − E<sub>منخفض</sub>.</li>
                <li>كل ما n تزيد، الطاقة تقرب من الصفر (أقل سالبية) — n=∞ يعني تأيّن الذرة (13.6 eV من الحالة الأرضية).</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {mode === "transition" && (
        <div className="grid md:grid-cols-2 gap-5">
          <div className="space-y-3">
            <div>
              <label className="flex justify-between text-sm font-bold mb-1"><span>من المستوى n (ابتدائي)</span><span className="text-[var(--accent)]">{nFrom}</span></label>
              <input type="range" min={1} max={6} step={1} value={nFrom} onChange={(e) => setNFrom(+e.target.value)} />
            </div>
            <div>
              <label className="flex justify-between text-sm font-bold mb-1"><span>إلى المستوى n (نهائي)</span><span className="text-[var(--accent)]">{nTo}</span></label>
              <input type="range" min={1} max={6} step={1} value={nTo} onChange={(e) => setNTo(+e.target.value)} />
            </div>
            <svg viewBox="0 0 300 190" className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-soft)]">
              {/* مخطط مستويات الطاقة */}
              {[1, 2, 3, 4, 5, 6].map((n) => {
                const y = 165 - (1 - 1 / (n * n)) * 140;
                return (
                  <g key={n}>
                    <line x1={40} x2={260} y1={y} y2={y} stroke={n === nFrom || n === nTo ? "var(--accent)" : "var(--border)"} strokeWidth={n === nFrom || n === nTo ? 2.5 : 1} />
                    <text x={268} y={y + 4} fontSize="10" fill="var(--text-dim)">n={n}</text>
                    <text x={6} y={y + 4} fontSize="9" fill="var(--text-dim)">{energyEv(n).toFixed(2)}</text>
                  </g>
                );
              })}
              {valid && (
                <g>
                  <line
                    x1={150} x2={150}
                    y1={165 - (1 - 1 / (nFrom * nFrom)) * 140}
                    y2={165 - (1 - 1 / (nTo * nTo)) * 140}
                    stroke={waveColor(lam)} strokeWidth={3} markerEnd="url(#arrBohr)"
                  />
                  <defs>
                    <marker id="arrBohr" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
                      <path d="M0,0 L8,4 L0,8 z" fill={waveColor(lam)} />
                    </marker>
                  </defs>
                </g>
              )}
            </svg>
          </div>
          <div className="space-y-3">
            {!valid && <p className="text-sm text-[var(--text-dim)]">اختار مستويين مختلفين عشان يحصل انتقال.</p>}
            {valid && (
              <>
                <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
                  <p className="text-xs text-[var(--text-dim)]">{emission ? "🔻 انبعاث: الإلكترون بينزل ويفقد فوتون" : "🔺 امتصاص: الإلكترون بيكتسب فوتون ويطلع"}</p>
                  <p className="text-sm font-bold">متسلسلة {series.name} <span className="text-[var(--text-dim)] font-normal">(كل الانتقالات اللي بتنتهي عند n={nLow})</span></p>
                </div>
                <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
                  <p className="text-xs text-[var(--text-dim)]">طول الموجة 1/λ = R(1/n₁² − 1/n₂²)</p>
                  <p className="text-2xl font-black" style={{ color: waveColor(lam) }}>{lam.toFixed(1)} nm</p>
                  <p className="text-xs text-[var(--text-dim)]">النطاق: {region}</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
                    <p className="text-xs text-[var(--text-dim)]">طاقة الفوتون</p>
                    <p className="text-lg font-black grad-text">{photonE.toFixed(2)} eV</p>
                  </div>
                  <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
                    <p className="text-xs text-[var(--text-dim)]">تردد الفوتون ν</p>
                    <p className="text-lg font-black grad-text">{freq.toExponential(2)} Hz</p>
                  </div>
                </div>
                {nLow === 2 && (
                  <p className="text-xs text-[var(--text-dim)]">
                    {nHigh === 3 ? "دي خط Hα الأحمر — أشهر خط في طيف الهيدروجين" : nHigh === 4 ? "دي خط Hβ الأزرق المخضر" : nHigh === 5 ? "دي خط Hγ البنفسجي" : "خط من متسلسلة بالمر المرئية"}
                  </p>
                )}
              </>
            )}
          </div>
        </div>
      )}

      {mode === "spectrum" && (
        <div className="space-y-4">
          <div>
            <p className="text-sm font-bold mb-2">طيف انبعاث ذرة الهيدروجين في المرئي (متسلسلة بالمر) — خطوط منفصلة مش طيف متصل:</p>
            <svg viewBox="0 0 600 120" className="w-full rounded-xl border border-[var(--border)]">
              <defs>
                <linearGradient id="visBohr" x1="0" x2="1">
                  <stop offset="0%" stopColor="#7c3aed" />
                  <stop offset="25%" stopColor="#3b82f6" />
                  <stop offset="50%" stopColor="#22c55e" />
                  <stop offset="75%" stopColor="#eab308" />
                  <stop offset="100%" stopColor="#ef4444" />
                </linearGradient>
              </defs>
              <rect x={0} y={20} width={600} height={50} fill="url(#visBohr)" opacity={0.18} rx={6} />
              {/* خطوط بالمر: λ→x mapping: 380nm→20 , 700nm→580 */}
              {[
                { nm: 656.3, name: "Hα", ni: 3 },
                { nm: 486.1, name: "Hβ", ni: 4 },
                { nm: 434.0, name: "Hγ", ni: 5 },
                { nm: 410.2, name: "Hδ", ni: 6 },
              ].map((l) => {
                const x = 20 + ((l.nm - 380) / 320) * 560;
                return (
                  <g key={l.name}>
                    <line x1={x} x2={x} y1={20} y2={70} stroke={waveColor(l.nm)} strokeWidth={3} />
                    <text x={x} y={85} fontSize="11" fill="var(--text)" textAnchor="middle" fontWeight="bold">{l.name}</text>
                    <text x={x} y={100} fontSize="9" fill="var(--text-dim)" textAnchor="middle">{l.nm} nm</text>
                    <text x={x} y={113} fontSize="8" fill="var(--text-dim)" textAnchor="middle">{l.ni}→2</text>
                  </g>
                );
              })}
              <text x={20} y={12} fontSize="9" fill="var(--text-dim)">380 nm</text>
              <text x={560} y={12} fontSize="9" fill="var(--text-dim)">700 nm</text>
            </svg>
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
            <p className="font-bold mb-1">🔭 المطياف:</p>
            <ul className="list-disc pr-5 space-y-1 text-[var(--text-dim)] text-xs">
              <li>جهاز بيحلل الضوء لأطواله الموجية باستخدام منشور أو محزوز تداخل — وبيورينا خطوط الطيف.</li>
              <li>طيف الانبعاث الخطي دليل تجريبي على تكميم مستويات الطاقة: الذرة بتشع ترددات معينة بس.</li>
              <li>كل عنصر له بصمة طيفية خاصة — عرفنا بيها تركيب الشمس والنجوم (اكتشاف الهيليوم في الشمس قبل الأرض!).</li>
              <li>خطوط بالمر بتتقارب كل ما n تزيد لأن الفرق بين المستويات بيقل (بتتجمع ناحية البنفسجي).</li>
            </ul>
          </div>
        </div>
      )}

      <div className="mt-4 bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
        <p className="font-bold mb-1">💡 افتكر:</p>
        <ul className="list-disc pr-5 space-y-1 text-[var(--text-dim)]">
          <li>مثال محلول: الانتقال 3→2 ⇒ 1/λ = 1.097×10⁷(1/4 − 1/9) = 1.524×10⁶ ⇒ λ ≈ 656.3 نانومتر (خط Hα الأحمر)، وطاقة الفوتون 1.89 eV.</li>
          <li>أكبر طول موجة في أي متسلسلة = أول انتقال فيها (أقل فرق طاقة)، وأصغره = الانتقال من ∞ (حد المتسلسلة).</li>
          <li>لايمان كلها فوق بنفسجي، بالمر مرئية (4 خطوط)، وباشن وبراكت وفوند تحت حمراء.</li>
          <li>⚠️ فخ امتحان: عدد الخطوط الطيفية الممكنة لإلكترون مثار للمستوى n (بكل الطرق) = n(n−1)/2 — من n=4 مثلًا: 6 خطوط.</li>
        </ul>
      </div>
    </div>
  );
}
