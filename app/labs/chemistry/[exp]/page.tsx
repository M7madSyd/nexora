import Link from "@/components/HardLink";
import { notFound } from "next/navigation";
import { CHEM_LABS, getChemLab } from "@/lib/chemLabs";
import LeChatelierLab from "@/components/LeChatelierLab";
import KcLab from "@/components/KcLab";
import AnalysisLab from "@/components/chem/AnalysisLab";
import No2Lab from "@/components/chem/No2Lab";
import FreeChemLab from "@/components/FreeChemLab";
import { IonChallenge, RevisionCards, Notebook } from "@/components/chem/ChemExtras";
import type { Metadata } from "next";

const EXPS: Record<string, () => React.JSX.Element | null> = {
  free: FreeChemLab,
  cation: () => <AnalysisLab mode="cation" />,
  anion: () => <AnalysisLab mode="anion" />,
  lechatelier: LeChatelierLab,
  no2: No2Lab,
  kc: KcLab,
  challenge: IonChallenge,
  cards: RevisionCards,
  notebook: Notebook,
};

export function generateStaticParams() {
  return CHEM_LABS.map((l) => ({ exp: l.id }));
}

export const dynamicParams = false;

export default async function ChemExperimentPage({ params }: { params: Promise<{ exp: string }> }) {
  const { exp } = await params;
  const meta = getChemLab(exp);
  const Exp = EXPS[exp];
  if (!meta || !Exp) return notFound();
  return (
    <div>
      <Link href="/labs/chemistry" className="text-sm text-[var(--text-dim)] hover:text-[var(--text)]">→ كل تجارب معمل الكيمياء</Link>
      <h1 className="text-2xl font-black mt-1 mb-1">{meta.title}</h1>
      <p className="text-[var(--text-dim)] text-sm mb-5">{meta.desc}</p>
      <Exp />
    </div>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ exp: string }> }): Promise<Metadata> {
  const { exp } = await params;
  const meta = getChemLab(exp);
  if (!meta) return {};
  const title = `${meta.title} — معمل الكيمياء`;
  const desc = `تجربة تفاعلية: ${meta.title}. كيمياء تالتة ثانوي.`;
  const url = `/labs/chemistry/${meta.id}`;
  return {
    title,
    description: desc,
    alternates: { canonical: url },
    openGraph: { title, description: desc, url, siteName: "هذاكر معاك", locale: "ar_EG", type: "website" },
  };
}
