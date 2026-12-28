"use client";

import { useMemo, useState } from "react";
import type { ModelPaper, ModelItem } from "@/lib/content/model-paper-types";
import { Inline } from "./MathText";

type Flat = { item: ModelItem; sectionLabel: string; sectionKey: string };

export default function ModelPaperExam({ paper }: { paper: ModelPaper }) {
  const flat = useMemo<Flat[]>(
    () =>
      paper.sections.flatMap((s) => s.items.map((item) => ({ item, sectionLabel: s.label, sectionKey: s.key }))),
    [paper]
  );
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<(number | null)[]>(() => flat.map(() => null));
  const [done, setDone] = useState(false);

  const scoredIdx = useMemo(
    () => flat.map((f, i) => (f.item.correctIndex >= 0 ? i : -1)).filter((i) => i >= 0),
    [flat]
  );
  const scoredMarks = useMemo(
    () => scoredIdx.reduce((n, i) => n + flat[i].item.marks, 0),
    [scoredIdx, flat]
  );
  const earned = useMemo(
    () =>
      scoredIdx.reduce(
        (n, i) => (picked[i] !== null && picked[i] === flat[i].item.correctIndex ? n + flat[i].item.marks : n),
        0
      ),
    [scoredIdx, picked, flat]
  );
  const answered = picked.filter((p) => p !== null).length;

  const structure = (
    <div className="card p-4 mb-4 text-sm">
      <p className="font-black mb-2">
        شكل الورقة: {flat.length} بندًا معروضًا • {scoredIdx.length} بتصحيح آلي • المجموع المطبوع على البنود{" "}
        {paper.marksTotal}
        {paper.specTotal && paper.specTotal !== paper.marksTotal ? ` • مجموع المواصفة ${paper.specTotal}` : ""} •{" "}
        {paper.durationNote
          ? paper.durationNote
          : paper.durationMinutes
            ? `الوقت ${paper.durationMinutes} دقيقة`
            : "الوقت مش مطبوع في المصدر"}
      </p>
      <table className="w-full text-xs">
        <thead>
          <tr className="text-[var(--text)]">
            <th className="text-right p-1">القسم</th>
            <th className="p-1">أسئلة</th>
            <th className="p-1">درجات</th>
            <th className="p-1">داخل الدرجة</th>
          </tr>
        </thead>
        <tbody>
          {paper.sections.map((s) => {
            const marks = s.marksStated ?? s.items.reduce((n, it) => n + it.marks, 0);
            const scored = s.items.filter((it) => it.correctIndex >= 0).length;
            return (
              <tr key={s.key} className={scored < s.items.length ? "text-[var(--bad)]" : ""}>
                <td className="text-right p-1">
                  {s.label}
                  {s.shortfall ? <span className="block text-[10px]">{s.shortfall}</span> : null}
                </td>
                <td className="p-1 text-center">{s.items.length}</td>
                <td className="p-1 text-center">{marks}</td>
                <td className="p-1 text-center">{scored}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {paper.sectionsNote ? (
        <p className="text-[11px] text-[var(--text-dim)] mt-2">{paper.sectionsNote}</p>
      ) : null}
    </div>
  );

  const realMarksCard = paper.realMarks ? (
    <div className="card p-4 mb-4 text-sm">
      <p className="font-black mb-1">درجات امتحان ٢٠٢٦ الحقيقي سؤالًا سؤالًا</p>
      <p className="text-xs text-[var(--text-dim)] mb-2">
        الورقة الحقيقية ٥٥ سؤالًا على ٨٠ درجة (٥١ موضوعي = ٧٠ + ٤ مقالي = ١٠). المضاف هنا {paper.realMarks.marksReadable} درجة؛{" "}
        {paper.realMarks.missingQuestions.length} أسئلة (س{paper.realMarks.missingQuestions.join("، س")}) مش مضافة
        = {paper.realMarks.missingMarks} درجات، فمفيش ورقة تدّعي ٨٠ كاملة.
      </p>
      <details>
        <summary className="cursor-pointer text-xs font-bold">افتح جدول الـ٥٥ سؤال</summary>
        <table className="w-full text-[11px] mt-2">
          <thead>
            <tr className="text-[var(--text)]">
              <th className="text-right p-1">س</th>
              <th className="p-1">درجة</th>
              <th className="text-right p-1">المحتوى</th>
            </tr>
          </thead>
          <tbody>
            {paper.realMarks.rows.map((r) => (
              <tr key={r.q} className={r.inScan ? "" : "text-[var(--bad)]"}>
                <td className="text-right p-1">{r.q}</td>
                <td className="p-1 text-center">{r.marks ?? "—"}</td>
                <td className="text-right p-1">{r.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="text-[10px] text-[var(--text-dim)] mt-2">{paper.realMarks.source}</p>
      </details>
    </div>
  ) : null;

  const caveats = paper.caveats.filter(Boolean).length ? (
    <div className="card p-3 mb-3 text-xs space-y-1">
      {paper.caveats.filter(Boolean).map((c) => (
        <p key={c} className="text-[var(--text-dim)]">• {c}</p>
      ))}
    </div>
  ) : null;

  if (done) {
    return (
      <div>
        {caveats}
        {realMarksCard}
        {structure}
        <div className="card p-6 text-center mb-4">
          <h2 className="text-2xl font-black mb-1">
            نتيجتك: {earned} من {scoredMarks} درجة
          </h2>
          <p className="text-xs text-[var(--text-dim)] mt-1">
            الدرجة دي من الأسئلة اللي ليها إجابة مؤكدة بس. الأسئلة المقالية واللي مفتاحها مش متاح معروضة تحت للمراجعة ومش محسوبة.
          </p>
        </div>
        <h3 className="font-black mb-3">مراجعة كل الأسئلة:</h3>
        <div className="space-y-3">
          {flat.map(({ item, sectionLabel }, i) => {
            const p = picked[i];
            const scored = item.correctIndex >= 0;
            const ok = scored && p === item.correctIndex;
            return (
              <div key={item.id + i} className={`card p-4 text-sm ${scored && !ok ? "border !border-[var(--bad)]" : ""}`}>
                <p className="text-[10px] text-[var(--text-dim)] mb-1">{sectionLabel}</p>
                <p className="font-bold mb-2" style={{ unicodeBidi: "plaintext" }}>
                  {scored ? (ok ? "✓" : "✗") : "•"} {item.number}.{" "}
                  {item.question ? <Inline text={item.question} /> : null}
                </p>
                <ItemFigures item={item} />
                {scored ? (
                  <>
                    {!ok && (
                      <p className="text-[var(--bad)] mb-1">
                        إجابتك: {p === null ? "سيبتها من غير إجابة" : optionText(item, p)}
                      </p>
                    )}
                    <p className="text-[var(--good)]">✓ الصح: {optionText(item, item.correctIndex)}</p>
                  </>
                ) : (
                  <p className="text-[var(--text-dim)] text-xs mb-1">السؤال ده مش داخل الدرجة الآلية.</p>
                )}
                {item.explanation ? <p className="text-xs mt-2">{item.explanation}</p> : null}
                {item.note ? <p className="text-[11px] text-[var(--text-dim)] mt-1">{item.note}</p> : null}
                {item.answerKey ? (
                  <details className="mt-2">
                    <summary className="text-xs text-[var(--accent)] cursor-pointer">
                      {item.answerKeyLabel || "شوف صورة مفتاح الإجابة"}
                    </summary>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.answerKey} alt={item.answerKeyLabel || "مفتاح الإجابة"} loading="lazy" className="mt-2 w-full rounded-xl border border-[var(--border)] bg-white" />
                  </details>
                ) : null}
                <p className="text-[11px] text-[var(--text-dim)] mt-2">{item.source}</p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const cur = flat[idx];
  const item = cur.item;
  const scored = item.correctIndex >= 0;

  return (
    <div>
      {caveats}
      {structure}
      {realMarksCard}
      {idx === 0 || cur.sectionKey !== flat[idx - 1].sectionKey ? (
        <div className="card p-3 mb-3 border !border-[var(--accent)]">
          <p className="font-black text-sm">{cur.sectionLabel}</p>
        </div>
      ) : null}
      <div className="flex items-center justify-between mb-3 text-sm text-[var(--text-dim)]">
        <span>
          سؤال {flat[idx].item.number} من الورقة • {idx + 1} من {flat.length} معروض • جاوبت {answered}
        </span>
        <span className="chip">✓ {earned} من {scoredMarks}</span>
      </div>
      <div className="card p-5">
        <p className="text-[11px] text-[var(--text-dim)] mb-1">
          سؤال {item.number} • {item.marks} درجة {scored ? "" : "• مش داخل الدرجة"}
        </p>
        {item.question ? (
          <p className="text-lg font-bold leading-relaxed mb-2" style={{ unicodeBidi: "plaintext" }}>
            <Inline text={item.question} />
          </p>
        ) : null}
        <ItemFigures item={item} />
        {item.options.length > 0 && item.options.every((o) => !o.trim()) ? (
          <p className="text-xs text-[var(--text-dim)] mt-3 mb-1">
            الخيارات جوه الصورة — اختار الحرف ({(item.optionMarkers || "أ ب ج د").trim().split(/\s+/).join("/")}) اللي جنب إجابتك.
          </p>
        ) : null}
        {scored ? (
          <div className="space-y-3 mt-4">
            {item.options.map((opt, i) => {
              const sel = picked[idx] === i;
              return (
                <button
                  key={i}
                  onClick={() => setPicked((prev) => prev.map((v, vi) => (vi === idx ? i : v)))}
                  className={`card p-4 w-full text-right font-bold transition hover:border-[var(--accent)] ${sel ? "!border-[var(--accent)]" : ""}`}
                >
                  <span className="ml-2 font-black">{(item.optionMarkers || "أ ب ج د").split(" ")[i] || i + 1}.</span>
                  {opt ? (
                    <Inline text={opt} />
                  ) : (
                    <span className="text-[var(--text-dim)] font-normal">
                      الخيار ({(item.optionMarkers || "أ ب ج د").split(" ")[i] || i + 1}) جوه الصورة
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ) : (
          <p className="text-xs text-[var(--text-dim)] mt-3">{item.note || "السؤال ده مش داخل الدرجة الآلية."}</p>
        )}
        <div className="flex gap-2 mt-5">
          <button onClick={() => setIdx((i) => Math.max(0, i - 1))} disabled={idx === 0} className="btn btn-ghost flex-1 disabled:opacity-40">
            → السابق
          </button>
          {idx + 1 < flat.length ? (
            <button onClick={() => setIdx((i) => i + 1)} className="btn btn-primary flex-1">التالي ←</button>
          ) : (
            <button onClick={() => { setDone(true); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="btn btn-primary flex-1">
              سلّم الورقة
            </button>
          )}
        </div>
      </div>
      <button onClick={() => { setDone(true); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="w-full text-center text-xs text-[var(--text-dim)] mt-3 underline">
        تسليم الورقة الآن
      </button>
    </div>
  );
}

function optionText(item: ModelItem, i: number) {
  const marker = (item.optionMarkers || "أ ب ج د").split(" ")[i] || String(i + 1);
  const text = item.options[i];
  return text ? `${marker}) ${text}` : `الاختيار ${marker}`;
}

function ItemFigures({ item }: { item: ModelItem }) {
  if (!item.figures?.length) return null;
  return (
    <div className="space-y-2 mt-2">
      {item.figures.map((f) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={f} src={f} alt="" loading="lazy" className="w-full rounded-xl border border-[var(--border)] bg-white" />
      ))}
    </div>
  );
}
