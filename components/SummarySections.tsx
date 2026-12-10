"use client";

import { useEffect, useState } from "react";
import type { SummarySection } from "@/lib/content/summaries/types";
import { Inline } from "./MathText";
import EssayGrader from "./EssayGrader";

const KIND_LABEL: Record<string, { label: string; icon: string; cls: string }> = {
  idea: { label: "فكرة", icon: "💡", cls: "border-[var(--accent)]/40" },
  rule: { label: "قاعدة", icon: "📐", cls: "border-sky-500/40" },
  step: { label: "خطوات", icon: "🧭", cls: "border-emerald-500/40" },
  warning: { label: "خد بالك", icon: "⚠️", cls: "border-amber-500/50" },
};

/** الشكل الواحد (figure) وأي أشكال إضافية (figures) بيتعرضوا بنفس الشكل. */
function Figs({ one, many }: { one?: { src: string; alt?: string; caption?: string; bookPage?: string }; many?: { src: string; alt?: string; caption?: string; bookPage?: string }[] }) {
  const list = [...(one ? [one] : []), ...(many ?? [])];
  if (!list.length) return null;
  return (
    <>
      {list.map((f, i) => (
        <Fig key={`${f.src}-${i}`} {...f} />
      ))}
    </>
  );
}

function Fig({ src, alt, caption, bookPage }: { src: string; alt?: string; caption?: string; bookPage?: string }) {
  return (
    <figure className="my-2">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt ?? caption ?? ""} loading="lazy" className="w-full rounded-lg border border-[var(--border)] bg-white" />
      {(caption || bookPage) && (
        <figcaption className="text-xs text-[var(--text-dim)] mt-1">
          {caption}
          {bookPage ? <span className="whitespace-nowrap"> (ص {bookPage})</span> : null}
        </figcaption>
      )}
    </figure>
  );
}

/**
 * Sections as an accordion: the first one is open so the page is readable on a
 * phone without scrolling past everything, and a direct link (#section-id) opens
 * that section instead.
 */
export default function SummarySections({
  sections,
  quizId,
  subjectId,
}: {
  sections: SummarySection[];
  /** بند التظلم والتصحيح بيحتاجوا معرّف ثابت للسؤال */
  quizId?: string;
  subjectId?: string;
}) {
  const [open, setOpen] = useState<Record<string, boolean>>(() =>
    sections.reduce<Record<string, boolean>>((acc, s, i) => {
      acc[s.id] = i === 0;
      return acc;
    }, {})
  );

  // A formula wider than the line reads as a broken expression on a phone:
  // shrink it a little, and if it still does not fit give it its own centred
  // line. Measured from scratch each run (and only after the KaTeX fonts have
  // loaded, otherwise fallback metrics mark short formulas as wide).
  useEffect(() => {
    let cancelled = false;
    const fit = () => {
      if (cancelled) return;
      document.querySelectorAll<HTMLElement>(".katex-wrap").forEach((el) => {
        el.classList.remove("is-tight", "is-wide");
        // a closed section has no layout width yet; it gets measured when it opens
        if (el.clientWidth === 0) return;
        if (el.scrollWidth > el.clientWidth + 1) {
          el.classList.add("is-tight");
          if (el.scrollWidth > el.clientWidth + 1) el.classList.add("is-wide");
        }
      });
    };
    const run = () => {
      fit();
      window.setTimeout(fit, 150);
    };
    if (typeof document !== "undefined" && document.fonts?.ready) document.fonts.ready.then(run);
    else run();
    const t = window.setTimeout(fit, 900);
    window.addEventListener("resize", fit);
    return () => {
      cancelled = true;
      window.clearTimeout(t);
      window.removeEventListener("resize", fit);
    };
  }, [open, sections]);

  useEffect(() => {
    const applyHash = () => {
      const id = decodeURIComponent(window.location.hash.replace(/^#/, ""));
      if (!id) return;
      if (!sections.some((s) => s.id === id)) return;
      setOpen((prev) => ({ ...prev, [id]: true }));
      // let the section render open before scrolling to it
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ block: "start" });
      });
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, [sections]);

  return (
    <>
      {sections.map((s) => {
        const isOpen = !!open[s.id];
        return (
          <section key={s.id} id={s.id} className="mb-3 scroll-mt-20">
            <details
              className="card p-0 overflow-hidden"
              open={isOpen}
              onToggle={(e) => {
                const el = e.currentTarget as HTMLDetailsElement;
                setOpen((prev) => (prev[s.id] === el.open ? prev : { ...prev, [s.id]: el.open }));
              }}
            >
              <summary className="cursor-pointer p-4 font-black text-lg flex items-center justify-between gap-2">
                <span>{s.title}</span>
                <span className="text-xs font-normal text-[var(--text-dim)] whitespace-nowrap">
                  {s.bookPages ? `ص ${s.bookPages}` : ""} {s.exercises.length ? `• ${s.exercises.length} تمرين` : ""}
                </span>
              </summary>
              <div className="px-4 pb-4">
                <Figs one={s.figure} many={s.figures} />
                <div className="space-y-2">
                  {s.keyPoints.map((k, i) => {
                    const st = KIND_LABEL[k.kind] ?? KIND_LABEL.idea;
                    return (
                      <div key={i} className={`card p-3 !border ${st.cls}`}>
                        <div className="mb-1"><span className="chip text-[10px]">{st.icon} {st.label}</span></div>
                        <p className="leading-loose"><Inline text={k.text} /></p>
                        {k.steps?.length ? (
                          <ol className="list-decimal pr-5 mt-2 space-y-1 text-[var(--text-dim)]">
                            {k.steps.map((x, j) => (<li key={j}><Inline text={x} /></li>))}
                          </ol>
                        ) : null}
                        <Figs one={k.figure} many={k.figures} />
                        {k.bookPage ? <p className="text-[11px] text-[var(--text-dim)] mt-2">صفحة الكتاب: ص {k.bookPage}</p> : null}
                      </div>
                    );
                  })}
                </div>

                {s.definitions?.length ? (
                  <div className="card p-3 mt-3">
                    <p className="font-bold mb-2">تعريفات</p>
                    <dl className="space-y-1">
                      {s.definitions.map((d, i) => (
                        <div key={i} className="mb-1">
                          <dt className="inline font-bold">{d.term}: </dt>
                          <dd className="inline"><Inline text={d.text} /></dd>
                          {d.bookPage ? <p className="text-[11px] text-[var(--text-dim)] mt-0.5">صفحة الكتاب: ص {d.bookPage}</p> : null}
                        </div>
                      ))}
                    </dl>
                  </div>
                ) : null}

                {s.formulas?.length ? (
                  <div className="card p-3 mt-3">
                    <p className="font-bold mb-2">قوانين</p>
                    <ul className="space-y-1">
                      {s.formulas.map((f, i) => (
                        <li key={i}>
                          <Inline text={f.text} />
                          {f.meaning ? <span className="text-[var(--text-dim)]"> — <Inline text={f.meaning} /></span> : null}
                          {f.unit ? <span className="text-[var(--text-dim)]"> ({f.unit})</span> : null}
                          {f.bookPage ? <p className="text-[11px] text-[var(--text-dim)] mt-0.5">صفحة الكتاب: ص {f.bookPage}</p> : null}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {s.exercises.length ? (
                  <div className="mt-3 space-y-2">
                    <p className="font-bold">تمارين مهمة</p>
                    {s.exercises.map((x) => (
                      <details key={x.id} className="card p-3">
                        <summary className="cursor-pointer font-bold">
                          <Inline text={x.question} />
                        </summary>
                        <Figs one={x.figure} many={x.figures} />
                        {x.steps?.length ? (
                          <ol className="list-decimal pr-5 mt-2 space-y-1 text-[var(--text-dim)]">
                            {x.steps.map((y, j) => (<li key={j}><Inline text={y} /></li>))}
                          </ol>
                        ) : null}
                        <p className="mt-2 text-[var(--good)]">الإجابة: <Inline text={x.answer} /></p>
                        <p className="text-[11px] text-[var(--text-dim)] mt-2">
                          {x.difficulty ? `${x.difficulty}` : ""}{x.bookPage ? ` • صفحة الكتاب: ص ${x.bookPage}` : ""}
                        </p>
                        {x.difficulty === "مقالي" && quizId && subjectId ? (
                          <EssayGrader
                            subjectId={subjectId}
                            quizId={quizId}
                            questionId={x.id}
                            questionText={x.question}
                            maxMarks={100}
                            percent
                          />
                        ) : null}
                      </details>
                    ))}
                  </div>
                ) : null}
              </div>
            </details>
          </section>
        );
      })}

      <div className="flex flex-wrap gap-2 mt-6">
        {sections.map((s) => (
          <a key={s.id} href={`#${s.id}`} className="chip text-xs">{s.title}</a>
        ))}
      </div>
    </>
  );
}
