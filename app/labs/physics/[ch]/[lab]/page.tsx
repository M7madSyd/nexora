import Link from "@/components/HardLink";
import Icon from "@/components/Icon";
import { notFound } from "next/navigation";
import { getPhysicsChapter, PHYSICS_CHAPTERS } from "@/lib/physicsChapters";
import { LAB_META } from "@/lib/physicsLabs";
import LabPractice from "@/components/LabPractice";
import { physBookCh1 } from "@/lib/content/ph-book1";
import { physBookCh2 } from "@/lib/content/ph-book2";
import { physBookCh3 } from "@/lib/content/ph-book3";
import { physBookCh4 } from "@/lib/content/ph-book4";
import { physBookCh5 } from "@/lib/content/ph-book5";
import { physBookCh6 } from "@/lib/content/ph-book6";
import { physBookCh7 } from "@/lib/content/ph-book7";
import { physBookCh8 } from "@/lib/content/ph-book8";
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

const BOOK_QUIZ: Record<string, typeof physBookCh1.quiz> = { ch1: physBookCh1.quiz, ch2: physBookCh2.quiz, ch3: physBookCh3.quiz, ch4: physBookCh4.quiz, ch5: physBookCh5.quiz, ch6: physBookCh6.quiz, ch7: physBookCh7.quiz, ch8: physBookCh8.quiz };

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
  return PHYSICS_CHAPTERS.flatMap((c) => c.labs.map((lab) => ({ ch: c.id, lab })));
}

export const dynamicParams = false;

export default async function PhysicsLabPage({ params }: { params: Promise<{ ch: string; lab: string }> }) {
  const { ch, lab } = await params;
  const chapter = getPhysicsChapter(ch);
  const Lab = LABS[lab];
  const meta = LAB_META[lab];
  if (!chapter || !Lab || !chapter.labs.includes(lab)) return notFound();

  // Same practice slice the lab had on the chapter page: 5 questions from the
  // chapter's book quiz, offset by the lab's position.
  const i = chapter.labs.indexOf(lab);
  const quiz = BOOK_QUIZ[ch] ?? [];
  const start = (i * 5) % Math.max(quiz.length, 1);
  const qs = Array.from({ length: Math.min(5, quiz.length) }, (_, k) => quiz[(start + k) % quiz.length]);

  return (
    <div>
      <Link href={`/labs/physics/${chapter.id}`} className="text-sm text-[var(--text-dim)] hover:text-[var(--text)]">→ {chapter.title}</Link>
      <h1 className="text-2xl font-black mt-1 mb-1">{meta?.title ?? lab}</h1>
      <p className="text-[var(--text-dim)] text-sm mb-5">
        {meta && <span dir="ltr">{meta.law}</span>}
        {meta && <> · <span className="chip text-xs">{meta.level}</span></>}
      </p>
      <Lab />
      <LabPractice questions={qs} labTitle={meta?.title ?? lab} />
      <div className="mt-5">
        <Link href={`/subjects/physics/phys-book-${ch}`} className="chip text-xs inline-flex items-center gap-1"><Icon name="book" size={14} /> درس الكتاب المقابل</Link>
      </div>
    </div>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ ch: string; lab: string }> }): Promise<Metadata> {
  const { ch, lab } = await params;
  const chapter = getPhysicsChapter(ch);
  const meta = LAB_META[lab];
  if (!chapter || !meta) return {};
  const title = `${meta.title} — معمل الفيزياء`;
  const desc = `تجربة تفاعلية: ${meta.title}. ${chapter.title} — فيزياء تالتة ثانوي.`;
  const url = `/labs/physics/${chapter.id}/${lab}`;
  return {
    title,
    description: desc,
    alternates: { canonical: url },
    openGraph: { title, description: desc, url, siteName: "هذاكر معاك", locale: "ar_EG", type: "website" },
  };
}
