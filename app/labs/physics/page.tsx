import Link from "next/link";
import OhmLab from "@/components/OhmLab";
import KirchhoffLab from "@/components/KirchhoffLab";
import SeriesParallelLab from "@/components/SeriesParallelLab";
import MagneticLab from "@/components/MagneticLab";
import ResistivityLab from "@/components/ResistivityLab";
import BatteriesLab from "@/components/BatteriesLab";
import MetersCircuitLab from "@/components/MetersCircuitLab";
import CoilFieldLab from "@/components/CoilFieldLab";
import MagneticForceLab from "@/components/MagneticForceLab";
import GalvanometerLab from "@/components/GalvanometerLab";
import TorqueLab from "@/components/TorqueLab";
import OhmmeterLab from "@/components/OhmmeterLab";
import FaradayLab from "@/components/FaradayLab";
import InductionLab from "@/components/InductionLab";
import DynamoLab from "@/components/DynamoLab";
import TransformerLab from "@/components/TransformerLab";
import ACCircuitsLab from "@/components/ACCircuitsLab";
import RLCLab from "@/components/RLCLab";
import PhotoelectricLab from "@/components/PhotoelectricLab";
import QuantumLab from "@/components/QuantumLab";
import CRTLab from "@/components/CRTLab";

export default function PhysicsLabPage() {
  return (
    <div>
      <Link href="/labs" className="text-sm text-[var(--text-dim)] hover:text-[var(--text)]">→ كل المعامل</Link>
      <h1 className="text-2xl font-black mt-1 mb-1">🧲 معمل الفيزياء</h1>
      <p className="text-[var(--text-dim)] text-sm mb-5">تجارب التيار الكهربي والمغناطيسية — غيّر القيم وشوف القوانين شغالة قدامك</p>
      <h2 className="text-lg font-black mt-2 mb-3">⚡ الباب الأول: التيار الكهربي وقوانين كيرشوف</h2>
      <div className="space-y-5">
        <OhmLab />
        <ResistivityLab />
        <BatteriesLab />
        <SeriesParallelLab />
        <MetersCircuitLab />
        <KirchhoffLab />
      </div>
      <h2 className="text-lg font-black mt-6 mb-3">🧲 الباب الثاني: المجال المغناطيسي</h2>
      <div className="space-y-5">
        <MagneticLab />
        <CoilFieldLab />
        <MagneticForceLab />
        <GalvanometerLab />
        <TorqueLab />
        <OhmmeterLab />
      </div>
      <h2 className="text-lg font-black mt-6 mb-3">⚡ الباب الثالث: الحث الكهرومغناطيسي</h2>
      <div className="space-y-5">
        <FaradayLab />
        <InductionLab />
        <DynamoLab />
        <TransformerLab />
      </div>
      <h2 className="text-lg font-black mt-6 mb-3">🔆 الباب الرابع: دوائر التيار المتردد</h2>
      <div className="space-y-5">
        <ACCircuitsLab />
        <RLCLab />
      </div>
      <h2 className="text-lg font-black mt-6 mb-3">⚛️ الباب الخامس: الفيزياء الحديثة</h2>
      <div className="space-y-5">
        <PhotoelectricLab />
        <QuantumLab />
        <CRTLab />
      </div>
    </div>
  );
}
