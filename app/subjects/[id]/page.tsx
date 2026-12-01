import Link from "@/components/HardLink";
import Icon, { SUBJECT_ICONS } from "@/components/Icon";
import { notFound } from "next/navigation";
import { getSubject } from "@/lib/content";
import type { Metadata } from "next";

export default async function SubjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const subject = getSubject(id);
  if (!subject) return notFound();
  return (
    <div>
      <Link href="/subjects" className="text-sm text-[var(--text-dim)]">→ كل المواد</Link>
      <div className="flex items-center gap-3 mt-2 mb-5">
        <span className="text-[var(--accent)]"><Icon name={SUBJECT_ICONS[subject.id] ?? "book"} size={38} strokeWidth={1.6} /></span>
        <div>
          <h1 className="text-2xl font-black">{subject.title}</h1>
          <p className="text-sm text-[var(--text-dim)]">{subject.description}</p>
        </div>
      </div>
      {(() => {
        const row = (l: (typeof subject.lessons)[number], n: number) => (
          <Link key={l.id} href={`/subjects/${subject.id}/${l.id}`} className="card p-4 flex items-center gap-3 hover:border-[var(--accent)] transition">
            <span className="w-8 h-8 rounded-full bg-[var(--bg-soft)] border border-[var(--border)] flex items-center justify-center font-black text-sm">{n}</span>
            <div className="flex-1">
              <h2 className="font-bold">{l.title}</h2>
              <p className="text-xs text-[var(--text-dim)]">{l.quiz.length > 0 ? `${l.quiz.length} سؤال + مراجعة` : "شرح فقط"}</p>
            </div>
            {l.status && <span className="chip">{l.status}</span>}
          </Link>
        );
        const cleanGroup = (name: string) => name.replace(/^[\p{Extended_Pictographic}\u2600-\u27BF\u2B00-\u2BFF\uFE0F\u200D\s]+/u, "").trim();
        const groups: { name: string; items: typeof subject.lessons }[] = [];
        const flat: typeof subject.lessons = [];
        for (const l of subject.lessons) {
          if (!l.group) { flat.push(l); continue; }
          const gname = cleanGroup(l.group);
          let g = groups.find((x) => x.name === gname);
          if (!g) { g = { name: gname, items: [] }; groups.push(g); }
          g.items.push(l);
        }
        return (
          <div className="space-y-3">
            {groups.map((g, gi) => (
              <details key={g.name} className="card p-3" open={gi === 0}>
                <summary className="cursor-pointer font-black flex items-center justify-between">
                  <span>{g.name}</span>
                  <span className="text-xs text-[var(--text-dim)]">{g.items.length} درس · {g.items.reduce((n, l) => n + l.quiz.length, 0)} سؤال</span>
                </summary>
                <div className="space-y-3 mt-3">{g.items.map((l, i) => row(l, i + 1))}</div>
              </details>
            ))}
            {flat.map((l, i) => row(l, i + 1))}
          </div>
        );
      })()}
    </div>
  );
}

export function generateStaticParams() {
  return ["math", "physics", "chemistry", "arabic", "english", "italian"].map((id) => ({ id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const subject = getSubject(id);
  if (!subject) return {};
  const desc = `${subject.title} لتالتة ثانوي: ${subject.description}`.slice(0, 200);
  const url = `/subjects/${subject.id}`;
  return {
    title: subject.title,
    description: desc,
    alternates: { canonical: url },
    openGraph: { title: `${subject.title} | هذاكر معاك`, description: desc, url, siteName: "هذاكر معاك", locale: "ar_EG", type: "website" },
  };
}
