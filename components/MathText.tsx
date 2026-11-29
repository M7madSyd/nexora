import React from "react";

// Wrap runs of Latin/digits/math symbols in an LTR isolate so formulas don't get reordered inside Arabic text.
const RUN = /[A-Za-z0-9√ωπ∞|(\[][A-Za-z0-9²³⁴⁵⁶⁷⁸⁹⁰ⁿʳˣ₀-₉√ωπ∞≤≥≠±×÷=+−\-\/^_().!|:′'̄,\[\]\s]*[A-Za-z0-9²³⁴⁵⁶⁷⁸⁹⁰ⁿʳˣ₀-₉)!|′\]]|[A-Za-z0-9²³√ωπ∞|]/g;

function frac(s: string, key: string) {
  // {num|den} => stacked fraction
  const parts: React.ReactNode[] = [];
  const re = /\{([^{}|]+)\|([^{}|]+)\}/g;
  let last = 0, m: RegExpExecArray | null, i = 0;
  while ((m = re.exec(s))) {
    if (m.index > last) parts.push(s.slice(last, m.index));
    parts.push(
      <span key={key + "f" + i++} className="inline-flex flex-col items-center align-middle mx-1 leading-tight">
        <span className="px-1 border-b border-current">{m[1]}</span>
        <span className="px-1">{m[2]}</span>
      </span>
    );
    last = m.index + m[0].length;
  }
  if (last < s.length) parts.push(s.slice(last));
  return parts;
}

export function Inline({ text }: { text: string }) {
  if (!/[\u0600-\u06FF]/.test(text)) return <>{text}</>;
  const out: React.ReactNode[] = [];
  let last = 0, m: RegExpExecArray | null, k = 0;
  const re = new RegExp(RUN.source, "g");
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(<bdi key={k++} dir="ltr" style={{ unicodeBidi: "isolate" }}>{m[0]}</bdi>);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

// "$$ ..." => centered LTR formula block; otherwise a normal line.
export default function MathLine({ text }: { text: string }) {
  if (text.startsWith("$$")) {
    return (
      <span dir="ltr" className="block w-full text-center text-base font-bold my-1 py-2 px-3 rounded-lg bg-black/20 overflow-x-auto" style={{ unicodeBidi: "isolate" }}>
        {frac(text.slice(2).trim(), "x")}
      </span>
    );
  }
  return <span><Inline text={text} /></span>;
}
