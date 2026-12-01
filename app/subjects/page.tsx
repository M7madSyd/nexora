import Link from "@/components/HardLink";
import Icon, { SUBJECT_ICONS } from "@/components/Icon";
import { subjects, totalQuestions } from "@/lib/content";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "كل المواد",
  description: "دروس ومراجعات وامتحانات لكل مواد تالتة ثانوي شعبة رياضة: رياضيات وفيزياء وكيمياء وعربي وإنجليزي وإيطالي.",
  alternates: { canonical: "/subjects" },
  openGraph: { title: "كل المواد | هذاكر معاك", description: "دروس ومراجعات وامتحانات لكل مواد تالتة ثانوي شعبة رياضة: رياضيات وفيزياء وكيمياء وعربي وإنجليزي وإيطالي.", url: "/subjects", siteName: "هذاكر معاك", locale: "ar_EG", type: "website" },
};


export default function SubjectsPage() {
  return (
    <div>
      <h1 className="text-2xl font-black mb-1"><Icon name="subjects" size={22} className="inline-block ml-1" /> المواد الدراسية</h1>
      <p className="text-[var(--text-dim)] text-sm mb-5">كل مادة فيها دروس، وكل درس فيه مراجعة وكويز بنظام الامتحان</p>
      <div className="space-y-3">
        {subjects.map((s) => (
          <Link key={s.id} href={`/subjects/${s.id}`} className="card p-4 flex items-center gap-4 hover:border-[var(--accent)] transition">
            <span className="text-[var(--accent)]"><Icon name={SUBJECT_ICONS[s.id] ?? "book"} size={30} strokeWidth={1.6} /></span>
            <div className="flex-1">
              <h2 className="font-black">{s.title}</h2>
              <p className="text-xs text-[var(--text-dim)]">{s.description}</p>
            </div>
            <span className="chip">{totalQuestions(s)} سؤال</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
