import Link from "@/components/HardLink";
import Icon from "@/components/Icon";
import ChemProgressPanel from "@/components/chem/ChemProgressPanel";
import { CHEM_LABS } from "@/lib/chemLabs";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "معامل الكيمياء",
  description: "معامل كيمياء تفاعلية لتالتة ثانوي.",
  alternates: { canonical: "/labs/chemistry" },
  openGraph: { title: "معمل الكيمياء | هذاكر معاك", description: "معامل كيمياء تفاعلية لتالتة ثانوي.", url: "/labs/chemistry", siteName: "هذاكر معاك", locale: "ar_EG", type: "website" },
};

export default function ChemistryLabPage() {
  return (
    <div>
      <Link href="/labs" className="text-sm text-[var(--text-dim)] hover:text-[var(--text)]">→ كل المعامل</Link>
      <h1 className="text-2xl font-black mt-1 mb-1"><Icon name="chemistry" size={22} className="inline-block ml-1" /> معمل الكيمياء</h1>
      <p className="text-[var(--text-dim)] text-sm mb-5">معمل افتراضي آمن: أنابيب اختبار متحركة، تحليل كاتيونات وأنيونات بعينات مجهولة (ملاحظة واستنتاج وتفسير)، اتزان بالجزيئات، وحاسبة Kc بالخطوات — اختار التجربة</p>
      <Link href="/labs/chemistry/organic" className="card p-4 mb-4 flex items-center gap-3 hover:border-[var(--accent)] transition">
        <span className="text-[var(--accent)]"><Icon name="chemistry" size={28} strokeWidth={1.6} /></span>
        <div className="flex-1">
          <div className="font-black">معمل الكيمياء العضوية (الباب الخامس)</div>
          <div className="text-xs text-[var(--text-dim)] mt-1">الكشف عن C وH، الإيثين، الإيثاين، البنزين، الكحولات، الفينول، حمض الأسيتيك — كلها من الكتاب</div>
        </div>
      </Link>
      <ChemProgressPanel />
      <div className="grid sm:grid-cols-2 gap-2 mt-4">
        {CHEM_LABS.map((l, i) => (
          <Link key={l.id} href={`/labs/chemistry/${l.id}`} className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] hover:border-[var(--accent)] transition-colors block">
            <p className="font-bold text-sm mb-1">{i + 1}. {l.title}</p>
            <p className="text-xs text-[var(--text-dim)]">{l.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
