import Link from "next/link";
import LeChatelierLab from "@/components/LeChatelierLab";
import KcLab from "@/components/KcLab";
import CationAnalysisLab from "@/components/CationAnalysisLab";

export default function ChemistryLabPage() {
  return (
    <div>
      <Link href="/labs" className="text-sm text-[var(--text-dim)] hover:text-[var(--text)]">→ كل المعامل</Link>
      <h1 className="text-2xl font-black mt-1 mb-1">⚗️ معمل الكيمياء</h1>
      <p className="text-[var(--text-dim)] text-sm mb-5">تجارب بدورق الكيمياء: كواشف ورواسب وألوان — بالظبط زي معمل المدرسة</p>
      <div className="space-y-5">
        <CationAnalysisLab />
        <LeChatelierLab />
        <KcLab />
      </div>
    </div>
  );
}
