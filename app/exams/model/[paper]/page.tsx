import Link from "@/components/HardLink";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { modelPaperById, modelPapers } from "@/lib/content/model-papers";
import ModelPaperExam from "@/components/ModelPaperExam";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ paper: string }> }): Promise<Metadata> {
  const { paper } = await params;
  const p = modelPaperById(paper);
  return {
    title: p ? p.title : "ورقة نموذج وزارة",
    description: p ? `${p.label} — ${p.marksTotal} درجة، أسئلة النموذج الوزاري بمراجعة كاملة بعد التسليم.` : "",
    alternates: { canonical: `/exams/model/${paper}` },
  };
}

export default async function ModelPaperPage({ params }: { params: Promise<{ paper: string }> }) {
  const { paper } = await params;
  const p = modelPaperById(paper);
  if (!p) return notFound();
  const others = modelPapers.filter((x) => x.id !== p.id);

  return (
    <div>
      <Link href="/exams" className="text-sm text-[var(--text-dim)]">→ الامتحانات</Link>
      <h1 className="text-xl font-black mt-2 mb-1">{p.title}</h1>
      <p className="text-xs text-[var(--text-dim)] mb-4">
        {p.label} • {p.kind === "comprehensive" ? "ورقة شاملة على مواصفة ٢٠٢٦" : "ورقة تدريب إضافية"}
      </p>
      <ModelPaperExam paper={p} />
      {others.length ? (
        <div className="mt-8">
          <h2 className="font-black mb-2 text-sm">أوراق تانية</h2>
          <div className="space-y-2">
            {others.map((o) => (
              <Link key={o.id} href={`/exams/model/${o.id}`} className="card p-3 block text-sm">
                {o.title}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
