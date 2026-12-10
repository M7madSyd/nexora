import Link from "@/components/HardLink";
import type { Metadata } from "next";
import { arabicReal2026 } from "@/lib/content/arabic-real-2026";
import ModelPaperExam from "@/components/ModelPaperExam";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "اللغة العربية — امتحان ٢٠٢٦ الحقيقي (مراجعة)",
  description:
    "ورقة امتحان ٢٠٢٦ الدور الأول للمراجعة: ٤٩ سؤالًا من المسح، ٧٢ درجة مقروءة من ٨٠، وحالة إجابة كل سؤال. مفيش تصحيح آلي.",
  robots: { index: false, follow: false },
};

export default function ArabicReal2026Page() {
  const p = arabicReal2026;
  return (
    <div>
      <Link href="/exams" className="text-sm text-[var(--text-dim)]">→ الامتحانات</Link>
      <h1 className="text-xl font-black mt-2 mb-1">{p.title}</h1>
      <p className="text-xs text-[var(--text-dim)] mb-4">
        اللغة العربية • ورقة المراجعة — الأسئلة والدرجات من مسح الورقة، والإجابات من مفاتيح معلمين منشورة (مش وزارة)
      </p>
      <ModelPaperExam paper={p} />
    </div>
  );
}
