import React from "react";
import katex from "katex";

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

/** LaTeX بين علامتي $...$ يترسم بـ KaTeX، والباقي بيتعزل اتجاهه لو عربي. */
function mathNode(src: string, key: number) {
  try {
    const html = katex.renderToString(src, { throwOnError: false, strict: false, output: "html" });
    return (
      <bdi
        key={"m" + key}
        dir="ltr"
        className="katex-wrap"
        style={{ unicodeBidi: "isolate" }}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  } catch {
    return <bdi key={"m" + key} dir="ltr">${src}$</bdi>;
  }
}

function bidiNodes(text: string, keyBase: string): React.ReactNode[] {
  if (!/[\u0600-\u06FF]/.test(text)) return [text];
  const out: React.ReactNode[] = [];
  let last = 0, m: RegExpExecArray | null, k = 0;
  const re = new RegExp(RUN.source, "g");
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(<bdi key={keyBase + k++} dir="ltr" style={{ unicodeBidi: "isolate" }}>{m[0]}</bdi>);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function splitMath(text: string): { math: boolean; text: string }[] {
  const dollars = (text.match(/\$/g) || []).length;
  if (dollars < 2 || dollars % 2 !== 0) return [{ math: false, text }];
  const parts: { math: boolean; text: string }[] = [];
  const re = /\$([^$]+)\$/g;
  let last = 0, m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push({ math: false, text: text.slice(last, m.index) });
    parts.push({ math: true, text: m[1] });
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push({ math: false, text: text.slice(last) });
  return parts;
}

/** A formula with a stacked fraction is too tall to sit inside a sentence line. */
function hasFraction(src: string): boolean {
  return /\\(d|t)?frac\b/.test(src);
}

export function Inline({ text }: { text: string }) {
  // الأسئلة والخيارات بتيجي من الملفات بصيغة $$...$$ — Inline بيرسم جوّه السطر،
  // فبنوحّدها لـ $...$ عشان الكسور والرموز تترسم بدل ما تطلع علامات $ زيادة.
  const parts = splitMath((text ?? "").replace(/\$\$/g, "$"));
  if (parts.length === 1 && !parts[0].math) return <>{bidiNodes(parts[0].text, "b")}</>;
  const out: React.ReactNode[] = [];
  parts.forEach((p, i) => {
    if (p.math && hasFraction(p.text)) {
      // own centred line, so the fraction is never squeezed into a sentence
      out.push(
        <span key={"kb" + i} className="katex-block" dir="ltr" style={{ unicodeBidi: "isolate" }}>
          {mathNode(p.text, i)}
        </span>
      );
    } else if (p.math) {
      out.push(mathNode(p.text, i));
    } else {
      out.push(<React.Fragment key={"t" + i}>{bidiNodes(p.text, "b" + i)}</React.Fragment>);
    }
  });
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
