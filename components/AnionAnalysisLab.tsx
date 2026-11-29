"use client";

import { useState } from "react";

export type Anion = {
  sym: string;
  name: string;
  group: string;
  hcl: string;
  h2so4: string;
  bacl2: string;
  lime: string;
  lead: string;
  agno3: string;
};

export const no = "لا يحدث تغيير ملحوظ";

export const anions: Anion[] = [
  { sym: "CO₃²⁻", name: "الكربونات", group: "الأولى", hcl: "فوران وتصاعد غاز CO₂ عديم اللون والرائحة", h2so4: "فوران وتصاعد غاز CO₂", bacl2: "يتكون راسب أبيض من BaCO₃ يذوب في HCl المخفف", lime: "يتعكر ماء الجير الرائق (راسب أبيض CaCO₃)", lead: no, agno3: "يتكون راسب من كربونات الفضة" },
  { sym: "HCO₃⁻", name: "البيكربونات (الكربونات الهيدروجينية)", group: "الأولى", hcl: "فوران وتصاعد غاز CO₂ عديم اللون والرائحة", h2so4: "فوران وتصاعد غاز CO₂", bacl2: "لا يتكون راسب في البارد (بيكربونات الباريوم ذائبة)", lime: "يتعكر ماء الجير الرائق (راسب أبيض CaCO₃)", lead: no, agno3: no },
  { sym: "SO₃²⁻", name: "الكبريتيت", group: "الأولى", hcl: "تصاعد غاز SO₂ نفاذ الرائحة (يخضّر ورقة مبللة بثاني كرومات البوتاسيوم المحمض)", h2so4: "تصاعد غاز SO₂", bacl2: "يتكون راسب أبيض من BaSO₃ يذوب في HCl المخفف", lime: no, lead: no, agno3: "راسب أبيض من كبريتيت الفضة يسود بالتسخين" },
  { sym: "S²⁻", name: "الكبريتيد", group: "الأولى", hcl: "تصاعد غاز H₂S كريه الرائحة (رائحة البيض الفاسد)", h2so4: no, bacl2: no, lime: no, lead: "تسود الورقة المبللة بأسيتات الرصاص (راسب أسود PbS)", agno3: "راسب أسود من كبريتيد الفضة" },
  { sym: "NO₂⁻", name: "النيتريت", group: "الأولى", hcl: "تصاعد غاز NO عديم اللون يتأكسد في الهواء إلى أبخرة بنية محمرة NO₂ عند فوهة الأنبوبة", h2so4: no, bacl2: no, lime: no, lead: no, agno3: no },
  { sym: "Cl⁻", name: "الكلوريد", group: "الثانية", hcl: no, h2so4: "تصاعد أبخرة عديمة اللون من غاز HCl (لا يتأكسد بالحمض)", bacl2: no, lime: no, lead: no, agno3: "راسب أبيض من كلوريد الفضة AgCl يذوب في NH₄OH" },
  { sym: "I⁻", name: "اليوديد", group: "الثانية", hcl: no, h2so4: "تصاعد أبخرة بنفسجية من بخار اليود تزرّق ورقة النشا", bacl2: no, lime: no, lead: no, agno3: "راسب أصفر من يوديد الفضة AgI لا يذوب في NH₄OH" },
  { sym: "NO₃⁻", name: "النترات", group: "الثانية", hcl: no, h2so4: "تصاعد أبخرة بنية محمرة من غاز NO₂", bacl2: no, lime: no, lead: no, agno3: "لا يتكون راسب (كل النترات تذوب)" },
  { sym: "SO₄²⁻", name: "الكبريتات", group: "الثالثة", hcl: no, h2so4: no, bacl2: "يتكون راسب أبيض من BaSO₄ لا يذوب في HCl المخفف", lime: no, lead: no, agno3: no },
];

const tests = [
  { key: "hcl" as const, label: "🧪 HCl مخفف (كاشف المجموعة الأولى)" },
  { key: "h2so4" as const, label: "🌡️ H₂SO₄ مركز ساخن (المجموعة الثانية)" },
  { key: "bacl2" as const, label: "🧂 BaCl₂ (المجموعة الثالثة)" },
  { key: "lime" as const, label: "🥛 ماء الجير الرائق" },
  { key: "lead" as const, label: "📄 ورقة أسيتات الرصاص" },
  { key: "agno3" as const, label: "🧪 AgNO₃ (كشف تأكيدي)" },
];

export default function AnionAnalysisLab() {
  const [mystery, setMystery] = useState(-1);
  const [log, setLog] = useState<string[]>([]);
  const [used, setUsed] = useState<Set<string>>(new Set());
  const [guess, setGuess] = useState<number | null>(null);


  const target = mystery >= 0 ? anions[mystery] : null;
  const done = target !== null && guess === mystery;

  function runTest(key: string, label: string) {
    if (used.has(key) || done || target === null) return;
    setUsed((p) => new Set(p).add(key));
    setLog((p) => [...p, `${label} → ${target[key as keyof Anion]}`]);
  }

  function reset() {
    setMystery(Math.floor(Math.random() * anions.length));
    setLog([]);
    setUsed(new Set());
    setGuess(null);
  }

  return (
    <div className="card p-5">
      <h3 className="font-black mb-1">🧪 معمل الكشف عن الأنيونات (الأساسي والتأكيدي)</h3>
      <p className="text-xs text-[var(--text-dim)] mb-4">ملح مجهول 🧫 — الكاشف الأساسي يحدد المجموعة، والكواشف التأكيدية تفرّق بين أفرادها (المجموعات: HCl مخفف، H₂SO₄ مركز ساخن، BaCl₂)</p>

      <div className="bg-[var(--bg-soft)] rounded-xl p-4 border border-[var(--border)] mb-4 text-center">
        <p className="text-sm text-[var(--text-dim)]">العينة المجهولة</p>
        <p className="text-3xl my-1">🧫</p>
        <p className="font-black">{target === null ? "اضغط «عينة جديدة» وابدأ التحليل 👇" : done ? `${target.name} ${target.sym} — المجموعة ${target.group} ✅` : "أنيون X مجهول ❓"}</p>
      </div>

      {target === null && (
        <div className="text-center mb-4">
          <button onClick={reset} className="btn bg-[var(--accent)] text-[#0b1220]">عينة جديدة 🧫</button>
        </div>
      )}

      <div className="flex flex-wrap gap-2 mb-4">
        {tests.map((t) => (
          <button
            key={t.key}
            onClick={() => runTest(t.key, t.label)}
            disabled={used.has(t.key) || done || target === null}
            className={`chip ${used.has(t.key) ? "opacity-40" : "hover:border-[var(--accent)]"}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {log.length > 0 && (
        <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] mb-4">
          <p className="font-bold text-sm mb-2">📋 سجل الملاحظات:</p>
          <ul className="space-y-1 text-sm text-[var(--text-dim)]">
            {log.map((l, i) => (
              <li key={i}>• {l}</li>
            ))}
          </ul>
        </div>
      )}

      {target !== null && log.length >= 2 && !done && (
        <div>
          <p className="font-bold text-sm mb-2">🤔 إيه هو الأنيون؟</p>
          <div className="flex flex-wrap gap-2">
            {anions.map((a, i) => (
              <button
                key={a.sym}
                onClick={() => setGuess(i)}
                className={`chip ${guess === i ? (i === mystery ? "!border-[var(--good)] !text-[var(--good)]" : "!border-[var(--bad)] !text-[var(--bad)]") : "hover:border-[var(--accent)]"}`}
              >
                {a.sym}
              </button>
            ))}
          </div>
          {guess !== null && guess !== mystery && (
            <p className="text-sm text-[var(--bad)] mt-2">مش هو ❌ — راجع: الكاشف الأساسي ودّاك لأنهي مجموعة؟ وإيه اللي أكدها؟</p>
          )}
        </div>
      )}

      {done && (
        <div className="mt-2 bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--good)]">
          <p className="font-black text-[var(--good)]">صح! 🎉 الأنيون هو {target.name} ({target.sym}) من المجموعة {target.group}</p>
          <button onClick={reset} className="btn bg-[var(--accent)] text-[#0b1220] mt-3 text-sm">عينة جديدة 🔁</button>
        </div>
      )}

      <p className="text-xs text-[var(--text-dim)] mt-3">💡 خط سير التحليل: الكاشف الأساسي يحدد المجموعة (غازات مع HCl المخفف / أبخرة مع H₂SO₄ المركز الساخن / راسب مع BaCl₂)، وبعدها الكشف التأكيدي: ماء الجير، ورقة أسيتات الرصاص، AgNO₃، ذوبانية الراسب في HCl.</p>
    </div>
  );
}
