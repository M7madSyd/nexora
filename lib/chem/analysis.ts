import { ANION_DATA } from "./anionData";
// Visual + explanatory data layered on the observation text in Cation/AnionAnalysisLab.
// Only positive results are listed; any other reagent/ion pair means "no visible change".

export type Extra = {
  obs?: string; // observation text when not stored on the ion row
  ppt?: string; // precipitate colour
  gas?: boolean;
  gasColor?: string;
  liquid?: string; // colour the solution turns to
  flame?: string;
  eq: string; // balanced equation (LTR)
  expl: string; // why it happens, Arabic
};

export const CATION_BASE_COLOR: Record<string, string> = {
  "Cu²⁺": "#60a5fa",
  "Fe²⁺": "#bbf7d0",
  "Fe³⁺": "#fde047",
};

export const CATION_EXTRA: Record<string, Record<string, Extra>> = {
  "Ag⁺": { hcl: { ppt: "#f8fafc", eq: "Ag⁺ + Cl⁻ → AgCl↓", expl: "كلوريد الفضة شحيح الذوبان فيترسب. يذوب في محلول النشادر لتكوّن أيون معقد." } },
  "Pb²⁺": { hcl: { ppt: "#f8fafc", eq: "Pb²⁺ + 2Cl⁻ → PbCl₂↓", expl: "كلوريد الرصاص II قليل الذوبان في البارد، ويذوب في الماء الساخن (فرق مهم عن AgCl)." } },
  "Cu²⁺": {
    h2s: { ppt: "#111827", eq: "Cu²⁺ + H₂S → CuS↓ + 2H⁺", expl: "كبريتيد النحاس II لا يذوب في الوسط الحمضي فيترسب أسود، فالنحاس من المجموعة الثانية." },
    flame: { flame: "#10b981", eq: "—", expl: "إثارة إلكترونات النحاس في اللهب تعطي لونًا أخضر مزرقًا مميزًا." },
  },
  "Fe²⁺": {
    nh4: { ppt: "#a7c9a0", eq: "Fe²⁺ + 2OH⁻ → Fe(OH)₂↓", expl: "هيدروكسيد الحديد II يترسب أبيض مخضر ويتأكسد سطحه ببطء في الهواء إلى البني المحمر." },
    naohx: { ppt: "#a7c9a0", eq: "Fe²⁺ + 2OH⁻ → Fe(OH)₂↓", expl: "الراسب لا يذوب في وفرة NaOH، فهو ليس مترددًا مثل الألومنيوم." },
  },
  "Fe³⁺": {
    nh4: { ppt: "#b45309", eq: "Fe³⁺ + 3OH⁻ → Fe(OH)₃↓", expl: "هيدروكسيد الحديد III بني محمر جيلاتيني، مميز للحديد III." },
    naohx: { ppt: "#b45309", eq: "Fe³⁺ + 3OH⁻ → Fe(OH)₃↓", expl: "لا يذوب الراسب في وفرة NaOH." },
  },
  "Al³⁺": {
    nh4: { ppt: "#f1f5f9", eq: "Al³⁺ + 3OH⁻ → Al(OH)₃↓", expl: "هيدروكسيد الألومنيوم أبيض جيلاتيني." },
    naohx: { ppt: "#f1f5f9", eq: "Al³⁺ + 3OH⁻ → Al(OH)₃↓ ثم Al(OH)₃ + OH⁻ → AlO₂⁻ + 2H₂O", expl: "هيدروكسيد الألومنيوم متردد: يذوب في وفرة القلوي فيزول الراسب، وهذا يفرّقه عن Fe²⁺ وFe³⁺." },
  },
  "Ca²⁺": {
    ammco3: { ppt: "#f8fafc", eq: "Ca²⁺ + CO₃²⁻ → CaCO₃↓", expl: "كربونات الكالسيوم بيضاء لا تذوب في الماء، وتذوب في HCl المخفف مع فوران." },
    flame: { flame: "#dc2626", eq: "—", expl: "كاتيونات الكالسيوم المتطايرة تكسب لهب بنزن لونًا أحمر طوبيًا (الكشف الجاف)." },
    h2so4d: { obs: "يتكون راسب أبيض من كبريتات الكالسيوم", ppt: "#f8fafc", eq: "CaCl₂ + H₂SO₄ → 2HCl + CaSO₄↓", expl: "كبريتات الكالسيوم راسب أبيض، وهو التجربة التأكيدية الأولى للكالسيوم في الكتاب." },
  },
};

export const ANION_EXTRA: Record<string, Record<string, Extra>> = Object.fromEntries(
  ANION_DATA.map((a) => [a.sym, Object.fromEntries(Object.entries(a.tests).map(([k, t]) => [k, { obs: t.obs, ppt: t.ppt, gas: t.gas, gasColor: t.gasColor, eq: t.eq, expl: t.expl } as Extra]))])
);

export const CATION_REAGENT_GROUP: Record<string, string> = { hcl: "الأولى", h2s: "الثانية", nh4: "الثالثة", ammco3: "الخامسة" };
export const ANION_REAGENT_GROUP: Record<string, string> = { hcl: "الأولى", h2so4: "الثانية", bacl2: "الثالثة" };
