"use client";

import { useEffect, useRef, useState } from "react";
import type { QuizQuestion } from "@/lib/content/types";

/** العلامة اللي بتتعرض جنب الاختيار: نفس العلامة المطبوعة في صورة السؤال لو معروفة. */
export function markerOf(q: { optionMarkers?: string[] }, i: number): string {
  return q.optionMarkers?.[i] ?? ["أ", "ب", "ج", "د"][i] ?? "";
}

/**
 * الخيارات جوه صورة السؤال؟ (نص الخيارات فاضي في الداتا، والاختيارات مطبوعة
 * جوه الصورة نفسها). في الحالة دي الأزرار لازم تتعرض بعلامات الصورة نفسها
 * (أ/ب/ج/د أو ①②③④) ومعاها كلام واضح إن الاختيار جوه الصورة — مش زرار فاضي.
 */
export function optionsInsideImage(q: { options: string[] }): boolean {
  return q.options.length > 0 && q.options.every((o) => !o.trim());
}

/** نص الاختيار زي ما هو، ولو الاختيار جوه صورة السؤال بنعرض علامته المطبوعة. */
export function optionLabel(q: { options: string[]; optionMarkers?: string[] }, i: number | null): string {
  if (i === null || i === undefined) return "";
  const t = (q.options[i] ?? "").trim();
  return t || markerOf(q, i);
}

/**
 * صور الأشكال المرافقة للسؤال (سؤال الوزارة الأصلي): بتتعرض تحت نص السؤال وفوق
 * الخيارات. الدوس عليها بيفتحها على الشاشة كلها، وجوه المودال بيتكبّر بالصبعين
 * (pinch) أو بالدبل تابات، وبيتسحب بالإصبع. فيه علامة واضحة على الصورة إنها
 * بتتكبّر — من غيرها الطالب مش بيعرف إن فيه زووم أصلًا.
 */
export function QuestionFigures({ q }: { q: QuizQuestion }) {
  const figs = [...(q.image_path ? [q.image_path] : []), ...(q.figures ?? [])];
  const [zoom, setZoom] = useState<string | null>(null);
  const [scale, setScale] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<{ dist: number; scale: number; cx: number; cy: number; px: number; py: number } | null>(null);
  const drag = useRef<{ x: number; y: number; px: number; py: number } | null>(null);

  const resetZoom = () => {
    setScale(1);
    setPos({ x: 0, y: 0 });
    pointers.current.clear();
    pinch.current = null;
    drag.current = null;
  };

  const close = () => {
    setZoom(null);
    resetZoom();
  };

  useEffect(() => {
    if (!zoom) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoom]);

  const dist = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.hypot(a.x - b.x, a.y - b.y);

  function onPointerDown(e: React.PointerEvent) {
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      pinch.current = { dist: dist(a, b), scale, cx: (a.x + b.x) / 2, cy: (a.y + b.y) / 2, px: pos.x, py: pos.y };
      drag.current = null;
    } else if (pointers.current.size === 1 && scale > 1) {
      drag.current = { x: e.clientX, y: e.clientY, px: pos.x, py: pos.y };
    }
  }

  function onPointerMove(e: React.PointerEvent) {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 2 && pinch.current) {
      const [a, b] = [...pointers.current.values()];
      const next = Math.min(6, Math.max(1, (pinch.current.scale * dist(a, b)) / Math.max(pinch.current.dist, 1)));
      setScale(next);
      setPos({ x: pinch.current.px + ((a.x + b.x) / 2 - pinch.current.cx), y: pinch.current.py + ((a.y + b.y) / 2 - pinch.current.cy) });
    } else if (drag.current && pointers.current.size === 1 && scale > 1) {
      setPos({ x: drag.current.px + (e.clientX - drag.current.x), y: drag.current.py + (e.clientY - drag.current.y) });
    }
  }

  function onPointerUp(e: React.PointerEvent) {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) pinch.current = null;
    if (pointers.current.size === 0) drag.current = null;
  }

  if (!figs.length) return null;
  return (
    <div className="space-y-2 my-3">
      {figs.map((src, i) => (
        <div key={src + i} className="relative w-full max-w-md mx-auto">
          <button
            type="button"
            onClick={() => {
              resetZoom();
              setZoom(src);
            }}
            aria-label={`تكبير شكل السؤال ${i + 1}`}
            className="block w-full cursor-zoom-in p-0 bg-transparent"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={`شكل السؤال ${i + 1}`}
              loading="lazy"
              className="w-full rounded-xl border border-[var(--border)] bg-white"
            />
          </button>
          <span className="pointer-events-none absolute bottom-2 left-2 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-bold text-white">
            🔍 دوس للتكبير
          </span>
        </div>
      ))}
      {zoom ? (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-[90] bg-black/95">
          <div
            onClick={close}
            className="absolute inset-0 overflow-hidden"
            style={{ touchAction: "none" }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={zoom}
              alt="شكل السؤال مكبّر"
              onClick={(e) => e.stopPropagation()}
              onDoubleClick={(e) => {
                e.stopPropagation();
                if (scale > 1) resetZoom();
                else setScale(2.5);
              }}
              style={{
                transform: `translate(${pos.x}px, ${pos.y}px) scale(${scale})`,
                transformOrigin: "center center",
                transition: pinch.current ? "none" : "transform .12s ease-out",
              }}
              className="absolute left-1/2 top-1/2 max-w-none -translate-x-1/2 -translate-y-1/2 rounded-lg bg-white"
            />
          </div>
          <button
            type="button"
            onClick={close}
            className="absolute top-3 left-3 rounded-full bg-black/70 px-3 py-1 text-xs text-white"
          >
            إغلاق ✕
          </button>
          <span className="absolute top-3 right-3 rounded-full bg-black/60 px-3 py-1 text-xs text-white">
            كبّر بالصبعين أو دبل تاب
          </span>
          <span className="absolute bottom-3 right-3 rounded-full bg-black/60 px-3 py-1 text-[11px] text-white">
            {Math.round(scale * 100)}%
          </span>
        </div>
      ) : null}
    </div>
  );
}

/** سطر المصدر الظاهر تحت كل سؤال: مين اللي حط السؤال وأصله. */
export function SourceLine({ q }: { q: QuizQuestion }) {
  if (!q.source) return null;
  return (
    <p className="text-[11px] text-[var(--text-dim)] mt-3 leading-relaxed">
      المصدر: {q.sourceUrl ? (
        <a href={q.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline">{q.source}</a>
      ) : (
        q.source
      )}
      {q.bookHeading ? <> — الكتاب: {q.bookHeading}{q.bookPage ? ` (${q.bookPage})` : ""}</> : null}
    </p>
  );
}

/** صورة مفتاح الإجابة المطبوعة في ملف الوزارة + التصنيف + الملاحظة. */
export function AnswerKeyBlock({ q }: { q: QuizQuestion }) {
  return (
    <div className="mt-3">
      {q.difficulty ? (
        <p className="text-[11px] text-[var(--text-dim)]">التصنيف: {q.difficulty} — تصنيف بقواعد آلية مش مراجَع من مدرس.</p>
      ) : null}
      {q.note ? <p className="text-[11px] text-[var(--text-dim)] mt-1">ملاحظة: {q.note}</p> : null}
      {q.answerKey ? (
        <details className="mt-2">
          <summary className="text-xs text-[var(--accent)] cursor-pointer">{q.answerKeyLabel || "شوف صورة مفتاح الإجابة من ملف الوزارة"}</summary>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={q.answerKey}
            alt={q.answerKeyLabel || "مفتاح الإجابة من ملف الوزارة"}
            loading="lazy"
            className="mt-2 w-full rounded-xl border border-[var(--border)] bg-white"
          />
        </details>
      ) : null}
    </div>
  );
}
