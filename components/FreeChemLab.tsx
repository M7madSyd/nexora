"use client";

import { useState } from "react";

// أنواع النتيجة البصرية
type Obs = { ppt?: string; gas?: boolean; flame?: string; note: string } | null;

const salts = [
  { name: "نترات الفضة AgNO₃", cation: "Ag⁺", anion: "NO₃⁻" },
  { name: "نترات الرصاص Pb(NO₃)₂", cation: "Pb²⁺", anion: "NO₃⁻" },
  { name: "كبريتات النحاس II CuSO₄", cation: "Cu²⁺", anion: "SO₄²⁻" },
  { name: "كبريتات الحديد II FeSO₄", cation: "Fe²⁺", anion: "SO₄²⁻" },
  { name: "كلوريد الحديد III FeCl₃", cation: "Fe³⁺", anion: "Cl⁻" },
  { name: "كلوريد الألومنيوم AlCl₃", cation: "Al³⁺", anion: "Cl⁻" },
  { name: "كلوريد الكالسيوم CaCl₂", cation: "Ca²⁺", anion: "Cl⁻" },
  { name: "كربونات الصوديوم Na₂CO₃", cation: "Na⁺", anion: "CO₃²⁻" },
  { name: "بيكربونات الصوديوم NaHCO₃", cation: "Na⁺", anion: "HCO₃⁻" },
  { name: "كبريتيت الصوديوم Na₂SO₃", cation: "Na⁺", anion: "SO₃²⁻" },
  { name: "كبريتيد الصوديوم Na₂S", cation: "Na⁺", anion: "S²⁻" },
  { name: "نيتريت الصوديوم NaNO₂", cation: "Na⁺", anion: "NO₂⁻" },
  { name: "يوديد البوتاسيوم KI", cation: "K⁺", anion: "I⁻" },
  { name: "كبريتات الصوديوم Na₂SO₄", cation: "Na⁺", anion: "SO₄²⁻" },
];

const reagents = [
  { key: "hcl", name: "حمض HCl مخفف", type: "both" },
  { key: "h2so4", name: "حمض H₂SO₄ مركز ساخن", type: "anion" },
  { key: "h2s", name: "غاز H₂S في وسط حمضي", type: "cation" },
  { key: "nh4", name: "محلول NH₄OH", type: "cation" },
  { key: "naohx", name: "محلول NaOH بوفرة", type: "cation" },
  { key: "ammco3", name: "محلول (NH₄)₂CO₃", type: "cation" },
  { key: "bacl2", name: "محلول BaCl₂", type: "anion" },
  { key: "agno3", name: "محلول AgNO₃", type: "anion" },
  { key: "lime", name: "ماء الجير الرائق (للغاز الناتج)", type: "anion" },
  { key: "lead", name: "ورقة أسيتات الرصاص (للغاز)", type: "anion" },
  { key: "heat", name: "♨️ تسخين المحلول (بعد BaCl₂ أو AgNO₃)", type: "anion" },
  { key: "flame", name: "🔥 كشف اللهب", type: "cation" },
] as const;

const C: Record<string, Record<string, Obs>> = {
  "Ag⁺": { hcl: { ppt: "#f1f5f9", note: "راسب أبيض من كلوريد الفضة AgCl (يذوب في NH₄OH)" }, flame: { note: "لا يعطي لونًا مميزًا للهب" } },
  "Pb²⁺": { hcl: { ppt: "#f1f5f9", note: "راسب أبيض من كلوريد الرصاص PbCl₂ (يذوب في الماء الساخن ويتبلور بالتبريد)" }, flame: { note: "لا يعطي لونًا مميزًا للهب" } },
  "Cu²⁺": { h2s: { ppt: "#0f172a", note: "راسب أسود من كبريتيد النحاس CuS (يذوب في HNO₃ الساخن)" }, flame: { flame: "#10b981", note: "يتلون اللهب أخضر مزرق" } },
  "Fe²⁺": { nh4: { ppt: "#86efac", note: "راسب أبيض مخضر من Fe(OH)₂ يتحول سطحه تدريجيًا للبني المحمر في الهواء" }, naohx: { ppt: "#86efac", note: "راسب أبيض مخضر لا يذوب في الوفرة" } },
  "Fe³⁺": { nh4: { ppt: "#b45309", note: "راسب بني محمر جيلاتيني من Fe(OH)₃" }, naohx: { ppt: "#b45309", note: "راسب بني محمر لا يذوب في الوفرة" } },
  "Al³⁺": { nh4: { ppt: "#f8fafc", note: "راسب أبيض جيلاتيني من Al(OH)₃" }, naohx: { ppt: "#f8fafc", note: "راسب أبيض جيلاتيني يذوب في الوفرة مكونًا ميتا ألومينات الصوديوم NaAlO₂ الذائبة" } },
  "Ca²⁺": { ammco3: { ppt: "#f8fafc", note: "راسب أبيض من كربونات الكالسيوم CaCO₃ (يذوب في HCl المخفف)" }, flame: { flame: "#dc2626", note: "يتلون اللهب أحمر طوبي" } },
};

const A: Record<string, Record<string, Obs>> = {
  "CO₃²⁻": {
    hcl: { gas: true, note: "فوران وتصاعد غاز CO₂ عديم اللون والرائحة" },
    h2so4: { gas: true, note: "فوران وتصاعد غاز CO₂" },
    bacl2: { ppt: "#f8fafc", note: "راسب أبيض من BaCO₃ يذوب في HCl المخفف" },
    lime: { ppt: "#f8fafc", note: "يتعكر ماء الجير الرائق (راسب أبيض CaCO₃)" },
    agno3: { ppt: "#f8fafc", note: "راسب أبيض من كربونات الفضة يذوب في HNO₃ المخفف" },
  },
  "HCO₃⁻": {
    hcl: { gas: true, note: "فوران وتصاعد غاز CO₂ عديم اللون والرائحة" },
    h2so4: { gas: true, note: "فوران وتصاعد غاز CO₂" },
    bacl2: { note: "لا يتكون راسب في البارد (بيكربونات الباريوم ذائبة)، وده بيفرّقها عن الكربونات" },
    heat: { ppt: "#f8fafc", gas: true, note: "بعد إضافة BaCl₂ ثم التسخين: يتكون راسب أبيض من BaCO₃ ويتصاعد CO₂ (Ba(HCO₃)₂ → BaCO₃↓ + H₂O + CO₂↑)" },
    lime: { ppt: "#f8fafc", note: "يتعكر ماء الجير الرائق (راسب أبيض CaCO₃)" },
  },
  "SO₃²⁻": {
    hcl: { gas: true, note: "تصاعد غاز SO₂ نفاذ الرائحة (يخضّر ورقة مبللة بثاني كرومات البوتاسيوم المحمض)" },
    h2so4: { gas: true, note: "تصاعد غاز SO₂" },
    bacl2: { ppt: "#f8fafc", note: "راسب أبيض من BaSO₃ يذوب في HCl المخفف" },
    agno3: { ppt: "#f8fafc", note: "راسب أبيض من كبريتيت الفضة يسود بالتسخين" },
    heat: { ppt: "#334155", note: "تسخين راسب Ag₂SO₃ الأبيض (من AgNO₃): يسود نتيجة تكوّن فضة دقيقة" },
  },
  "S²⁻": {
    hcl: { gas: true, note: "تصاعد غاز H₂S كريه الرائحة (رائحة البيض الفاسد)" },
    lead: { ppt: "#0f172a", note: "تسود الورقة المبللة بأسيتات الرصاص (راسب أسود PbS)" },
    agno3: { ppt: "#0f172a", note: "راسب أسود من كبريتيد الفضة" },
  },
  "NO₂⁻": {
    hcl: { gas: true, note: "تصاعد غاز NO عديم اللون يتأكسد في الهواء إلى أبخرة بنية محمرة NO₂ عند فوهة الأنبوبة" },
  },
  "Cl⁻": {
    h2so4: { gas: true, note: "تصاعد أبخرة عديمة اللون من غاز HCl" },
    agno3: { ppt: "#f1f5f9", note: "راسب أبيض من كلوريد الفضة AgCl يذوب في NH₄OH" },
  },
  "I⁻": {
    h2so4: { gas: true, note: "تصاعد أبخرة بنفسجية من بخار اليود تزرّق ورقة النشا" },
    agno3: { ppt: "#facc15", note: "راسب أصفر من يوديد الفضة AgI لا يذوب في NH₄OH" },
  },
  "NO₃⁻": {
    h2so4: { gas: true, note: "تصاعد أبخرة بنية محمرة من غاز NO₂" },
    agno3: { note: "لا يتكون راسب (كل أملاح النترات تذوب في الماء)" },
  },
  "SO₄²⁻": {
    bacl2: { ppt: "#f8fafc", note: "راسب أبيض من BaSO₄ لا يذوب في HCl المخفف (كشف تأكيدي)" },
  },
};

export default function FreeChemLab() {
  const [saltIdx, setSaltIdx] = useState(0);
  const [reagentKey, setReagentKey] = useState<string>("hcl");
  const [applied, setApplied] = useState(false);

  const salt = salts[saltIdx];
  const cObs = C[salt.cation]?.[reagentKey] ?? null;
  const aObs = A[salt.anion]?.[reagentKey] ?? null;
  const results = applied ? [cObs, aObs].filter((x): x is NonNullable<typeof x> => x !== null && x.note !== undefined) : [];

  const pptColor = results.find((r) => r.ppt)?.ppt;
  const hasGas = results.some((r) => r.gas);
  const flameColor = results.find((r) => r.flame)?.flame;

  return (
    <div className="card p-5">
      <h3 className="font-black mb-1">🫗 الدورق الشفاف — تجربة حرة</h3>
      <p className="text-xs text-[var(--text-dim)] mb-4">اختار الملح والكاشف بنفسك وشوف الملاحظة في الدورق: رواسب وألوان وغازات ولهب</p>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="space-y-3">
          <div>
            <label className="text-sm font-bold block mb-1">🧂 الملح / المحلول</label>
            <select value={saltIdx} onChange={(e) => { setSaltIdx(+e.target.value); setApplied(false); }} className="w-full bg-[var(--bg-soft)] border border-[var(--border)] rounded-xl px-3 py-2 text-sm">
              {salts.map((s, i) => (
                <option key={s.name} value={i}>{s.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm font-bold block mb-1">🧪 الكاشف</label>
            <select value={reagentKey} onChange={(e) => { setReagentKey(e.target.value); setApplied(false); }} className="w-full bg-[var(--bg-soft)] border border-[var(--border)] rounded-xl px-3 py-2 text-sm">
              {reagents.map((r) => (
                <option key={r.key} value={r.key}>{r.name}</option>
              ))}
            </select>
          </div>
          <button onClick={() => setApplied(true)} className="btn bg-[var(--accent)] text-[#0b1220] w-full">
            ضيف الكاشف للدورق 🫗
          </button>

          {applied && (
            <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)]">
              <p className="font-bold text-sm mb-2">📋 الملاحظة:</p>
              {results.length === 0 ? (
                <p className="text-sm text-[var(--text-dim)]">لا يحدث تغيير ملحوظ — لا راسب ولا غاز ولا تغير لون.</p>
              ) : (
                <ul className="space-y-1 text-sm text-[var(--text-dim)]">
                  {results.map((r, i) => (
                    <li key={i}>• {r.note}</li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        <div className="flex flex-col items-center justify-center">
          <svg viewBox="0 0 220 260" className="w-full max-w-[260px]">
            {flameColor && applied && (
              <>
                <ellipse cx="110" cy="238" rx="26" ry="34" fill={flameColor} opacity="0.85" />
                <ellipse cx="110" cy="244" rx="14" ry="20" fill="#fef3c7" opacity="0.9" />
              </>
            )}
            {/* جسم الدورق الشفاف */}
            <path d="M70 20 L70 60 L40 210 Q35 235 62 235 L158 235 Q185 235 180 210 L150 60 L150 20" fill="rgba(148, 197, 255, 0.10)" stroke="var(--accent)" strokeWidth="2.5" />
            {/* السائل */}
            <path d="M56 130 L40 210 Q35 235 62 235 L158 235 Q185 235 180 210 L164 130 Z" fill="rgba(125, 196, 248, 0.28)" />
            {/* الراسب */}
            {applied && pptColor && (
              <g>
                <ellipse cx="110" cy="228" rx="44" ry="9" fill={pptColor} stroke="var(--border)" strokeWidth="1" />
                <circle cx="88" cy="218" r="4" fill={pptColor} stroke="var(--border)" strokeWidth="0.8" />
                <circle cx="108" cy="222" r="4" fill={pptColor} stroke="var(--border)" strokeWidth="0.8" />
                <circle cx="128" cy="218" r="4" fill={pptColor} stroke="var(--border)" strokeWidth="0.8" />
                <circle cx="98" cy="212" r="3" fill={pptColor} stroke="var(--border)" strokeWidth="0.8" />
                <circle cx="120" cy="212" r="3" fill={pptColor} stroke="var(--border)" strokeWidth="0.8" />
              </g>
            )}
            {/* فقاعات الغاز */}
            {applied && hasGas && (
              <g fill="none" stroke="#e0f2fe" strokeWidth="1.5">
                <circle cx="90" cy="200" r="3.5" />
                <circle cx="105" cy="185" r="2.5" />
                <circle cx="120" cy="205" r="3" />
                <circle cx="98" cy="165" r="2" />
                <circle cx="115" cy="150" r="2.5" />
                <circle cx="88" cy="140" r="1.8" />
                <circle cx="108" cy="128" r="1.5" />
              </g>
            )}
            <rect x="60" y="14" width="100" height="10" rx="4" fill="var(--card)" stroke="var(--accent)" strokeWidth="2" />
          </svg>
          <p className="text-xs text-[var(--text-dim)] mt-2 text-center">
            {applied
              ? flameColor
                ? `🔥 لون اللهب ظاهر بالكشف`
                : pptColor
                  ? "⬇ الراسب مترسب في قاع الدورق"
                  : hasGas
                    ? "🫧 غاز يتصاعد من الدورق"
                    : "المحلول كما هو"
              : "الدورق جاهز — اختار واضغط «ضيف الكاشف»"}
          </p>
        </div>
      </div>
    </div>
  );
}
