"use client";

import { useEffect, useState } from "react";
import Icon from "../Icon";
import { cations, none } from "../CationAnalysisLab";
import { anions, no } from "../AnionAnalysisLab";
import { ANION_TEST_KEYS } from "@/lib/chem/anionData";
import { addChemPoints } from "@/lib/chem/progress";
import { getLog, clearLog, getNote, setNote, type LogEntry } from "@/lib/chem/log";

type Ion = { sym: string; name: string; group: string } & Record<string, string>;
const SETS = {
  cation: { ions: cations as unknown as Ion[], skip: none, keys: { hcl: "HCl", h2s: "H₂S", nh4: "NH₄OH", naohx: "NaOH بوفرة", ammco3: "(NH₄)₂CO₃", flame: "اللهب" } as Record<string, string>, noun: "الكاتيون" },
  anion: { ions: anions as unknown as Ion[], skip: no, keys: Object.fromEntries(ANION_TEST_KEYS.map((t) => [t.key, t.short])) as Record<string, string>, noun: "الأنيون" },
};
type Mode = keyof typeof SETS;

const pickRand = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
const informative = (v: string | undefined, skip: string) => !!v && v !== skip && v !== "—";

type Q = { mode: Mode; key: string; obs: string; options: Ion[]; answer: string };
function makeQ(): Q {
  const mode: Mode = pickRand(["cation", "anion"]);
  const S = SETS[mode];
  for (let n = 0; n < 50; n++) {
    const ion = pickRand(S.ions);
    const key = pickRand(Object.keys(S.keys));
    const obs = ion[key];
    if (!informative(obs, S.skip)) continue;
    const others = S.ions.filter((o) => o.sym !== ion.sym && o[key] !== obs);
    if (others.length < 3) continue;
    const opts = [ion, ...[...others].sort(() => Math.random() - 0.5).slice(0, 3)].sort(() => Math.random() - 0.5);
    return { mode, key, obs, options: opts, answer: ion.sym };
  }
  const S2 = SETS.anion; const ion = S2.ions[0];
  return { mode: "anion", key: "hcl", obs: ion.hcl, options: S2.ions.slice(0, 4), answer: ion.sym };
}

export function IonChallenge() {
  const [q, setQ] = useState<Q | null>(null);
  const [sel, setSel] = useState<string | null>(null);
  const [score, setScore] = useState({ ok: 0, total: 0 });
  useEffect(() => { setQ(makeQ()); }, []);
  if (!q) return null;
  const S = SETS[q.mode];
  const answered = sel !== null;
  function choose(sym: string) {
    if (answered) return;
    setSel(sym);
    const ok = sym === q!.answer;
    setScore((s) => ({ ok: s.ok + (ok ? 1 : 0), total: s.total + 1 }));
    addChemPoints(ok ? 5 : 0, ok ? "challenge-ok" : "challenge-miss");
  }
  const ion = S.ions.find((i) => i.sym === q.answer)!;
  return (
    <div className="card p-5">
      <h3 className="font-black mb-1 inline-flex items-center gap-1.5"><Icon name="bolt" size={18} /> تحدي اكتشاف الأيون</h3>
      <p className="text-xs text-[var(--text-dim)] mb-3">اختياري ومش بيقفل أي حاجة: ملاحظة من تجربة، وإنت تحدد الأيون. +5 نقاط لكل إجابة صح. النتيجة: {score.ok} / {score.total}</p>
      <div className="rounded-xl p-3 border border-[var(--border)] bg-[var(--bg-soft)] text-sm mb-3">
        <p className="text-xs text-[var(--text-dim)] mb-1">الكاشف: <b>{S.keys[q.key]}</b> ({S.noun})</p>
        <p><b>الملاحظة:</b> {q.obs}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {q.options.map((o) => (
          <button key={o.sym} onClick={() => choose(o.sym)} disabled={answered}
            className={`chip ${answered && o.sym === q.answer ? "!border-[var(--good)] !text-[var(--good)]" : ""} ${answered && sel === o.sym && o.sym !== q.answer ? "!border-[var(--bad)] !text-[var(--bad)]" : ""}`}>
            <bdi dir="ltr">{o.sym}</bdi> {o.name}
          </button>
        ))}
      </div>
      {answered && (
        <div className="mt-3 text-sm">
          <p className={sel === q.answer ? "text-[var(--good)] font-bold" : "text-[var(--bad)] font-bold"}>{sel === q.answer ? "صح! 🎉" : "غلط ❌"} الإجابة: {ion.name} (<bdi dir="ltr">{ion.sym}</bdi>) من المجموعة {ion.group}</p>
          <button className="btn btn-primary mt-2 text-sm" onClick={() => { setQ(makeQ()); setSel(null); }}>سؤال تاني ➡️</button>
        </div>
      )}
    </div>
  );
}

export function RevisionCards() {
  const [mode, setMode] = useState<Mode>("anion");
  const [i, setI] = useState(0);
  const [flip, setFlip] = useState(false);
  const S = SETS[mode];
  const ion = S.ions[i % S.ions.length];
  const rows = Object.keys(S.keys).filter((k) => informative(ion[k], S.skip));
  const move = (d: number) => { setI((x) => (x + d + S.ions.length) % S.ions.length); setFlip(false); };
  return (
    <div className="card p-5">
      <h3 className="font-black mb-1 inline-flex items-center gap-1.5"><Icon name="note" size={18} /> وضع المراجعة</h3>
      <p className="text-xs text-[var(--text-dim)] mb-3">بطاقات لكل أيون: اضغط على البطاقة عشان تشوف الكواشف ونتايجها.</p>
      <div className="flex gap-2 mb-3">
        {(["cation", "anion"] as Mode[]).map((m) => (
          <button key={m} onClick={() => { setMode(m); setI(0); setFlip(false); }} className={`chip ${mode === m ? "!border-[var(--accent)] !text-[var(--accent)]" : ""}`}>{m === "cation" ? "كاتيونات" : "أنيونات"}</button>
        ))}
      </div>
      <button onClick={() => setFlip((f) => !f)} className="w-full text-right rounded-xl p-4 border border-[var(--accent)] bg-[var(--bg-soft)] min-h-[8rem]">
        {!flip ? (
          <div className="text-center py-4">
            <p className="text-3xl font-black" dir="ltr">{ion.sym}</p>
            <p className="text-xs text-[var(--text-dim)] mt-2">إيه الكواشف اللي تكشفه؟ (اضغط للقلب)</p>
          </div>
        ) : (
          <div className="text-xs leading-relaxed space-y-1">
            <p className="font-black text-sm">{ion.name} ({" "}<bdi dir="ltr">{ion.sym}</bdi>) المجموعة {ion.group}</p>
            {rows.map((k) => (<p key={k}><b>{S.keys[k]}:</b> {ion[k]}</p>))}
          </div>
        )}
      </button>
      <div className="flex justify-between items-center mt-3 text-sm">
        <button className="btn text-sm" onClick={() => move(-1)}>→ السابق</button>
        <span className="text-[var(--text-dim)]">{(i % S.ions.length) + 1} / {S.ions.length}</span>
        <button className="btn text-sm" onClick={() => move(1)}>التالي ←</button>
      </div>
    </div>
  );
}

export function Notebook() {
  const [log, setLog] = useState<LogEntry[]>([]);
  const [note, setN] = useState("");
  useEffect(() => {
    const r = () => setLog(getLog());
    r(); setN(getNote());
    window.addEventListener("nexora:chemlog", r);
    return () => window.removeEventListener("nexora:chemlog", r);
  }, []);
  return (
    <div className="card p-5">
      <h3 className="font-black mb-1 inline-flex items-center gap-1.5"><Icon name="book" size={18} /> دفتر المعمل وسجل التجارب</h3>
      <p className="text-xs text-[var(--text-dim)] mb-3">كل كاشف تجربه في تحليل الكاتيونات والأنيونات بيتسجل هنا تلقائيًا (محفوظ على جهازك). اكتب ملاحظاتك الخاصة تحت.</p>
      <textarea value={note} onChange={(e) => { setN(e.target.value); setNote(e.target.value); }} rows={3} placeholder="ملاحظاتي..."
        className="w-full bg-[var(--bg-soft)] border border-[var(--border)] rounded-xl px-3 py-2 text-sm mb-3" />
      {log.length === 0 ? <p className="text-xs text-[var(--text-dim)]">لسه ما فيش تجارب مسجلة.</p> : (
        <>
          <div className="space-y-2 max-h-72 overflow-y-auto">
            {log.map((e, i) => (
              <div key={i} className="rounded-xl p-2 border border-[var(--border)] bg-[var(--bg-soft)] text-xs leading-relaxed">
                <p className="font-bold">{e.mode === "cation" ? "كاتيونات" : "أنيونات"} · {e.reagent} <span className="text-[var(--text-dim)] font-normal">{new Date(e.t).toLocaleString("ar-EG", { hour: "2-digit", minute: "2-digit", day: "numeric", month: "short" })}</span></p>
                <p>{e.obs}</p>
              </div>
            ))}
          </div>
          <button className="btn text-xs mt-3" onClick={() => { clearLog(); }}>مسح السجل</button>
        </>
      )}
    </div>
  );
}
