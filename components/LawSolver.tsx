"use client";

import { useMemo, useState } from "react";
import Icon from "./Icon";
import { LAWS, type LawDef } from "../lib/lawSolvers";

export default function LawSolver({ lawIds }: { lawIds: string[] }) {
  const laws = LAWS.filter((l) => lawIds.includes(l.id));
  const [lawId, setLawId] = useState(laws[0]?.id ?? "");
  const law = useMemo(() => laws.find((l) => l.id === lawId) ?? laws[0], [laws, lawId]);
  const [vals, setVals] = useState<Record<string, number>>(() => Object.fromEntries((laws[0]?.inputs ?? []).map((i) => [i.key, i.def ?? 0])));
  const [out, setOut] = useState<ReturnType<LawDef["solve"]> | null>(null);

  if (!law) return null;
  const pick = (id: string) => {
    const l = laws.find((x) => x.id === id)!;
    setLawId(id);
    setVals(Object.fromEntries(l.inputs.map((i) => [i.key, i.def ?? 0])));
    setOut(null);
  };

  return (
    <div className="card p-5" id="solver">
      <h3 className="font-black mb-1 inline-flex items-center gap-1.5"><Icon name="exams" size={18} /> حل المسألة خطوة بخطوة</h3>
      <p className="text-xs text-[var(--text-dim)] mb-4">اختار القانون، دخّل الأرقام، وشوف الحل خطوة خطوة زي ورقة الامتحان.</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {laws.map((l) => (
          <button key={l.id} onClick={() => pick(l.id)} className={`chip text-xs ${l.id === law.id ? "border-[var(--accent)] text-[var(--accent)]" : ""}`}>
            {l.name}
          </button>
        ))}
      </div>

      <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] mb-4 text-center font-black text-lg grad-text" dir="ltr">
        {law.law}
      </div>

      <div className="grid sm:grid-cols-3 gap-3 mb-4">
        {law.inputs.map((inp) => (
          <label key={inp.key} className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] block">
            <span className="text-xs text-[var(--text-dim)] block mb-1">{inp.label}{inp.unit ? ` (${inp.unit})` : ""}</span>
            <input
              type="number"
              step="any"
              value={vals[inp.key] ?? ""}
              onChange={(e) => { setVals({ ...vals, [inp.key]: e.target.value === "" ? 0 : +e.target.value }); setOut(null); }}
              className="w-full bg-transparent font-black text-lg outline-none"
              dir="ltr"
            />
          </label>
        ))}
      </div>

      <button onClick={() => setOut(law.solve(vals))} className="chip text-sm font-black px-6 py-2 border-[var(--accent)] text-[var(--accent)]">احسب</button>

      {out && (
        <div className="mt-4 space-y-3">
          <div className="bg-[var(--bg-soft)] rounded-xl p-4 border border-[var(--border)]">
            <p className="font-bold mb-2 text-sm">📝 خطوات الحل:</p>
            <ol className="space-y-1 text-sm">
              {out.steps.map((s, i) => (
                <li key={i} className="flex gap-2"><span className="text-[var(--accent)] font-black shrink-0">{i + 1}.</span><span>{s}</span></li>
              ))}
            </ol>
          </div>
          <div className="bg-[var(--bg-soft)] rounded-xl p-4 border border-[var(--border)] text-center">
            <p className="text-xs text-[var(--text-dim)]">{out.label}</p>
            <p className="text-3xl font-black grad-text" dir="ltr">{out.value} <span className="text-base">{out.unit}</span></p>
          </div>
          <p className="text-xs text-[var(--text-dim)]">💡 جرّب نفس الأرقام على السلايدرز في التجربة فوق وقارن النتيجة بنفسك.</p>
        </div>
      )}
    </div>
  );
}
