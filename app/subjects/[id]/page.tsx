import Link from "@/components/HardLink";
import { notFound } from "next/navigation";
import { getSubject } from "@/lib/content";

export default async function SubjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const subject = getSubject(id);
  if (!subject) return notFound();
  return (
    <div>
      <Link href="/subjects" className="text-sm text-[var(--text-dim)]">→ كل المواد</Link>
      <div className="flex items-center gap-3 mt-2 mb-5">
        <span className="text-4xl">{subject.icon}</span>
        <div>
          <h1 className="text-2xl font-black">{subject.title}</h1>
          <p className="text-sm text-[var(--text-dim)]">{subject.description}</p>
        </div>
      </div>
      <div className="space-y-3">
        {subject.lessons.map((l, i) => (
          <Link key={l.id} href={`/subjects/${subject.id}/${l.id}`} className="card p-4 flex items-center gap-3 hover:border-[var(--accent)] transition">
            <span className="w-8 h-8 rounded-full bg-[var(--bg-soft)] border border-[var(--border)] flex items-center justify-center font-black text-sm">{i + 1}</span>
            <div className="flex-1">
              <h2 className="font-bold">{l.title}</h2>
              <p className="text-xs text-[var(--text-dim)]">{l.quiz.length} سؤال + مراجعة</p>
            </div>
            {l.status && <span className="chip">{l.status}</span>}
          </Link>
        ))}
      </div>
    </div>
  );
}

export function generateStaticParams() {
  return ["math", "physics", "chemistry", "arabic", "english", "italian"].map((id) => ({ id }));
}
