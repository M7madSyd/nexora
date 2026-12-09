import Link from "@/components/HardLink";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { summaryBooks, getSummaryChapter } from "@/lib/content/summaries";
import { Inline } from "@/components/MathText";

export const dynamic = "force-static";

export function generateStaticParams() {
  return summaryBooks().flatMap((b) => b.chapters.map((c) => ({ book: b.id, chapter: c.id })));
}

export async function generateMetadata({ params }: { params: Promise<{ book: string; chapter: string }> }): Promise<Metadata> {
  const { book: b, chapter: c } = await params;
  const hit = getSummaryChapter(b, c);
  if (!hit) return { title: "ملخص" };
  return {
    title: `${hit.chapter.title} — ملخص ${hit.book.title}`,
    description: hit.chapter.intro ?? `ملخص ${hit.chapter.title}`,
    alternates: { canonical: `/summaries/book/${hit.book.id}/${hit.chapter.id}` },
  };
}

const KIND_LABEL: Record<string, { label: string; icon: string; cls: string }> = {
  idea: { label: "فكرة", icon: "💡", cls: "border-[var(--accent)]/40" },
  rule: { label: "قاعدة", icon: "📐", cls: "border-sky-500/40" },
  step: { label: "خطوات", icon: "🧭", cls: "border-emerald-500/40" },
  warning: { label: "خد بالك", icon: "⚠️", cls: "border-amber-500/50" },
};

function Fig({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  return (
    <figure className="my-2">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading="lazy" className="w-full rounded-lg border border-[var(--border)] bg-white" />
      {caption && <figcaption className="text-xs text-[var(--text-dim)] mt-1">{caption}</figcaption>}
    </figure>
  );
}

export default async function SummaryChapterPage({ params }: { params: Promise<{ book: string; chapter: string }> }) {
  const { book: b, chapter: c } = await params;
  const hit = getSummaryChapter(b, c);
  if (!hit) notFound();
  const { book, chapter } = hit;
  return (
    <div dir="rtl" className="text-[17px] leading-loose">
      <Link href={`/summaries/book/${book.id}`} className="text-sm text-[var(--text-dim)]">→ {book.title}</Link>
      <h1 className="text-2xl font-black mt-2 mb-1">{chapter.title}</h1>
      <p className="text-xs text-[var(--text-dim)] mb-4">
        ملخص — المصدر: {book.source.book}
        {book.source.note ? ` (${book.source.note})` : ""}
      </p>
      {chapter.intro && <p className="text-sm leading-loose mb-4"><Inline text={chapter.intro} /></p>}

      {chapter.sections.map((s) => (
        <section key={s.id} id={s.id} className="mb-6">
          <h2 className="font-black text-lg mb-1">{s.title}</h2>
          {s.bookPages && <p className="text-xs text-[var(--text-dim)] mb-2">صفحات الكتاب: {s.bookPages}</p>}

          <div className="space-y-2">
            {s.keyPoints.map((k, i) => {
              const st = KIND_LABEL[k.kind] ?? KIND_LABEL.idea;
              return (
                <div key={i} className={`card p-3 !border ${st.cls}`}>
                  <span className="chip text-[10px] ml-1">{st.icon} {st.label}</span>
                  <span className="leading-loose"><Inline text={k.text} /></span>
                  {k.steps?.length ? (
                    <ol className="list-decimal pr-5 mt-2 space-y-1 text-[var(--text-dim)]">
                      {k.steps.map((x, j) => (<li key={j}><Inline text={x} /></li>))}
                    </ol>
                  ) : null}
                  {k.figure && <Fig {...k.figure} />}
                </div>
              );
            })}
          </div>

          {s.definitions?.length ? (
            <div className="card p-3 mt-3">
              <p className="font-bold mb-2">تعريفات</p>
              <dl className="space-y-1">
                {s.definitions.map((d, i) => (
                  <div key={i}><dt className="inline font-bold">{d.term}: </dt><dd className="inline"><Inline text={d.text} /></dd></div>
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
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {s.exercises.length ? (
            <div className="mt-3 space-y-2">
              <p className="font-bold">تمارين مهمة</p>
              {s.exercises.map((x, i) => (
                <details key={x.id} className="card p-3">
                  <summary className="cursor-pointer font-bold">
                    <Inline text={x.question} />
                  </summary>
                  {x.figure && <Fig {...x.figure} />}
                  {x.steps?.length ? (
                    <ol className="list-decimal pr-5 mt-2 space-y-1 text-[var(--text-dim)]">
                      {x.steps.map((y, j) => (<li key={j}><Inline text={y} /></li>))}
                    </ol>
                  ) : null}
                  <p className="mt-2 text-[var(--good)]">الإجابة: <Inline text={x.answer} /></p>
                  <p className="text-[10px] text-[var(--text-dim)] mt-1">
                    {x.difficulty ? `${x.difficulty}` : ""}{x.bookPage ? ` • صفحة ${x.bookPage}` : ""}
                  </p>
                </details>
              ))}
            </div>
          ) : null}
        </section>
      ))}

      <div className="flex gap-2 mt-6">
        {chapter.sections.map((s) => (
          <a key={s.id} href={`#${s.id}`} className="chip text-xs">{s.title}</a>
        ))}
      </div>
    </div>
  );
}
