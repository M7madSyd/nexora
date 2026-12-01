"use client";

// رموز دوائر كهربية SVG حقيقية: بطارية، مقاومة متعرجة، أميتر/فولتميتر، مفتاح، سهم تيار
export const C_MAIN = "var(--text)";
export const C_ACCENT = "var(--accent)";

export function zigzag(x1: number, y1: number, x2: number, y2: number, teeth = 5, amp = 8): string {
  const dx = x2 - x1, dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  const ux = dx / len, uy = dy / len;
  const nx = -uy, ny = ux;
  const pts: string[] = [`${x1},${y1}`];
  const steps = teeth * 2;
  for (let i = 1; i < steps; i++) {
    const t = (i / steps) * len;
    const off = (i % 2 === 1 ? amp : -amp);
    pts.push(`${x1 + ux * t + nx * off},${y1 + uy * t + ny * off}`);
  }
  pts.push(`${x2},${y2}`);
  return pts.join(" ");
}

export function Wire({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={C_MAIN} strokeWidth="2" />;
}

export function Resistor({ x1, y1, x2, y2, label, sub }: { x1: number; y1: number; x2: number; y2: number; label: string; sub?: string }) {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  const horiz = Math.abs(x2 - x1) > Math.abs(y2 - y1);
  return (
    <g>
      <polyline points={zigzag(x1, y1, x2, y2)} fill="none" stroke={C_ACCENT} strokeWidth="2.5" />
      <text x={mx} y={horiz ? my - 16 : my + 4} textAnchor="middle" fontSize="13" fontWeight="bold" fill={C_MAIN} style={{ direction: "ltr" }}>{label}</text>
      {sub && <text x={mx} y={horiz ? my + 26 : my + 20} textAnchor="middle" fontSize="11" fill="var(--text-dim)" style={{ direction: "ltr" }}>{sub}</text>}
    </g>
  );
}

export function Battery({ x, y, label }: { x: number; y: number; label: string }) {
  // بطارية رأسية: خط طويل (+) فوق وخط قصير (−) تحت
  return (
    <g>
      <line x1={x} y1={y - 26} x2={x} y2={y - 8} stroke={C_MAIN} strokeWidth="2" />
      <line x1={x} y1={y + 8} x2={x} y2={y + 26} stroke={C_MAIN} strokeWidth="2" />
      <line x1={x - 14} y1={y - 8} x2={x + 14} y2={y - 8} stroke={C_MAIN} strokeWidth="2" />
      <line x1={x - 6} y1={y + 8} x2={x + 6} y2={y + 8} stroke={C_MAIN} strokeWidth="4" />
      <text x={x - 24} y={y - 2} fontSize="12" fontWeight="bold" fill={C_MAIN}>+</text>
      <text x={x - 24} y={y + 16} fontSize="12" fontWeight="bold" fill={C_MAIN}>−</text>
      <text x={x + 20} y={y + 4} fontSize="13" fontWeight="bold" fill={C_MAIN} style={{ direction: "ltr" }}>{label}</text>
    </g>
  );
}

export function Meter({ x, y, letter, label }: { x: number; y: number; letter: string; label?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r="14" fill="var(--bg-soft)" stroke={C_MAIN} strokeWidth="2" />
      <text x={x} y={y + 5} textAnchor="middle" fontSize="14" fontWeight="black" fill={C_ACCENT}>{letter}</text>
      {label && <text x={x} y={y + 32} textAnchor="middle" fontSize="11" fill="var(--text-dim)" style={{ direction: "ltr" }}>{label}</text>}
    </g>
  );
}

export function Switch({ x, y, open }: { x: number; y: number; open: boolean }) {
  return (
    <g>
      <circle cx={x} cy={y} r="3" fill={C_MAIN} />
      <circle cx={x + 36} cy={y} r="3" fill={C_MAIN} />
      <line x1={x + 3} y1={y} x2={open ? x + 30 : x + 33} y2={open ? y - 16 : y} stroke={C_MAIN} strokeWidth="2.5" />
    </g>
  );
}

export function Arrow({ x1, y1, x2, y2, label, color }: { x1: number; y1: number; x2: number; y2: number; label: string; color?: string }) {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const hx = x2, hy = y2;
  const a1 = ang + Math.PI * 0.82, a2 = ang - Math.PI * 0.82;
  const c = color || C_ACCENT;
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={c} strokeWidth="2.5" markerEnd="none" />
      <polyline points={`${hx + 10 * Math.cos(a1)},${hy + 10 * Math.sin(a1)} ${hx},${hy} ${hx + 10 * Math.cos(a2)},${hy + 10 * Math.sin(a2)}`} fill="none" stroke={c} strokeWidth="2.5" />
      <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 - 8} textAnchor="middle" fontSize="12" fontWeight="bold" fill={c} style={{ direction: "ltr" }}>{label}</text>
    </g>
  );
}

// نقاط متحركة تمثل سريان التيار — السرعة تتناسب مع شدة التيار
export function CurrentFlow({ path, i, max = 5, color }: { path: string; i: number; max?: number; color?: string }) {
  if (i <= 0) return null;
  const dur = Math.max(0.8, 6 - (Math.abs(i) / max) * 4);
  const dots = Math.min(6, Math.max(2, Math.round(Math.abs(i))));
  return (
    <g>
      {Array.from({ length: dots }, (_, k) => (
        <circle key={k} r="4" fill={color || "#fbbf24"}>
          <animateMotion dur={`${dur}s`} begin={`${(k * dur) / dots}s`} repeatCount="indefinite" path={path} />
        </circle>
      ))}
    </g>
  );
}

// ============ دوائر جاهزة ============

export function OhmCircuit({ e, r, rInt, i }: { e: number; r: number; rInt: number; i: number }) {
  return (
    <svg viewBox="0 0 380 210" className="w-full" style={{ direction: "ltr" }}>
      <Wire x1={60} y1={50} x2={140} y2={50} />
      <Resistor x1={140} y1={50} x2={240} y2={50} label={`R = ${r} Ω`} sub={`V = ${(i * r).toFixed(2)} V`} />
      <Wire x1={240} y1={50} x2={255} y2={50} />
      <Bulb x={270} y={50} power={(i * i * r) / 50} />
      <Wire x1={285} y1={50} x2={320} y2={50} />
      <Wire x1={320} y1={50} x2={320} y2={90} />
      <Dial x={320} y={110} letter="A" value={i} max={3} unit="A" />
      <Wire x1={140} y1={50} x2={140} y2={85} />
      <Wire x1={240} y1={50} x2={240} y2={85} />
      <Dial x={190} y={102} letter="V" value={i * r} max={Math.max(e, 1)} unit="V" label="على R" />
      <Wire x1={320} y1={130} x2={320} y2={170} />
      <Wire x1={320} y1={170} x2={60} y2={170} />
      <Wire x1={60} y1={170} x2={60} y2={136} />
      <Battery x={60} y={110} label={`E = ${e} V`} />
      {rInt > 0 && <text x={86} y={130} fontSize="11" fill="var(--text-dim)" style={{ direction: "ltr" }}>r = {rInt} Ω</text>}
      <Arrow x1={180} y1={185} x2={230} y2={185} label={`I = ${i.toFixed(2)} A`} />
      <CurrentFlow path="M 60 50 L 140 50 L 240 50 L 320 50 L 320 110 L 320 170 L 60 170 L 60 110 Z" i={i} />
    </svg>
  );
}

export function SeriesParallelCircuit({ series, v, rs, req, per }: { series: boolean; v: number; rs: number[]; req: number; per: { i: number; v: number }[] }) {
  if (series) {
    return (
      <svg viewBox="0 0 460 190" className="w-full" style={{ direction: "ltr" }}>
        <Wire x1={50} y1={45} x2={55} y2={45} />
        <Bulb x={70} y={45} power={Math.min(1, (v / req) / 2)} />
        <Wire x1={85} y1={45} x2={90} y2={45} />
        {rs.map((_, k) => {
          const x1 = 90 + k * 110, x2 = x1 + 80;
          return (
            <g key={k}>
              <Resistor x1={x1} y1={45} x2={x2} y2={45} label={`R${k + 1} = ${rs[k]} Ω`} sub={`${per[k].v.toFixed(1)} V`} />
              <Wire x1={x2} y1={45} x2={x2 + 30} y2={45} />
            </g>
          );
        })}
        <Wire x1={420} y1={45} x2={420} y2={150} />
        <Wire x1={420} y1={150} x2={50} y2={150} />
        <Wire x1={50} y1={150} x2={50} y2={110} />
        <Battery x={50} y={84} label={`E = ${v} V`} />
        <Arrow x1={200} y1={165} x2={250} y2={165} label={`I = ${(v / req).toFixed(2)} A`} />
        <CurrentFlow path="M 50 45 L 420 45 L 420 150 L 50 150 L 50 84 Z" i={v / req} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 460 230" className="w-full" style={{ direction: "ltr" }}>
      <Wire x1={50} y1={45} x2={420} y2={45} />
      <Wire x1={50} y1={200} x2={420} y2={200} />
      {rs.map((_, k) => {
        const x = 150 + k * 110;
        return (
          <g key={k}>
            <Wire x1={x} y1={45} x2={x} y2={70} />
            <Resistor x1={x} y1={70} x2={x} y2={170} label={`R${k + 1} = ${rs[k]} Ω`} sub={`${per[k].i.toFixed(2)} A`} />
            <Wire x1={x} y1={170} x2={x} y2={200} />
          </g>
        );
      })}
      <Wire x1={50} y1={45} x2={50} y2={110} />
      <Battery x={50} y={136} label={`E = ${v} V`} />
      <Wire x1={50} y1={162} x2={50} y2={200} />
      <Arrow x1={420} y1={130} x2={420} y2={170} label="I" />
      {rs.map((_, k) => (
        <CurrentFlow key={k} path={`M 50 45 L ${150 + k * 110} 45 L ${150 + k * 110} 200 L 50 200 L 50 122 Z`} i={per[k].i} />
      ))}
    </svg>
  );
}

export function KirchhoffCircuit({ e1, e2, r1, r2, r3, i1, i2, i3 }: { e1: number; e2: number; r1: number; r2: number; r3: number; i1: number; i2: number; i3: number }) {
  return (
    <svg viewBox="0 0 480 230" className="w-full" style={{ direction: "ltr" }}>
      <Wire x1={60} y1={40} x2={420} y2={40} />
      <Wire x1={60} y1={190} x2={420} y2={190} />
      {/* الفرع الأول: E1 + R1 */}
      <Wire x1={100} y1={40} x2={100} y2={70} />
      <Battery x={100} y={94} label={`E₁ = ${e1} V`} />
      <Wire x1={100} y1={120} x2={100} y2={135} />
      <Resistor x1={100} y1={135} x2={100} y2={185} label={`R₁ = ${r1} Ω`} />
      <Wire x1={100} y1={185} x2={100} y2={190} />
      {/* الفرع المشترك: R3 */}
      <Wire x1={240} y1={40} x2={240} y2={75} />
      <Resistor x1={240} y1={75} x2={240} y2={175} label={`R₃ = ${r3} Ω`} />
      <Wire x1={240} y1={175} x2={240} y2={190} />
      {/* الفرع الثاني: E2 + R2 */}
      <Wire x1={380} y1={40} x2={380} y2={70} />
      <Battery x={380} y={94} label={`E₂ = ${e2} V`} />
      <Wire x1={380} y1={120} x2={380} y2={135} />
      <Resistor x1={380} y1={135} x2={380} y2={185} label={`R₂ = ${r2} Ω`} />
      <Wire x1={380} y1={185} x2={380} y2={190} />
      {/* أسهم التيارات */}
      <Arrow x1={55} y1={30} x2={105} y2={30} label={`I₁ ${i1 >= 0 ? "↓" : "↑"} ${Math.abs(i1).toFixed(2)}A`} />
      <Arrow x1={250} y1={30} x2={200} y2={30} label={`I₂ ${i2 >= 0 ? "↓" : "↑"} ${Math.abs(i2).toFixed(2)}A`} />
      <text x={240} y={215} textAnchor="middle" fontSize="12" fontWeight="bold" fill="var(--accent)" style={{ direction: "ltr" }}>{`I₃ = I₁ + I₂ = ${i3.toFixed(2)} A`}</text>
      <CurrentFlow path={i1 >= 0 ? "M 100 30 L 100 190 L 60 190 L 60 40 L 100 40 Z" : "M 100 190 L 100 30 L 60 30 L 60 190 Z"} i={i1} />
      <CurrentFlow path={i2 >= 0 ? "M 380 30 L 380 190 L 420 190 L 420 40 L 380 40 Z" : "M 380 190 L 380 30 L 420 30 L 420 190 Z"} i={i2} />
      <CurrentFlow path={i3 >= 0 ? "M 240 40 L 240 190" : "M 240 190 L 240 40"} i={i3} />
    </svg>
  );
}

export function MetersCircuit({ e, rint, r1, r2, r3, swOpen, iMain, vParallel }: { e: number; rint: number; r1: number; r2: number; r3: number; swOpen: boolean; iMain: number; vParallel: number }) {
  return (
    <svg viewBox="0 0 480 250" className="w-full" style={{ direction: "ltr" }}>
      <Wire x1={50} y1={45} x2={90} y2={45} />
      <Switch x={90} y={45} open={swOpen} />
      <Wire x1={126} y1={45} x2={150} y2={45} />
      <Resistor x1={150} y1={45} x2={230} y2={45} label={`R₁ = ${r1} Ω`} />
      <Wire x1={230} y1={45} x2={260} y2={45} />
      <Meter x={284} y={45} letter="A" label={`${iMain.toFixed(2)} A`} />
      <Wire x1={308} y1={45} x2={330} y2={45} />
      {/* كتلة التوازي */}
      <Wire x1={330} y1={45} x2={330} y2={80} />
      <Wire x1={430} y1={45} x2={430} y2={80} />
      <Wire x1={330} y1={80} x2={430} y2={80} />
      <Wire x1={330} y1={170} x2={430} y2={170} />
      <Wire x1={330} y1={170} x2={330} y2={210} />
      <Wire x1={430} y1={170} x2={430} y2={210} />
      <Resistor x1={350} y1={80} x2={350} y2={170} label={`R₂ = ${r2} Ω`} />
      <Resistor x1={410} y1={80} x2={410} y2={170} label={`R₃ = ${r3} Ω`} />
      <Wire x1={350} y1={80} x2={350} y2={80} />
      {/* فولتميتر على كتلة التوازي */}
      <Wire x1={330} y1={125} x2={300} y2={125} />
      <Meter x={300} y={125} letter="V" label={`${vParallel.toFixed(2)} V`} />
      <Wire x1={300} y1={139} x2={300} y2={125} />
      <Wire x1={330} y1={210} x2={430} y2={210} />
      <Wire x1={430} y1={45} x2={430} y2={45} />
      <Wire x1={330} y1={45} x2={330} y2={45} />
      <Wire x1={380} y1={210} x2={380} y2={230} />
      <Wire x1={380} y1={230} x2={50} y2={230} />
      <Wire x1={50} y1={230} x2={50} y2={110} />
      <Battery x={50} y={84} label={`E = ${e} V`} />
      {rint > 0 && <text x={76} y={104} fontSize="11" fill="var(--text-dim)" style={{ direction: "ltr" }}>r = {rint} Ω</text>}
      <CurrentFlow path="M 50 45 L 150 45 L 230 45 L 284 45 L 330 45 L 330 80 L 430 80 L 430 170 L 430 210 L 380 210 L 380 230 L 50 230 L 50 110 Z" i={swOpen ? 0 : iMain} />
    </svg>
  );
}

export function Bulb({ x, y, power }: { x: number; y: number; power: number }) {
  // لمبة يزداد توهجها مع القدرة: هالة صفراء + فتيلة
  const glow = Math.max(0.12, Math.min(1, power));
  return (
    <g>
      <circle cx={x} cy={y} r={16 + 10 * glow} fill="#fbbf24" opacity={0.35 * glow} />
      <circle cx={x} cy={y} r="15" fill={glow > 0.6 ? "#fde68a" : "var(--bg-soft)"} stroke={C_MAIN} strokeWidth="2" />
      <line x1={x - 8} y1={y + 8} x2={x} y2={y - 6} stroke="#d97706" strokeWidth="2" />
      <line x1={x} y1={y - 6} x2={x + 8} y2={y + 8} stroke="#d97706" strokeWidth="2" />
      <line x1={x - 8} y1={y + 8} x2={x - 8} y2={y + 15} stroke={C_MAIN} strokeWidth="2" />
      <line x1={x + 8} y1={y + 8} x2={x + 8} y2={y + 15} stroke={C_MAIN} strokeWidth="2" />
      {glow > 0.45 && (
        <g stroke="#fbbf24" strokeWidth="2" opacity={glow}>
          <line x1={x - 22} y1={y - 10} x2={x - 17} y2={y - 6} />
          <line x1={x + 22} y1={y - 10} x2={x + 17} y2={y - 6} />
          <line x1={x} y1={y - 25} x2={x} y2={y - 19} />
        </g>
      )}
    </g>
  );
}

export function Dial({ x, y, letter, value, max, unit, label }: { x: number; y: number; letter: string; value: number; max: number; unit: string; label?: string }) {
  // جهاز قياس بمؤشر متحرك: الإبرة من -55° إلى +55° حسب القراءة
  const frac = Math.max(0, Math.min(1, value / (max || 1)));
  const ang = -55 + frac * 110;
  const rad = (ang * Math.PI) / 180;
  const nx = x + 11 * Math.sin(rad), ny = y - 11 * Math.cos(rad);
  return (
    <g>
      <circle cx={x} cy={y} r="17" fill="var(--bg-soft)" stroke={C_MAIN} strokeWidth="2" />
      <path d={`M ${x - 12} ${y - 6} A 13.4 13.4 0 0 1 ${x + 12} ${y - 6}`} fill="none" stroke="var(--text-dim)" strokeWidth="1.5" />
      <line x1={x} y1={y} x2={nx} y2={ny} stroke="#dc2626" strokeWidth="2" />
      <circle cx={x} cy={y} r="2" fill={C_MAIN} />
      <text x={x} y={y + 13} textAnchor="middle" fontSize="10" fontWeight="black" fill={C_ACCENT}>{letter}</text>
      {label && <text x={x} y={y + 34} textAnchor="middle" fontSize="11" fill="var(--text-dim)" style={{ direction: "ltr" }}>{`${value.toFixed(2)} ${unit}${label ? " — " + label : ""}`}</text>}
    </g>
  );
}
