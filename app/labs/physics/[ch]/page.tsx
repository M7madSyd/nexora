import Link from "@/components/HardLink";
import { notFound } from "next/navigation";
import { getPhysicsChapter, PHYSICS_CHAPTERS } from "@/lib/physicsChapters";
import { LAB_META } from "@/lib/physicsLabs";
import { lawsForChapter } from "@/lib/lawSolvers";
import LawSolver from "@/components/LawSolver";
import type { Metadata } from "next";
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
import EddyCurrentsLab from "@/components/EddyCurrentsLab";
import MotorLab from "@/components/MotorLab";
import ACCircuitsLab from "@/components/ACCircuitsLab";
import RLCLab from "@/components/RLCLab";
import RLLab from "@/components/RLLab";
import RCLab from "@/components/RCLab";
import ThermalAmmeterLab from "@/components/ThermalAmmeterLab";
import FrequencyEffectLab from "@/components/FrequencyEffectLab";
import PhotoelectricLab from "@/components/PhotoelectricLab";
import QuantumLab from "@/components/QuantumLab";
import CRTLab from "@/components/CRTLab";
import BohrLab from "@/components/BohrLab";
import XRayLab from "@/components/XRayLab";
import LaserLab from "@/components/LaserLab";
import SemiconductorLab from "@/components/SemiconductorLab";
import LogicGatesLab from "@/components/LogicGatesLab";
import LenzLab from "@/components/LenzLab";

const LABS: Record<string, () => React.JSX.Element> = {
  ohm: OhmLab,
  resistivity: ResistivityLab,
  batteries: BatteriesLab,
  "series-parallel": SeriesParallelLab,
  meters: MetersCircuitLab,
  kirchhoff: KirchhoffLab,
  magnetic: MagneticLab,
  coil: CoilFieldLab,
  force: MagneticForceLab,
  galvanometer: GalvanometerLab,
  torque: TorqueLab,
  ohmmeter: OhmmeterLab,
  faraday: FaradayLab,
  induction: InductionLab,
  dynamo: DynamoLab,
  transformer: TransformerLab,
  eddy: EddyCurrentsLab,
  motor: MotorLab,
  ac: ACCircuitsLab,
  rl: RLLab,
  rc: RCLab,
  thermal: ThermalAmmeterLab,
  frequency: FrequencyEffectLab,
  rlc: RLCLab,
  photoelectric: PhotoelectricLab,
  quantum: QuantumLab,
  crt: CRTLab,
  bohr: BohrLab,
  xray: XRayLab,
  laser: LaserLab,
  semiconductor: SemiconductorLab,
  gates: LogicGatesLab,
  lenz: LenzLab,
};

export function generateStaticParams() {
  return PHYSICS_CHAPTERS.map((c) => ({ ch: c.id }));
}

export default async function PhysicsChapterPage({ params }: { params: Promise<{ ch: string }> }) {
  const { ch } = await params;
  const chapter = getPhysicsChapter(ch);
  if (!chapter) return notFound();
  return (
    <div>
      <Link href="/labs/physics" className="text-sm text-[var(--text-dim)] hover:text-[var(--text)]">→ كل أبواب معمل الفيزياء</Link>
      <h1 className="text-2xl font-black mt-1 mb-1">{chapter.icon} {chapter.title}</h1>
      <p className="text-[var(--text-dim)] text-sm mb-5">{chapter.desc}</p>
      <div className="card p-4 mb-5">
        <div className="flex items-center justify-between gap-2 mb-3">
          <h2 className="font-black">🧪 تجارب الباب ({chapter.labs.length})</h2>
          <Link href={`/subjects/physics/phys-book-${ch}`} className="chip text-xs shrink-0">📘 درس الكتاب</Link>
        </div>
        <div className="grid sm:grid-cols-2 gap-2">
          {chapter.labs.map((id, i) => {
            const meta = LAB_META[id];
            return (
              <a key={id} href={`#lab-${id}`} className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] hover:border-[var(--accent)] transition-colors block">
                <p className="font-bold text-sm mb-1">{i + 1}. {meta ? meta.title : id}</p>
                {meta && <p className="text-xs text-[var(--text-dim)]" dir="ltr">{meta.law}</p>}
                {meta && <span className="chip text-[10px] mt-1 inline-block">{meta.level}</span>}
              </a>
            );
          })}
        </div>
      </div>

      {lawsForChapter(ch).length > 0 && <div className="mb-5"><LawSolver lawIds={lawsForChapter(ch).map((l) => l.id)} /></div>}

      <div className="space-y-5">
        {chapter.labs.map((id) => {
          const Lab = LABS[id];
          return Lab ? <section key={id} id={`lab-${id}`} className="scroll-mt-20"><Lab /></section> : null;
        })}
      </div>
    </div>
  );
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ ch: string }> }): Promise<Metadata> {
  const { ch } = await params;
  const chapter = getPhysicsChapter(ch);
  if (!chapter) return {};
  const title = `معمل ${chapter.title}`;
  const desc = `محاكاة تفاعلية لفيزياء تالتة ثانوي: ${chapter.title}`;
  const url = `/labs/physics/${chapter.id}`;
  return {
    title,
    description: desc,
    alternates: { canonical: url },
    openGraph: { title, description: desc, url, siteName: "هذاكر معاك", locale: "ar_EG", type: "website" },
  };
}
