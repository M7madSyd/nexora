import Link from "@/components/HardLink";
import Icon from "@/components/Icon";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "المعامل الافتراضية",
  description: "معامل فيزياء وكيمياء تفاعلية لتالتة ثانوي: جرّب التجربة بنفسك وشوف النتيجة.",
  alternates: { canonical: "/labs" },
  openGraph: { title: "المعامل الافتراضية | هذاكر معاك", description: "معامل فيزياء وكيمياء تفاعلية لتالتة ثانوي: جرّب التجربة بنفسك وشوف النتيجة.", url: "/labs", siteName: "هذاكر معاك", locale: "ar_EG", type: "website" },
};


export default function LabsPage() {
  return (
    <div>
      <h1 className="text-2xl font-black mb-1"><Icon name="labs" size={22} className="inline-block ml-1" /> المعامل والتجارب التفاعلية</h1>
      <p className="text-[var(--text-dim)] text-sm mb-5">اختار المعمل وابدأ جرّب بإيدك — كل المتغيرات بتتحرك والنتايج بتظهر فورًا</p>

      <div className="grid md:grid-cols-2 gap-4">
        <Link href="/labs/physics" className="card p-6 block hover:bg-[var(--card-hover)] transition">
          <p className="mb-3 text-[var(--accent)]"><Icon name="physics" size={36} strokeWidth={1.5} /></p>
          <h2 className="font-black text-lg mb-1">معمل الفيزياء</h2>
          <p className="text-sm text-[var(--text-dim)] mb-3">الدوائر الكهربية والمغناطيسية: قانون أوم والدائرة المغلقة، قوانين كيرشوف، التوالي والتوازي، والمجال المغناطيسي حول سلك</p>
          <span className="text-[var(--accent)] text-sm font-bold">افتح المعمل ⬅</span>
        </Link>

        <Link href="/labs/chemistry" className="card p-6 block hover:bg-[var(--card-hover)] transition">
          <p className="mb-3 text-[var(--accent)]"><Icon name="chemistry" size={36} strokeWidth={1.5} /></p>
          <h2 className="font-black text-lg mb-1">معمل الكيمياء</h2>
          <p className="text-sm text-[var(--text-dim)] mb-3">تجارب بدورق الكيمياء: تحليل الكاتيونات بالكواشف، الاتزان الكيميائي ولوشاتلييه، وحاسبة ثابت الاتزان Kc</p>
          <span className="text-[var(--accent)] text-sm font-bold">افتح المعمل ⬅</span>
        </Link>
      </div>
    </div>
  );
}
