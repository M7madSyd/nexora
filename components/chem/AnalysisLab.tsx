"use client";

import { useEffect, useState } from "react";
import Tube, { type TubeState } from "./Tube";
import { cations, none } from "../CationAnalysisLab";
import { anions, no } from "../AnionAnalysisLab";
import { CATION_BASE_COLOR, CATION_EXTRA, ANION_EXTRA, CATION_REAGENT_GROUP, ANION_REAGENT_GROUP, type Extra } from "@/lib/chem/analysis";
import { addChemPoints, recordChemEvent } from "@/lib/chem/progress";
import { addLog } from "@/lib/chem/log";

type Mode = "cation" | "anion";
type Ion = { sym: string; name: string; group: string } & Record<string, string>;

const TESTS: Record<Mode, { key: string; label: string; short: string }[]> = {
  cation: [
    { key: "hcl", label: "HCl مخفف (كاشف المجموعة الأولى)", short: "HCl" },
    { key: "h2s", label: "H₂S في وسط حمضي (المجموعة الثانية)", short: "H₂S" },
    { key: "nh4", label: "NH₄OH (المجموعة الثالثة)", short: "NH₄OH" },
    { key: "naohx", label: "NaOH بوفرة (تمييز الثالثة)", short: "NaOH وفرة" },
    { key: "ammco3", label: "(NH₄)₂CO₃ (المجموعة الخامسة)", short: "(NH₄)₂CO₃" },
    { key: "flame", label: "كشف اللهب", short: "لهب" },
  ],
  anion: [
    { key: "hcl", label: "HCl مخفف (المجموعة الأولى)", short: "HCl" },
    { key: "h2so4", label: "H₂SO₄ مركز ساخن (المجموعة الثانية)", short: "H₂SO₄" },
    { key: "bacl2", label: "BaCl₂ (المجموعة الثالثة)", short: "BaCl₂" },
    { key: "lime", label: "ماء الجير الرائق (للغاز)", short: "ماء الجير" },
    { key: "lead", label: "ورقة أسيتات الرصاص (للغاز)", short: "أسيتات الرصاص" },
    { key: "agno3", label: "AgNO₃ (كشف تأكيدي)", short: "AgNO₃" },
    { key: "heat", label: "تسخين العينة (بعد BaCl₂ أو AgNO₃)", short: "♨️ تسخين" },
  ],
};

type Rec = { label: string; obs: string; concl: string; eq: string; expl: string; positive: boolean };

export default function AnalysisLab({ mode }: { mode: Mode }) {
  const ions = (mode === "cation" ? cations : anions) as unknown as Ion[];
  const extras = mode === "cation" ? CATION_EXTRA : ANION_EXTRA;
  const groupOf = mode === "cation" ? CATION_REAGENT_GROUP : ANION_REAGENT_GROUP;
  const tests = TESTS[mode];
  const skip = mode === "cation" ? none : no;

  const [idx, setIdx] = useState(-1);
  const [recs, setRecs] = useState<Rec[]>([]);
  const [used, setUsed] = useState<string[]>([]);
  const [guess, setGuess] = useState<number | null>(null);
  const [wrong, setWrong] = useState(0);
  const [earned, setEarned] = useState<number | null>(null);
  const [tube, setTube] = useState<TubeState>({ id: 0, liquid: "#e0f2fe" });

  const target = idx >= 0 ? ions[idx] : null;
  const done = target !== null && guess === idx;
  const base = (mode === "cation" && target && CATION_BASE_COLOR[target.sym]) || "#e0f2fe";

  useEffect(() => { setTube((t) => ({ ...t, liquid: base })); }, [base]);

  function start() {
    const i = Math.floor(Math.random() * ions.length);
    setIdx(i); setRecs([]); setUsed([]); setGuess(null); setWrong(0); setEarned(null);
    setTube((t) => ({ id: t.id + 1, liquid: (mode === "cation" && CATION_BASE_COLOR[ions[i].sym]) || "#e0f2fe" }));
  }

  const noun0 = mode === "cation" ? "كاتيون" : "أنيون";
  function run(key: string, label: string) {
    if (!target || done || used.includes(key)) return;
    const ex: Extra | undefined = extras[target.sym]?.[key];
    const positive = !!ex && ex.eq !== "لا تفاعل";
    const g = groupOf[key];
    const concl = positive
      ? g ? `النتيجة موجبة ⇒ الـ${mode === "cation" ? "كاتيون" : "أنيون"} من المجموعة ${g}.` : "نتيجة مميزة تساعد في التعيين النهائي."
      : g ? `النتيجة سالبة ⇒ مش من المجموعة ${g}.` : "لا تدل على وجود هذا الاختبار الإيجابي في العينة.";
    const raw = (target[key] as string | undefined) ?? "";
    const obs = ex?.obs ? ex.obs : !raw || raw === skip || raw === "—" ? (mode === "cation" ? "لا يتكون راسب ولا يحدث تغيير ملحوظ" : "لا يحدث تغيير ملحوظ") : raw;
    setRecs((p) => [...p, { label, obs, concl, eq: positive ? ex!.eq : "لا يوجد تفاعل مميز", expl: positive ? ex!.expl : ex?.expl ?? "لا يتكون ناتج مميز مع هذا الكاشف، فنستبعد المجموعة المقابلة ونكمل بالكاشف التالي.", positive }]);
    setUsed((p) => [...p, key]);
    setTube((t) => ({ id: t.id + 1, liquid: ex?.liquid ?? base, ppt: ex?.ppt ?? null, gas: !!ex?.gas, gasColor: ex?.gasColor, flame: ex?.flame ?? null, dropColor: key === "flame" ? undefined : "#94a3b8" }));
    recordChemEvent("test");
    addLog({ t: Date.now(), mode, reagent: label, obs: `${noun0} مجهول: ${obs}` });
  }

  function pick(i: number) {
    if (done || guess === i) return;
    setGuess(i);
    if (i === idx) {
      const pts = Math.max(10, 50 - Math.max(0, used.length - 3) * 5 - wrong * 10);
      setEarned(pts);
      addChemPoints(pts, mode === "cation" ? "cation-solved" : "anion-solved");
    } else setWrong((w) => w + 1);
  }

  const noun = mode === "cation" ? "كاتيون" : "أنيون";
  return (
    <div className="card p-5">
      <h3 className="font-black mb-1">{mode === "cation" ? "🔬 تحليل الكاتيونات: عينة مجهولة" : "🧪 تحليل الأنيونات: عينة مجهولة"}</h3>
      <p className="text-xs text-[var(--text-dim)] mb-4">
        {mode === "cation" ? "أضف الكواشف بالترتيب وراقب الأنبوبة، ثم استنتج المجموعة وحدد الكاتيون." : "الكاشف الأساسي يحدد المجموعة والكواشف التأكيدية تفرّق بين أفرادها."} كل ده محاكاة آمنة على الشاشة.
      </p>

      <div className="grid md:grid-cols-2 gap-4 items-start">
        <div className="bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-center">
          <Tube s={tube} />
          <p className="font-black mt-2 text-sm">
            {target === null ? "اضغط «عينة جديدة» للبدء" : done ? `${target.name} (${target.sym}) المجموعة ${target.group} ✅` : `${noun} X مجهول ❓`}
          </p>
          {target === null || done ? (
            <button onClick={start} className="btn btn-primary mt-3 text-sm">{target === null ? "عينة جديدة 🧫" : "عينة جديدة 🔁"}</button>
          ) : null}
        </div>

        <div>
          <p className="font-bold text-sm mb-2">الكواشف</p>
          <div className="flex flex-wrap gap-2 mb-3">
            {tests.map((t) => (
              <button key={t.key} title={t.label} onClick={() => run(t.key, t.label)} disabled={!target || done || used.includes(t.key)}
                className={`chip ${used.includes(t.key) ? "opacity-40" : "hover:border-[var(--accent)]"} disabled:cursor-not-allowed`}>
                {t.short}
              </button>
            ))}
          </div>
          {recs.length === 0 && <p className="text-xs text-[var(--text-dim)]">لسه ما جربتش أي كاشف.</p>}
          <div className="space-y-2 max-h-[22rem] overflow-y-auto">
            {[...recs].reverse().map((r, i) => (
              <div key={i} className={`rounded-xl p-3 border text-xs leading-relaxed ${r.positive ? "border-[var(--accent)]" : "border-[var(--border)]"} bg-[var(--bg-soft)]`}>
                <p className="font-bold mb-1">{r.label}</p>
                <p><b>الملاحظة:</b> {r.obs}</p>
                <p><b>الاستنتاج:</b> {r.concl}</p>
                <p><b>التفسير:</b> {r.expl}</p>
                <p dir="ltr" className="mt-1 font-mono text-[11px] text-[var(--accent)] text-left">{r.eq}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {target !== null && recs.length >= 2 && !done && (
        <div className="mt-4">
          <p className="font-bold text-sm mb-2">🤔 إيه هو الـ{noun}؟ {wrong > 0 && <span className="text-[var(--bad)] font-normal">(محاولات غلط: {wrong})</span>}</p>
          <div className="flex flex-wrap gap-2">
            {ions.map((c, i) => (
              <button key={c.sym} onClick={() => pick(i)}
                className={`chip ${guess === i && i !== idx ? "!border-[var(--bad)] !text-[var(--bad)]" : "hover:border-[var(--accent)]"}`}>
                <bdi dir="ltr">{c.sym}</bdi>
              </button>
            ))}
          </div>
          {guess !== null && guess !== idx && <p className="text-xs text-[var(--bad)] mt-2">مش هو ❌ راجع الملاحظات: أنهي مجموعة ظهرت نتيجتها الموجبة؟ ولون الراسب أو الغاز إيه؟</p>}
        </div>
      )}

      {done && earned !== null && (
        <div className="mt-4 rounded-xl p-3 border border-[var(--good)] bg-[var(--bg-soft)]">
          <p className="font-black text-[var(--good)]">صح! 🎉 +{earned} نقطة. {target!.name} (<bdi dir="ltr">{target!.sym}</bdi>) من المجموعة {target!.group}</p>
        </div>
      )}
    </div>
  );
}
