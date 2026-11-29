"use client";

import { useState } from "react";
import Tube, { type TubeState } from "@/components/chem/Tube";
import { ORGANIC_EXPS, type OrgExp } from "@/lib/chem/organicData";

function Exp({ e }: { e: OrgExp }) {
  const [i, setI] = useState(0); // number of steps done
  const [id, setId] = useState(1);
  const tube: TubeState = { id, liquid: "#f4f4f4", ...e.start, ...(i > 0 ? e.steps[i - 1].tube : {}) };
  const next = e.steps[i];
  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4">
      <div className="flex items-start justify-between gap-2">
        <h2 className="font-black text-base leading-snug">{e.title}</h2>
        <span className="text-[11px] shrink-0 rounded-full bg-[var(--accent-soft,#2a2a40)] px-2 py-0.5">{e.kind} · ص{e.page}</span>
      </div>
      <p className="text-sm text-[var(--text-dim)] mt-2 leading-relaxed">{e.setup}</p>
      <div className="grid sm:grid-cols-2 gap-3 mt-3 items-center">
        <Tube s={tube} />
        <div className="space-y-2 text-sm">
          {e.steps.slice(0, i).map((s, k) => (
            <div key={k} className="rounded-xl border border-[var(--border)] p-2.5">
              <div className="font-bold">{k + 1}. {s.action}</div>
              <div className="mt-1 leading-relaxed">👁️ {s.obs}</div>
              {s.eq && <div dir="ltr" className="mt-1 whitespace-pre-wrap text-left font-mono text-[12px] text-[var(--text-dim)]">{s.eq}</div>}
            </div>
          ))}
          {next ? (
            <button onClick={() => { setI(i + 1); setId((x) => x + 1); }} className="w-full rounded-xl bg-[var(--accent,#6c5ce7)] text-white font-bold py-2.5">
              ▶ {next.action}
            </button>
          ) : (
            <div className="rounded-xl border border-green-600/40 bg-green-500/10 p-2.5 leading-relaxed">✅ الاستنتاج: {e.conclusion}</div>
          )}
          {i > 0 && <button onClick={() => { setI(0); setId((x) => x + 1); }} className="text-xs underline text-[var(--text-dim)]">إعادة التجربة</button>}
        </div>
      </div>
    </section>
  );
}

export default function OrganicLab() {
  const groups = Array.from(new Set(ORGANIC_EXPS.map((x) => x.group)));
  return (
    <div className="space-y-6">
      {groups.map((g) => (
        <div key={g} className="space-y-3">
          <h3 className="font-black text-lg">📁 {g}</h3>
          {ORGANIC_EXPS.filter((x) => x.group === g).map((e) => <Exp key={e.id} e={e} />)}
        </div>
      ))}
    </div>
  );
}
