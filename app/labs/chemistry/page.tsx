import Link from "@/components/HardLink";
import Icon from "@/components/Icon";
import LeChatelierLab from "@/components/LeChatelierLab";
import KcLab from "@/components/KcLab";
import AnalysisLab from "@/components/chem/AnalysisLab";
import ChemProgressPanel from "@/components/chem/ChemProgressPanel";
import { IonChallenge, RevisionCards, Notebook } from "@/components/chem/ChemExtras";
import No2Lab from "@/components/chem/No2Lab";
import FreeChemLab from "@/components/FreeChemLab";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "معامل الكيمياء",
  description: "معامل كيمياء تفاعلية لتالتة ثانوي.",
  alternates: { canonical: "/labs/chemistry" },
  openGraph: { title: "معامل الكيمياء | هذاكر معاك", description: "معامل كيمياء تفاعلية لتالتة ثانوي.", url: "/labs/chemistry", siteName: "هذاكر معاك", locale: "ar_EG", type: "website" },
};


export default function ChemistryLabPage() {
  return (
    <div>
      <Link href="/labs" className="text-sm text-[var(--text-dim)] hover:text-[var(--text)]">→ كل المعامل</Link>
      <h1 className="text-2xl font-black mt-1 mb-1"><Icon name="chemistry" size={22} className="inline-block ml-1" /> معمل الكيمياء</h1>
      <p className="text-[var(--text-dim)] text-sm mb-5">معمل افتراضي آمن: أنابيب اختبار متحركة، تحليل كاتيونات وأنيونات بعينات مجهولة (ملاحظة واستنتاج وتفسير)، اتزان بالجزيئات، وحاسبة Kc بالخطوات</p>
      <Link href="/labs/chemistry/organic" className="block rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4 mb-5">
        <div className="font-black">معمل الكيمياء العضوية (الباب الخامس) ←</div>
        <div className="text-sm text-[var(--text-dim)] mt-1">الكشف عن C وH، الإيثين، الإيثاين، البنزين، الكحولات، الفينول، حمض الأسيتيك. كلها من الكتاب</div>
      </Link>
      <ChemProgressPanel />
      <div className="space-y-5">
        <FreeChemLab />
        <AnalysisLab mode="cation" />
        <AnalysisLab mode="anion" />
        <LeChatelierLab />
        <No2Lab />
        <KcLab />
        <IonChallenge />
        <RevisionCards />
        <Notebook />
      </div>
    </div>
  );
}
