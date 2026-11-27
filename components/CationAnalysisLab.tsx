"use client";

import { useEffect, useState } from "react";

type Cation = {
  sym: string;
  name: string;
  naohFew: string;
  naohExcess: string;
  nh4Few: string;
  nh4Excess: string;
  flame: string;
};

const cations: Cation[] = [
  { sym: "Cu²⁺", name: "النحاس الثنائي", naohFew: "يتكون راسب أزرق", naohExcess: "الراسب الأزرق لا يذوب في الزيادة", nh4Few: "يتكون راسب أزرق", nh4Excess: "يذوب الراسب ويتكون محلول أزرق غامق (معقد نحاس أميني)", flame: "يلون اللهب أخضر مزرق" },
  { sym: "Fe³⁺", name: "الحديد الثلاثي", naohFew: "يتكون راسب بني محمر", naohExcess: "الراسب البني المحمر لا يذوب", nh4Few: "يتكون راسب بني محمر", nh4Excess: "الراسب لا يذوب في الزيادة", flame: "لا يعطي لون مميز للهب" },
  { sym: "Al³⁺", name: "الألومنيوم", naohFew: "يتكون راسب أبيض جيلاتيني", naohExcess: "يذوب الراسب الأبيض في الزيادة", nh4Few: "يتكون راسب أبيض جيلاتيني", nh4Excess: "الراسب الأبيض لا يذوب في الزيادة", flame: "لا يعطي لون مميز للهب" },
  { sym: "Zn²⁺", name: "الزنك", naohFew: "يتكون راسب أبيض", naohExcess: "يذوب الراسب الأبيض في الزيادة", nh4Few: "يتكون راسب أبيض", nh4Excess: "يذوب الراسب في الزيادة (محلول عديم اللون)", flame: "لا يعطي لون مميز للهب" },
  { sym: "Na⁺", name: "الصوديوم", naohFew: "لا يتكون راسب", naohExcess: "لا يتكون راسب", nh4Few: "لا يتكون راسب", nh4Excess: "لا يتكون راسب", flame: "يلون اللهب أصفر ذهبي شديد" },
];

const tests = [
  { key: "naohFew" as const, label: "🧪 NaOH قطرات" },
  { key: "naohExcess" as const, label: "🧪 NaOH بزيادة" },
  { key: "nh4Few" as const, label: "🧫 NH₄OH قطرات" },
  { key: "nh4Excess" as const, label: "🧫 NH₄OH بزيادة" },
  { key: "flame" as const, label: "🔥 كشف اللهب" },
];

export default function CationAnalysisLab() {
  const [mystery, setMystery] = useState(0);

  useEffect(() => {
    setMystery(Math.floor(Math.random() * cations.length));
  }, []);
  const [log, setLog] = useState<string[]>([]);
  const [used, setUsed] = useState<Set<string>>(new Set());
  const [guess, setGuess] = useState<number | null>(null);

  const target = cations[mystery];
  const done = guess === mystery;

  function runTest(key: string, label: string) {
    if (used.has(key) || done) return;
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
      <h3 className="font-black mb-1">🔬 معمل تحليل الكاتيونات</h3>
      <p className="text-xs text-[var(--text-dim)] mb-4">عندك ملح مجهول في الدورق 🧫 — ضيف الكواشف، لاحظ الرواسب والألوان، وخمّن الكاتيون زي تحليل المعمل بالظبط</p>

      <div className="bg-[var(--bg-soft)] rounded-xl p-4 border border-[var(--border)] mb-4 text-center">
        <p className="text-sm text-[var(--text-dim)]">العينة المجهولة</p>
        <p className="text-3xl my-1">🧫</p>
        <p className="font-black">{done ? `كانت ${target.name} ${target.sym} ✅` : "ملح X — الكاتيون مجهول ❓"}</p>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {tests.map((t) => (
          <button
            key={t.key}
            onClick={() => runTest(t.key, t.label)}
            disabled={used.has(t.key) || done}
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

      {log.length >= 2 && !done && (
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
            <p className="text-sm text-[var(--bad)] mt-2">مش هو ❌ — راجع ملاحظاتك: الراسب بيذوب في الزيادة ولا لأ؟ ولون اللهب؟</p>
          )}
        </div>
      )}

      {done && (
        <div className="mt-2 bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--good)]">
          <p className="font-black text-[var(--good)]">صح! 🎉 الكاتيون هو {target.name} ({target.sym})</p>
          <button onClick={reset} className="btn bg-[var(--accent)] text-[#0b1220] mt-3 text-sm">عينة جديدة 🔁</button>
        </div>
      )}

      <p className="text-xs text-[var(--text-dim)] mt-3">💡 مفتاح الحل: ذوبانية الراسب في الزيادة + لون اللهب هما اللي بيفرقوا بين الكاتيونات المتشابهة (زي Al³⁺ و Zn²⁺).</p>
    </div>
  );
}
