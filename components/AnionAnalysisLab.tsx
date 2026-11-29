// Anion data now comes from lib/chem/anionData.ts (verified against the ministry book).
// The earlier standalone AnionAnalysisLab component was superseded by components/chem/AnalysisLab.tsx (kept in git history, commit 4d14564 and earlier).
import { ANION_DATA, ANION_TEST_KEYS } from "@/lib/chem/anionData";

export const no = "لا يحدث تغيير ملحوظ";
export type Anion = { sym: string; name: string; group: string } & Record<string, string>;
export const anions: Anion[] = ANION_DATA.map((a) => {
  const row: Anion = { sym: a.sym, name: a.name, group: a.group };
  for (const t of ANION_TEST_KEYS) row[t.key] = a.tests[t.key]?.obs ?? no;
  return row;
});
