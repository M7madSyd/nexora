import Link from "@/components/HardLink";
import LeChatelierLab from "@/components/LeChatelierLab";
import KcLab from "@/components/KcLab";
import CationAnalysisLab from "@/components/CationAnalysisLab";
import AnionAnalysisLab from "@/components/AnionAnalysisLab";
import FreeChemLab from "@/components/FreeChemLab";

export default function ChemistryLabPage() {
  return (
    <div>
      <Link href="/labs" className="text-sm text-[var(--text-dim)] hover:text-[var(--text)]">→ كل المعامل</Link>
      <h1 className="text-2xl font-black mt-1 mb-1">⚗️ معمل الكيمياء</h1>
      <p className="text-[var(--text-dim)] text-sm mb-5">تجارب التحليل الكيميائي بالكواشف: الكشف عن الكاتيونات بالمجموعات التحليلية، وعن الأنيونات بالكواشف الأساسية والتأكيدية</p>
      <div className="space-y-5">
        <FreeChemLab />
        <CationAnalysisLab />
        <AnionAnalysisLab />
        <LeChatelierLab />
        <KcLab />
      </div>
    </div>
  );
}
