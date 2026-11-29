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
    flame: { flame: "#dc2626", eq: "—", expl: "يعطي الكالسيوم لهبًا أحمر طوبيًا." },
  },
};

export const ANION_EXTRA: Record<string, Record<string, Extra>> = {
  "CO₃²⁻": {
    hcl: { gas: true, gasColor: "#e2e8f0", eq: "CO₃²⁻ + 2H⁺ → H₂O + CO₂↑", expl: "الحمض الأقوى يطرد حمض الكربونيك غير الثابت فيتحلل إلى CO₂." },
    h2so4: { gas: true, gasColor: "#e2e8f0", eq: "CO₃²⁻ + 2H⁺ → H₂O + CO₂↑", expl: "نفس تفاعل الحمض المخفف: طرد CO₂." },
    bacl2: { ppt: "#f8fafc", eq: "Ba²⁺ + CO₃²⁻ → BaCO₃↓", expl: "كربونات الباريوم بيضاء وتذوب في HCl المخفف (يميزها عن الكبريتات)." },
    lime: { ppt: "#f8fafc", eq: "CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O", expl: "غاز CO₂ يعكّر ماء الجير بتكوّن CaCO₃ الأبيض." },
    agno3: { ppt: "#f8fafc", eq: "2Ag⁺ + CO₃²⁻ → Ag₂CO₃↓", expl: "كربونات الفضة تترسب، وتذوب في HNO₃ المخفف." },
  },
  "HCO₃⁻": {
    hcl: { gas: true, gasColor: "#e2e8f0", eq: "HCO₃⁻ + H⁺ → H₂O + CO₂↑", expl: "الحمض يحوّل البيكربونات إلى حمض كربونيك غير ثابت يتحلل إلى CO₂. تشبه الكربونات في هذا الكشف." },
    h2so4: { gas: true, gasColor: "#e2e8f0", eq: "HCO₃⁻ + H⁺ → H₂O + CO₂↑", expl: "نفس تفاعل الحمض المخفف: طرد CO₂." },
    bacl2: { eq: "لا تفاعل", expl: "بيكربونات الباريوم تذوب في الماء فلا يتكوّن راسب في البارد. هذا هو الفرق العملي عن الكربونات التي ترسّب BaCO₃ أبيض." },
    lime: { ppt: "#f8fafc", eq: "CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O", expl: "غاز CO₂ الناتج يعكّر ماء الجير بتكوّن CaCO₃ الأبيض." },
    heat: { obs: "بعد BaCl₂: يتكون راسب أبيض عند التسخين ويتصاعد CO₂", ppt: "#f8fafc", gas: true, gasColor: "#e2e8f0", eq: "Ba(HCO₃)₂ → BaCO₃↓ + H₂O + CO₂↑", expl: "بيكربونات الباريوم ذائبة في البارد، وبالتسخين تتحلل إلى كربونات الباريوم غير الذائبة. هكذا نميّز البيكربونات عن الكربونات التي ترسّب BaCO₃ حتى في البارد." },
  },
  "SO₃²⁻": {
    hcl: { gas: true, gasColor: "#e2e8f0", eq: "SO₃²⁻ + 2H⁺ → H₂O + SO₂↑", expl: "يتصاعد SO₂ ذو الرائحة النفاذة. يخضّر ورقة ثاني كرومات البوتاسيوم المحمضة لأنه عامل مختزل." },
    h2so4: { gas: true, gasColor: "#e2e8f0", eq: "SO₃²⁻ + 2H⁺ → H₂O + SO₂↑", expl: "طرد SO₂ بالحمض." },
    bacl2: { ppt: "#f8fafc", eq: "Ba²⁺ + SO₃²⁻ → BaSO₃↓", expl: "كبريتيت الباريوم راسب أبيض يذوب في HCl المخفف." },
    agno3: { ppt: "#f8fafc", eq: "2Ag⁺ + SO₃²⁻ → Ag₂SO₃↓", expl: "كبريتيت الفضة أبيض ويسود بالتسخين." },
    heat: { obs: "راسب كبريتيت الفضة الأبيض (من AgNO₃) يسود عند التسخين", ppt: "#334155", eq: "Ag₂SO₃ →(Δ) Ag (أسود)", expl: "تسخين راسب كبريتيت الفضة يحلله فيسود الراسب لتكوّن الفضة الدقيقة. وهذا تأكيد للكبريتيت." },
  },
  "S²⁻": {
    hcl: { gas: true, gasColor: "#fef08a", eq: "S²⁻ + 2H⁺ → H₂S↑", expl: "يتصاعد H₂S برائحة البيض الفاسد." },
    lead: { ppt: "#111827", eq: "H₂S + Pb(CH₃COO)₂ → PbS↓ + 2CH₃COOH", expl: "تسود الورقة لتكوّن كبريتيد الرصاص الأسود." },
    agno3: { ppt: "#111827", eq: "2Ag⁺ + S²⁻ → Ag₂S↓", expl: "كبريتيد الفضة أسود شديد الثبات." },
  },
  "NO₂⁻": {
    hcl: { gas: true, gasColor: "#c2410c", eq: "2NO₂⁻ + 2H⁺ → H₂O + NO + NO₂", expl: "يتصاعد NO ثم يتأكسد بأكسجين الهواء فتظهر أبخرة NO₂ البنية المحمرة." },
  },
  "Cl⁻": {
    h2so4: { gas: true, gasColor: "#e2e8f0", eq: "NaCl + H₂SO₄ → NaHSO₄ + HCl↑", expl: "حمض مركز غير متطاير يطرد HCl الغازي الذي يكوّن أبخرة عديمة اللون في الهواء الرطب." },
    agno3: { ppt: "#f8fafc", eq: "Ag⁺ + Cl⁻ → AgCl↓", expl: "كلوريد الفضة أبيض يذوب في محلول النشادر." },
  },
  "I⁻": {
    h2so4: { gas: true, gasColor: "#7c3aed", eq: "2I⁻ + 4H⁺ + SO₄²⁻ → I₂ + SO₂ + 2H₂O", expl: "H₂SO₄ المركز الساخن مؤكسد فيؤكسد اليوديد إلى يود بنفسجي البخار، ويزرّق ورق النشا." },
    agno3: { ppt: "#facc15", eq: "Ag⁺ + I⁻ → AgI↓", expl: "يوديد الفضة أصفر لا يذوب في النشادر المخففة (يفرق عن AgCl)." },
  },
  "NO₃⁻": {
    h2so4: { gas: true, gasColor: "#c2410c", eq: "NO₃⁻ + H⁺ → HNO₃ ثم 4HNO₃ → 4NO₂ + 2H₂O + O₂", expl: "الحمض المركز الساخن يطرد HNO₃ الذي يتحلل بالحرارة فتظهر أبخرة NO₂ البنية." },
    agno3: { eq: "لا تفاعل", expl: "جميع أملاح النترات ذائبة في الماء فلا يتكوّن راسب." },
  },
  "SO₄²⁻": {
    bacl2: { ppt: "#f8fafc", eq: "Ba²⁺ + SO₄²⁻ → BaSO₄↓", expl: "كبريتات الباريوم لا تذوب في الأحماض المخففة، وهذا الكشف التأكيدي للكبريتات." },
  },
};

export const CATION_REAGENT_GROUP: Record<string, string> = { hcl: "الأولى", h2s: "الثانية", nh4: "الثالثة", ammco3: "الخامسة" };
export const ANION_REAGENT_GROUP: Record<string, string> = { hcl: "الأولى", h2so4: "الثانية", bacl2: "الثالثة" };
