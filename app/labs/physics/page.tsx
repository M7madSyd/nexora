import Link from "next/link";
import OhmLab from "@/components/OhmLab";
import KirchhoffLab from "@/components/KirchhoffLab";
import SeriesParallelLab from "@/components/SeriesParallelLab";
import MagneticLab from "@/components/MagneticLab";

export default function PhysicsLabPage() {
  return (
    <div>
      <Link href="/labs" className="text-sm text-[var(--text-dim)] hover:text-[var(--text)]">→ كل المعامل</Link>
      <h1 className="text-2xl font-black mt-1 mb-1">🧲 معمل الفيزياء</h1>
      <p className="text-[var(--text-dim)] text-sm mb-5">تجارب التيار الكهربي والمغناطيسية — غيّر القيم وشوف القوانين شغالة قدامك</p>
      <div className="space-y-5">
        <OhmLab />
        <KirchhoffLab />
        <SeriesParallelLab />
        <MagneticLab />
      </div>
    </div>
  );
}
