import Link from "@/components/HardLink";
import Icon from "@/components/Icon";
import { notFound } from "next/navigation";
import { getPhysicsChapter, PHYSICS_CHAPTERS } from "@/lib/physicsChapters";
import { LAB_META } from "@/lib/physicsLabs";
import { lawsForChapter } from "@/lib/lawSolvers";
import LawSolver from "@/components/LawSolver";
import type { Metadata } from "next";

export function generateStaticParams() {
  return PHYSICS_CHAPTERS.map((c) => ({ ch: c.id }));
}

export const dynamicParams = false;

export default async function PhysicsChapterPage({ params }: { params: Promise<{ ch: string }> }) {
  const { ch } = await params;
  const chapter = getPhysicsChapter(ch);
  if (!chapter) return notFound();
  return (
    <div>
      <Link href="/labs/physics" className="text-sm text-[var(--text-dim)] hover:text-[var(--text)]">→ كل أبواب معمل الفيزياء</Link>
      <h1 className="text-2xl font-black mt-1 mb-1">{chapter.icon} {chapter.title}</h1>
      <p className="text-[var(--text-dim)] text-sm mb-5">{chapter.desc}</p>
      <div className="card p-4 mb-5">
        <div className="flex items-center justify-between gap-2 mb-3">
          <h2 className="font-black inline-flex items-center gap-1.5"><Icon name="labs" size={18} /> تجارب الباب ({chapter.labs.length})</h2>
          <Link href={`/subjects/physics/phys-book-${ch}`} className="chip text-xs shrink-0 inline-flex items-center gap-1"><Icon name="book" size={14} /> درس الكتاب</Link>
        </div>
        <div className="grid sm:grid-cols-2 gap-2">
          {chapter.labs.map((id, i) => {
            const meta = LAB_META[id];
            return (
              <Link key={id} href={`/labs/physics/${chapter.id}/${id}`} className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] hover:border-[var(--accent)] transition-colors block">
                <p className="font-bold text-sm mb-1">{i + 1}. {meta ? meta.title : id}</p>
                {meta && <p className="text-xs text-[var(--text-dim)]" dir="ltr">{meta.law}</p>}
                {meta && <span className="chip text-[10px] mt-1 inline-block">{meta.level}</span>}
              </Link>
            );
          })}
        </div>
      </div>

      {lawsForChapter(ch).length > 0 && <div className="mb-5"><LawSolver lawIds={lawsForChapter(ch).map((l) => l.id)} /></div>}
    </div>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ ch: string }> }): Promise<Metadata> {
  const { ch } = await params;
  const chapter = getPhysicsChapter(ch);
  if (!chapter) return {};
  const title = `معمل ${chapter.title}`;
  const desc = `محاكاة تفاعلية لفيزياء تالتة ثانوي: ${chapter.title}`;
  const url = `/labs/physics/${chapter.id}`;
  return {
    title,
    description: desc,
    alternates: { canonical: url },
    openGraph: { title, description: desc, url, siteName: "هذاكر معاك", locale: "ar_EG", type: "website" },
  };
}
