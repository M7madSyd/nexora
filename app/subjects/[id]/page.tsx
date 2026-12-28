import Link from "@/components/HardLink";
import Icon, { SUBJECT_ICONS } from "@/components/Icon";
import SubjectLessons, { LessonGroup, LessonRow } from "@/components/SubjectLessons";
import { notFound } from "next/navigation";
import { getSubject } from "@/lib/content";
import type { Metadata } from "next";

export default async function SubjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const subject = getSubject(id);
  if (!subject) return notFound();

  // Group lessons into chapters (أبواب) by their group label; lessons with no
  // group stay as a flat tail. Search and progress rendering happen client-side
  // in SubjectLessons, so only a light serializable shape crosses the boundary.
  const cleanGroup = (name: string) => name.replace(/^[\p{Extended_Pictographic}☀-➿⬀-⯿️‍\s]+/u, "").trim();
  const toRow = (l: (typeof subject.lessons)[number]): LessonRow => ({ id: l.id, title: l.title, quiz: l.quiz.length, status: l.status });
  const groups: LessonGroup[] = [];
  const flat: LessonRow[] = [];
  for (const l of subject.lessons) {
    if (!l.group) { flat.push(toRow(l)); continue; }
    const name = cleanGroup(l.group);
    let g = groups.find((x) => x.name === name);
    if (!g) { g = { name, items: [] }; groups.push(g); }
    g.items.push(toRow(l));
  }

  // الرياضيات: الطالب بيدوّر على «البحتة» و«التطبيقية» بالاسم. المحتوى كان
  // مفصول أصلًا في مجموعات، بس من غير أي عنوان يقول له ده إيه.
  if (subject.id === "math") {
    for (const g of groups) {
      if (/(الميكانيكا|الديناميكا|الشغل والطاقة)/.test(g.name)) g.branch = "الرياضيات التطبيقية (الميكانيكا)";
      else if (/(الوحدة|نماذج الوزارة)/.test(g.name)) g.branch = "الرياضيات البحتة";
    }
    const rank = (b?: string) => (b === "الرياضيات البحتة" ? 0 : b ? 1 : 2);
    groups.sort((a, b) => rank(a.branch) - rank(b.branch));
  }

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
      <SubjectLessons subjectId={subject.id} groups={groups} flat={flat} />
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
