import React from "react";
import katex from "katex";

// Wrap runs of Latin/digits/math symbols in an LTR isolate so formulas don't get reordered inside Arabic text.
const RUN = /[A-Za-z0-9√ωπ∞|(\[][A-Za-z0-9²³⁴⁵⁶⁷⁸⁹⁰ⁿʳˣ₀-₉√ωπ∞≤≥≠±×÷=+−\-\/^_().!|:′'̄,\[\]\s]*[A-Za-z0-9²³⁴⁵⁶⁷⁸⁹⁰ⁿʳˣ₀-₉)!|′\]]|[A-Za-z0-9²³√ωπ∞|]/g;

// الحروف العربية جوه المعادلة: بنلفّها في \text{} عشان كل كلمة تبقى وحدة واحدة
// باتجاهها الصح. من غير كده محرك الاتجاه بيلمّ الكلمات والرموز اللي بينها في مقطع
// واحد ويقلب ترتيب المعادلة كلها (علامة التكامل تطلع في الناحية التانية).
// الأوامر نفسها (زي \frac أو \text) وأي أمر اسمه عربي زي \جا ما بتتلفّش،
// وإلا الشرطة المائلة بتتاكل ويطلع مكانها كلمة text على الشاشة.
const AR_TOKEN =
  /\\text\{[^}]*\}|\\[A-Za-z]+|\\[\u0600-\u06FF][^\s{}$\\]*|\\[^\s{}$\\]|[\u0621-\u063A\u0641-\u064A\u0671-\u06D3]+/g;
// أوامر LaTeX اللي اسمها حروف عربية (زي \جا و \ظتا) مش أوامر حقيقية، فكانت
// بتطلع حروف مبعترة. بنحوّلها لـ \text{جا} — بيتعرض كاسم دالة عربي متصل،
// والأمر بيتعزل اتجاهه زي أي كلمة عربية في معادلة.
const AR_COMMAND = /\\([\u0600-\u06FF][^\s{}$\\]*)/g;
function isolateArabic(src: string): string {
  if (!/[\u0600-\u06FF]/.test(src)) return src;
  return src
    .replace(AR_COMMAND, (_m, name: string) => `\\text{${name}}`)
    .replace(AR_TOKEN, (m) => {
      if (m.startsWith("\\")) return m;
      // حرف واحد (زي ع أو س) = رمز في معادلة: لازم ياخد اتجاه LTR عشان ما يقلبش
      // ترتيب الحدود والرموز حواليه. كلمة من حرفين أو أكتر = اسم/كلمة عربية:
      // تفضل RTL عشان حروفها تترسم متصلة صح.
      return m.length === 1 ? `\\textup{${m}}` : `\\text{${m}}`;
    });
}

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
    const html = katex.renderToString(isolateArabic(src), { throwOnError: false, strict: false, output: "html" });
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

// المعادلة اللي السطر كله بتاعها (زي «∫ ... دس = ......... + ث»): العربي فيها
// كلمة أو اتنين بس، فالسطر كله بيتعرض LTR — علامة التكامل تفضل في أول السطر
// والنقط في آخرها زي الكتاب — بدل ما العربي يقلب ترتيبه.
const ARABIC_LETTER = /[\u0621-\u063A\u0641-\u064A]/g;

export function Inline({ text }: { text: string }) {
  // الأسئلة والخيارات بتيجي من الملفات بصيغة $$...$$ — Inline بيرسم جوّه السطر،
  // فبنوحّدها لـ $...$ عشان الكسور والرموز تترسم بدل ما تطلع علامات $ زيادة.
  const raw = (text ?? "").replace(/\$\$/g, "$");
  const parts = splitMath(raw);
  const startsWithMath = /^\s*\$/.test(raw) && parts.some((p) => p.math);
  const plainArabic = (parts.filter((p) => !p.math).map((p) => p.text).join(" ").match(ARABIC_LETTER) || []).length;
  const equationLine = startsWithMath && plainArabic <= 6;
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
  if (equationLine) {
    return (
      <span dir="ltr" style={{ unicodeBidi: "isolate", display: "inline-block", maxWidth: "100%" }}>{out}</span>
    );
  }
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
