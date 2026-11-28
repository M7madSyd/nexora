"use client";

import { useId } from "react";

/**
 * خطوط الفيض المغناطيسي — طبقة SVG تفاعلية تركب فوق رسم التجربة
 * kind: "magnet" مغناطيس مستقيم | "loop" ملف دائري | "solenoid" ملف حلزوني
 * strength: 0..1 — يتحكم في عدد الخطوط (كثافة الفيض) وسرعة التدفق
 * direction: 1 = خارج من اليمين (N يمين) — -1 = العكس
 * cx, cy: مركز الرسم داخل الـ SVG المضيف — scale: مقياس الرسم الداخلي
 */
export default function FieldLines({
  kind,
  strength,
  direction = 1,
  cx,
  cy,
  scale = 1,
  span = 150,
  color = "#3b82f6",
}: {
  kind: "magnet" | "loop" | "solenoid";
  strength: number; // 0..1
  direction?: 1 | -1;
  cx: number;
  cy: number;
  scale?: number;
  span?: number;
  color?: string;
}) {
  const uid = useId().replace(/[:]/g, "");
  const markerId = `fl-arr-${uid}`;
  const s = Math.max(0.05, Math.min(1, strength));
  const count = 2 + Math.round(s * 5); // 2..7 خطوط لكل جهة
  const dur = (3.2 - 2.4 * s).toFixed(2); // التدفق أسرع كلما كبر المجال

  const lines: string[] = [];

  if (kind === "magnet") {
    const m = 40; // نصف طول المغناطيس (وحدات محلية)
    for (let k = 0; k < count; k++) {
      const spread = 12 + k * 16;
      const reach = 62 + k * 22;
      const top = `M ${m} 0 C ${reach} ${-spread}, ${-reach} ${-spread}, ${-m} 0`;
      const bot = `M ${m} 0 C ${reach} ${spread}, ${-reach} ${spread}, ${-m} 0`;
      lines.push(direction === 1 ? top : reverse(top));
      lines.push(direction === 1 ? bot : reverse(bot));
    }
    lines.push(direction === 1 ? `M ${m} 0 L ${span} 0` : `M ${span} 0 L ${m} 0`);
    lines.push(direction === 1 ? `M ${-span} 0 L ${-m} 0` : `M ${-m} 0 L ${-span} 0`);
  }

  if (kind === "loop") {
    // خطوط تخترق مركز الملف الدائري وتنحني حوله (محور الملف أفقي)
    const dys: number[] = [0];
    for (let k = 1; k <= Math.floor(count / 2); k++) dys.push(k * 15, -k * 15);
    for (const dy of dys) {
      const bow = 1 + Math.abs(dy) / 34;
      const fwd = `M ${-span} ${dy} C -45 ${dy * bow}, 45 ${dy * bow}, ${span} ${dy}`;
      lines.push(direction === 1 ? fwd : reverse(fwd));
    }
  }

  if (kind === "solenoid") {
    const halfL = Math.min(span * 0.55, 95);
    for (let k = 0; k < count; k++) {
      const dy = count === 1 ? 0 : -26 + (52 / (count - 1)) * k;
      const fwd = `M ${-span} ${dy} L ${span} ${dy}`;
      lines.push(direction === 1 ? fwd : reverse(fwd));
    }
    for (const sign of [-1, 1]) {
      const dy = sign * (34 + count * 3);
      const out = `M ${halfL} ${sign * 28} C ${span * 0.5} ${dy * 1.6}, ${-span * 0.5} ${dy * 1.6}, ${-halfL} ${sign * 28}`;
      lines.push(direction === 1 ? reverse(out) : out);
    }
  }

  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      <defs>
        <marker id={markerId} markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M0,0 L8,4 L0,8 z" fill={color} transform={`scale(${Math.max(0.7, scale)})`} />
        </marker>
      </defs>
      {lines.map((d, i) => (
        <path
          key={i}
          d={d}
          fill="none"
          stroke={color}
          strokeWidth={1.6 / Math.max(0.5, scale)}
          strokeDasharray={`${9 / scale} ${7 / scale}`}
          markerEnd={`url(#${markerId})`}
          opacity={0.55 + 0.45 * s}
        >
          <animate attributeName="stroke-dashoffset" from="0" to={`${-16 / scale}`} dur={`${dur}s`} repeatCount="indefinite" />
        </path>
      ))}
    </g>
  );
}

/** قلب اتجاه مسار بسيط (M ثم C أو L) لعكس اتجاه المجال */
function reverse(d: string): string {
  const parts = d.match(/[MLC][^MLC]*/g) ?? [];
  const nums = parts.map((p) => p.slice(1).trim().split(/[ ,]+/).map(Number));
  if (nums.length < 2) return d;
  const first = nums[0];
  const lastSeg = parts[parts.length - 1][0];
  const last = nums[nums.length - 1];
  const endX = last[last.length - 2];
  const endY = last[last.length - 1];
  if (lastSeg === "L") return `M ${endX} ${endY} L ${first[0]} ${first[1]}`;
  const [, , c1x, c1y, c2x, c2y] = last;
  return `M ${endX} ${endY} C ${c2x} ${c2y}, ${c1x} ${c1y}, ${first[0]} ${first[1]}`;
}
