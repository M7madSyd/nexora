import Link from "@/components/HardLink";
import { subjects, totalQuestions } from "@/lib/content";

export default function SubjectsPage() {
  return (
    <div>
      <h1 className="text-2xl font-black mb-1">📚 المواد الدراسية</h1>
      <p className="text-[var(--text-dim)] text-sm mb-5">كل مادة فيها دروس، وكل درس فيه مراجعة وكويز بنظام الامتحان</p>
      <div className="space-y-3">
        {subjects.map((s) => (
          <Link key={s.id} href={`/subjects/${s.id}`} className="card p-4 flex items-center gap-4 hover:border-[var(--accent)] transition">
            <span className="text-3xl">{s.icon}</span>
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
