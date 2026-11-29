"use client";

import { useMemo } from "react";

export type TubeState = {
  id: number; // bump to replay the animation
  liquid: string;
  ppt?: string | null;
  gas?: boolean;
  gasColor?: string;
  flame?: string | null;
  dropColor?: string;
};

const CSS = `
@keyframes chFade{from{opacity:0}to{opacity:.32}}
@keyframes chDrop{0%{transform:translateY(-30px);opacity:0}15%{opacity:1}100%{transform:translateY(75px);opacity:.9}}
@keyframes chSettle{0%{transform:translateY(-90px);opacity:0}25%{opacity:1}100%{transform:translateY(0);opacity:1}}
@keyframes chBubble{0%{transform:translateY(0) scale(.6);opacity:0}15%{opacity:.9}100%{transform:translateY(-120px) scale(1.1);opacity:0}}
@keyframes chFlame{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.12) translateY(-2px)}}
.ch-liq{transition:fill 1.1s ease}
@media (prefers-reduced-motion:reduce){.ch-anim{animation:none!important}}
`;

export default function Tube({ s }: { s: TubeState }) {
  const parts = useMemo(() => {
    const r = (i: number) => ((i * 9301 + 49297 + s.id * 233) % 233280) / 233280;
    return Array.from({ length: 26 }, (_, i) => ({ x: 62 + r(i + 1) * 36, y: 150 + r(i + 40) * 14, d: r(i + 80) * 1.2, rad: 2.2 + r(i + 120) * 2.2 }));
  }, [s.id]);
  const bub = useMemo(() => {
    const r = (i: number) => ((i * 7919 + 1237 + s.id * 101) % 100003) / 100003;
    return Array.from({ length: 9 }, (_, i) => ({ x: 66 + r(i + 1) * 28, d: r(i + 30) * 1.6, rad: 2 + r(i + 60) * 3 }));
  }, [s.id]);

  return (
    <svg viewBox="0 0 160 240" className="w-full max-w-[180px] mx-auto" role="img" aria-label="أنبوبة اختبار">
      <style>{CSS}</style>
      <defs>
        <clipPath id="chTubeClip"><path d="M52 20 V170 a28 28 0 0 0 56 0 V20 Z" /></clipPath>
      </defs>
      {s.flame && (
        <g className="ch-anim" style={{ transformOrigin: "80px 235px", animation: "chFlame .5s infinite" }}>
          <path d="M80 232 C60 205 70 190 80 170 C90 190 100 205 80 232Z" fill={s.flame} opacity=".85" />
          <path d="M80 232 C72 215 76 205 80 195 C84 205 88 215 80 232Z" fill="#fff" opacity=".6" />
        </g>
      )}
      <g clipPath="url(#chTubeClip)">
        <rect className="ch-liq" x="40" y="96" width="80" height="120" fill={s.liquid} opacity=".85" />
        {s.ppt && <rect key={`${s.id}-cloud`} x="40" y="96" width="80" height="120" fill={s.ppt} opacity=".32" style={{ animation: "chFade 1.2s ease-out both" }} />}
        {s.ppt && parts.map((p, i) => (
          <circle key={`${s.id}-p${i}`} className="ch-anim" cx={p.x} cy={p.y} r={p.rad} fill={s.ppt!} stroke="#64748b" strokeWidth=".9"
            style={{ animation: `chSettle ${1.4 + p.d}s ease-out ${0.5 + p.d * 0.5}s both` }} />
        ))}
        {s.gas && bub.map((b, i) => (
          <circle key={`${s.id}-b${i}`} className="ch-anim" cx={b.x} cy="190" r={b.rad} fill={s.gasColor ?? "#e2e8f0"} opacity=".8"
            style={{ animation: `chBubble ${1.6 + b.d}s ease-in ${b.d * 0.4}s infinite` }} />
        ))}
        {s.dropColor && [0, 1, 2].map((i) => (
          <circle key={`${s.id}-d${i}`} className="ch-anim" cx="80" cy="60" r="3.5" fill={s.dropColor}
            style={{ animation: `chDrop .7s ease-in ${i * 0.25}s 1 both` }} />
        ))}
      </g>
      <path d="M52 20 V170 a28 28 0 0 0 56 0 V20" fill="none" stroke="currentColor" strokeWidth="3" opacity=".7" />
      <path d="M46 20 H114" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity=".7" />
    </svg>
  );
}
