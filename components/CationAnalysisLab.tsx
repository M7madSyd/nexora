"use client";

import { useState } from "react";
import Icon from "./Icon";

export type Cation = {
  sym: string;
  name: string;
  group: string;
  hcl: string;
  h2s: string;
  nh4: string;
  naohx: string;
  ammco3: string;
  flame: string;
};

export const none = "لا يتكون راسب";

export const cations: Cation[] = [
  { sym: "Ag⁺", name: "الفضة الأحادية", group: "الأولى", hcl: "يتكون راسب أبيض من كلوريد الفضة AgCl (لا يذوب في الماء الساخن، يذوب في NH4OH)", h2s: none, nh4: none, naohx: "—", ammco3: none, flame: "لا يعطي لونًا مميزًا" },
  { sym: "Pb²⁺", name: "الرصاص الثنائي", group: "الأولى", hcl: "يتكون راسب أبيض من كلوريد الرصاص PbCl₂ (يذوب في الماء الساخن ويتبلور عند التبريد)", h2s: none, nh4: none, naohx: "—", ammco3: none, flame: "لا يعطي لونًا مميزًا" },
  { sym: "Cu²⁺", name: "النحاس الثنائي", group: "الثانية", hcl: none, h2s: "يتكون راسب أسود من كبريتيد النحاس CuS (يذوب في HNO₃ الساخن)", nh4: none, naohx: "—", ammco3: none, flame: "يلون اللهب أخضر مزرق" },
  { sym: "Fe²⁺", name: "الحديد الثنائي", group: "الثالثة", hcl: none, h2s: none, nh4: "يتكون راسب أبيض مخضر من Fe(OH)₂ يتحول سطحه تدريجيًا للبني المحمر في الهواء", naohx: "يتكون راسب أبيض مخضر لا يذوب في الوفرة", ammco3: none, flame: "لا يعطي لونًا مميزًا" },
  { sym: "Fe³⁺", name: "الحديد الثلاثي", group: "الثالثة", hcl: none, h2s: none, nh4: "يتكون راسب بني محمر جيلاتيني من Fe(OH)₃", naohx: "يتكون راسب بني محمر لا يذوب في الوفرة", ammco3: none, flame: "لا يعطي لونًا مميزًا" },
  { sym: "Al³⁺", name: "الألومنيوم", group: "الثالثة", hcl: none, h2s: none, nh4: "يتكون راسب أبيض جيلاتيني من Al(OH)₃", naohx: "يتكون راسب أبيض جيلاتيني يذوب في الوفرة (ميتا ألومينات NaAlO₂ ذائبة)", ammco3: none, flame: "لا يعطي لونًا مميزًا" },
  { sym: "Ca²⁺", name: "الكالسيوم", group: "الخامسة", hcl: none, h2s: none, nh4: none, naohx: "—", ammco3: "يتكون راسب أبيض من كربونات الكالسيوم CaCO₃ (يذوب في HCl المخفف)", flame: "يلون اللهب أحمر طوبي" },
];

const tests = [
  { key: "hcl" as const, label: "🧪 HCl مخفف (كاشف المجموعة الأولى)" },
  { key: "h2s" as const, label: "💨 H₂S في وسط حمضي (المجموعة الثانية)" },
  { key: "nh4" as const, label: "🧫 NH₄OH (المجموعة الثالثة)" },
  { key: "naohx" as const, label: "🧪 NaOH بوفرة (تمييز الثالثة)" },
  { key: "ammco3" as const, label: "🧂 (NH₄)₂CO₃ (المجموعة الخامسة)" },
  { key: "flame" as const, label: "🔥 كشف اللهب" },
];

export default function CationAnalysisLab() {
  const [mystery, setMystery] = useState(-1);
  const [log, setLog] = useState<string[]>([]);
  const [used, setUsed] = useState<Set<string>>(new Set());
  const [guess, setGuess] = useState<number | null>(null);


  const target = mystery >= 0 ? cations[mystery] : null;
  const done = target !== null && guess === mystery;

  function runTest(key: string, label: string) {
    if (used.has(key) || done || target === null) return;
    setUsed((p) => new Set(p).add(key));
    setLog((p) => [...p, `${label} → ${target[key as keyof Cation]}`]);
  }

  function reset() {
    setMystery(Math.floor(Math.random() * cations.length));
    setLog([]);
    setUsed(new Set());
    setGuess(null);
  }

  return (
    <div className="card p-5">
      <h3 className="font-black mb-1 inline-flex items-center gap-1.5"><Icon name="labs" size={18} /> معمل الكشف عن الكاتيونات (المجموعات التحليلية)</h3>
      <p className="text-xs text-[var(--text-dim)] mb-4">ملح مجهول 🧫 — ضيف كواشف المجموعات بالترتيب، لاحظ الرواسب وألوانها، وحدد الكاتيون (المنهج: المجموعات 1، 2، 3، 5)</p>

      <div className="bg-[var(--bg-soft)] rounded-xl p-4 border border-[var(--border)] mb-4 text-center">
        <p className="text-sm text-[var(--text-dim)]">العينة المجهولة</p>
        <p className="text-3xl my-1">🧫</p>
        <p className="font-black">{target === null ? "اضغط «عينة جديدة» وابدأ التحليل 👇" : done ? `${target.name} ${target.sym} — المجموعة ${target.group} ✅` : "كاتيون X مجهول ❓"}</p>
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
          <p className="font-bold text-sm mb-2">🤔 إيه هو الكاتيون؟</p>
          <div className="flex flex-wrap gap-2">
            {cations.map((c, i) => (
              <button
                key={c.sym}
                onClick={() => setGuess(i)}
                className={`chip ${guess === i ? (i === mystery ? "!border-[var(--good)] !text-[var(--good)]" : "!border-[var(--bad)] !text-[var(--bad)]") : "hover:border-[var(--accent)]"}`}
              >
                {c.sym}
              </button>
            ))}
          </div>
          {guess !== null && guess !== mystery && (
            <p className="text-sm text-[var(--bad)] mt-2">مش هو ❌ — راجع: أنهي مجموعة تحليلية ظهرت معاها النتيجة؟ ولون الراسب إيه؟</p>
          )}
        </div>
      )}

      {done && (
        <div className="mt-2 bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--good)]">
          <p className="font-black text-[var(--good)]">صح! 🎉 الكاتيون هو {target.name} ({target.sym}) من المجموعة التحليلية {target.group}</p>
          <button onClick={reset} className="btn bg-[var(--accent)] text-[#0b1220] mt-3 text-sm">عينة جديدة 🔁</button>
        </div>
      )}

      <p className="text-xs text-[var(--text-dim)] mt-3">💡 خط سير التحليل: HCl يترّسب المجموعة الأولى كلوريدات بيضاء → H₂S حمضي يرسّب الثانية (CuS أسود) → NH₄OH يرسّب الثالثة هيدروكسيدات → (NH₄)₂CO₃ يرسّب الخامسة (CaCO₃ أبيض).</p>
    </div>
  );
}
