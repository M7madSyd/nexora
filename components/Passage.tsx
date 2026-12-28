"use client";

/** القطعة/النص المشترك: بيتعرض فوق السؤال في كويز الدرس وفي الامتحان الشامل. */
export default function Passage({ text }: { text: string }) {
  const ar = /[\u0600-\u06FF]/.test(text);
  const lines = text.split("\n");
  const isVerse = ar && lines.length >= 2 && lines.some((l, i) => i > 0 && /^\s+\S/.test(l) && !/^\s/.test(lines[i - 1]));
  if (!isVerse) {
    return <div dir={ar ? "rtl" : "ltr"} className={`text-sm leading-relaxed mb-4 p-3 rounded-xl bg-black/20 max-h-72 overflow-y-auto whitespace-pre-line ${ar ? "text-right" : "text-left"}`}>{text}</div>;
  }
  const rows: { a: string; b?: string }[] = [];
  for (let i = 0; i < lines.length; i++) {
    const cur = lines[i];
    if (!cur.trim()) continue;
    const next = lines[i + 1];
    if (!/^\s/.test(cur) && next !== undefined && /^\s+\S/.test(next)) { rows.push({ a: cur.trim(), b: next.trim() }); i++; }
    else rows.push({ a: cur.trim() });
  }
  return (
    <div dir="rtl" className="text-[12.5px] sm:text-base leading-loose mb-4 px-1.5 py-2 sm:p-3 rounded-xl bg-black/20 max-h-80 overflow-y-auto">
      {rows.map((r, i) => (
        <div key={i} className="flex items-baseline justify-between gap-x-2 mb-1">
          <span className="flex-1 basis-0 text-center">{r.a}</span>
          {r.b !== undefined && <span className="flex-1 basis-0 text-center">{r.b}</span>}
        </div>
      ))}
    </div>
  );
}

