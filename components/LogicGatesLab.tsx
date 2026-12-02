"use client";

import { useState } from "react";
import Icon from "./Icon";

type Gate = "AND" | "OR" | "NOT" | "NAND" | "NOR" | "XOR";

const GATE_FN: Record<Gate, (a: number, b: number) => number> = {
  AND: (a, b) => a & b,
  OR: (a, b) => a | b,
  NOT: (a) => (a ? 0 : 1),
  NAND: (a, b) => (a & b ? 0 : 1),
  NOR: (a, b) => (a | b ? 0 : 1),
  XOR: (a, b) => (a ^ b ? 1 : 0),
};

const GATE_AR: Record<Gate, { name: string; rule: string }> = {
  AND: { name: "AND (و)", rule: "الخرج 1 فقط لو المدخلان معًا 1" },
  OR: { name: "OR (أو)", rule: "الخرج 1 لو أي مدخل 1" },
  NOT: { name: "NOT (ليس)", rule: "تعكس المدخل: 1→0 و0→1 (مدخل واحد)" },
  NAND: { name: "NAND (ليس-و)", rule: "عكس AND: الخرج 0 فقط لو المدخلان 1" },
  NOR: { name: "NOR (ليس-أو)", rule: "عكس OR: الخرج 1 فقط لو المدخلان 0" },
  XOR: { name: "XOR (أو الحصرية)", rule: "الخرج 1 لو المدخلان مختلفان" },
};

export default function LogicGatesLab() {
  const [gate, setGate] = useState<Gate>("AND");
  const [a, setA] = useState(1);
  const [b, setB] = useState(0);

  const reset = () => { setGate("AND"); setA(1); setB(0); };

  const isNot = gate === "NOT";
  const out = GATE_FN[gate](a, isNot ? 0 : b);
  const combos: [number, number][] = isNot ? [[0, 0], [1, 0]] : [[0, 0], [0, 1], [1, 0], [1, 1]];

  const bitChip = (val: number, onClick?: () => void, label?: string) => (
    <button
      onClick={onClick}
      disabled={!onClick}
      className={`w-12 h-12 rounded-xl font-black text-xl border-2 transition ${
        val ? "bg-[var(--accent)] text-white border-[var(--accent)]" : "bg-[var(--bg-soft)] text-[var(--text-dim)] border-[var(--border)]"
      } ${onClick ? "cursor-pointer hover:scale-105" : ""}`}
      title={label}
    >
      {val}
    </button>
  );

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-black mb-1 inline-flex items-center gap-1.5"><Icon name="labs" size={18} /> معمل البوابات المنطقية وجداول الحقيقة</h3>
        <button onClick={reset} className="chip text-xs shrink-0">إعادة ضبط التجربة</button>
      </div>
      <p className="text-xs text-[var(--text-dim)] mb-4">النظام الثنائي في أفعال: بدّل المداخل وشوف الخرج وجدول الحقيقة يتحدث مباشرة</p>

      <div className="flex gap-2 mb-4 flex-wrap">
        {(Object.keys(GATE_FN) as Gate[]).map((g) => (
          <button key={g} onClick={() => setGate(g)} className={`chip text-sm ${gate === g ? "bg-[var(--accent)] text-white" : ""}`}>{g}</button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <svg viewBox="0 0 340 150" className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-soft)]">
            {/* خطوط المداخل */}
            <line x1={30} y1={55} x2={120} y2={55} stroke={a ? "var(--accent)" : "var(--border)"} strokeWidth={3} />
            {!isNot && <line x1={30} y1={105} x2={120} y2={105} stroke={b ? "var(--accent)" : "var(--border)"} strokeWidth={3} />}
            {/* جسم البوابة */}
            {gate === "NOT" ? (
              <g>
                <polygon points="120,35 120,115 185,75" fill="none" stroke="var(--text)" strokeWidth={2} />
                <circle cx={191} cy={75} r={6} fill="none" stroke="var(--text)" strokeWidth={2} />
              </g>
            ) : gate === "AND" || gate === "NAND" ? (
              <g>
                <path d="M 120 40 h 35 a 35 35 0 0 1 0 70 h -35 z" fill="none" stroke="var(--text)" strokeWidth={2} />
                {gate === "NAND" && <circle cx={197} cy={75} r={6} fill="none" stroke="var(--text)" strokeWidth={2} />}
              </g>
            ) : (
              <g>
                <path d={`M ${gate === "XOR" ? 130 : 120} 40 q 15 35 0 70 q 40 5 62 -35 q -22 -40 -62 -35`} fill="none" stroke="var(--text)" strokeWidth={2} />
                {gate === "XOR" && <path d="M 115 40 q 15 35 0 70" fill="none" stroke="var(--text)" strokeWidth={2} />}
                {gate === "NOR" && <circle cx={199} cy={75} r={6} fill="none" stroke="var(--text)" strokeWidth={2} />}
              </g>
            )}
            {/* خط الخرج */}
            <line x1={gate === "AND" ? 190 : gate === "NOT" ? 197 : gate === "NAND" ? 203 : gate === "NOR" ? 205 : 198} y1={75} x2={290} y2={75} stroke={out ? "var(--accent)" : "var(--border)"} strokeWidth={3} />
            {/* تسميات */}
            <text x={20} y={50} fontSize="12" fill={a ? "var(--accent)" : "var(--text-dim)"} fontWeight="bold">A={a}</text>
            {!isNot && <text x={20} y={100} fontSize="12" fill={b ? "var(--accent)" : "var(--text-dim)"} fontWeight="bold">B={b}</text>}
            <text x={295} y={70} fontSize="12" fill={out ? "var(--accent)" : "var(--text-dim)"} fontWeight="bold" textAnchor="end">Y={out}</text>
            <text x={160} y={140} fontSize="11" fill="var(--text-dim)" textAnchor="middle">{GATE_AR[gate].name}</text>
          </svg>
          <div className="flex items-center gap-4 mt-3 justify-center">
            <div className="text-center">
              <p className="text-xs text-[var(--text-dim)] mb-1">المدخل A</p>
              {bitChip(a, () => setA(a ? 0 : 1), "بدّل A")}
            </div>
            {!isNot && (
              <div className="text-center">
                <p className="text-xs text-[var(--text-dim)] mb-1">المدخل B</p>
                {bitChip(b, () => setB(b ? 0 : 1), "بدّل B")}
              </div>
            )}
            <div className="text-2xl text-[var(--text-dim)]">←</div>
            <div className="text-center">
              <p className="text-xs text-[var(--text-dim)] mb-1">الخرج Y</p>
              {bitChip(out)}
            </div>
          </div>
          <p className="text-center text-sm font-bold mt-3">{GATE_AR[gate].rule}</p>
        </div>

        <div>
          <p className="text-sm font-bold mb-2">جدول الحقيقة (الصف الحالي مظلل):</p>
          <table className="w-full text-center border-collapse text-sm">
            <thead>
              <tr className="border-b border-[var(--border)]">
                <th className="p-2">A</th>
                {!isNot && <th className="p-2">B</th>}
                <th className="p-2">Y</th>
              </tr>
            </thead>
            <tbody>
              {combos.map(([ca, cb]) => {
                const cy = GATE_FN[gate](ca, cb);
                const active = ca === a && (isNot || cb === b);
                return (
                  <tr key={`${ca}${cb}`} className={`border-b border-[var(--border)] ${active ? "bg-[var(--bg-soft)] font-black" : ""}`}>
                    <td className={`p-2 ${ca ? "text-[var(--accent)]" : ""}`}>{ca}</td>
                    {!isNot && <td className={`p-2 ${cb ? "text-[var(--accent)]" : ""}`}>{cb}</td>}
                    <td className={`p-2 ${cy ? "text-[var(--accent)] font-black" : ""}`}>{cy}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-4 bg-[var(--bg-soft)] rounded-xl p-3 border border-[var(--border)] text-sm">
        <p className="font-bold mb-1">💡 افتكر:</p>
        <ul className="list-disc pr-5 space-y-1 text-[var(--text-dim)]">
          <li>النظام الثنائي رقمان بس (0 و1) — 0 = جهد منخفض (OFF)، 1 = جهد مرتفع (ON) — وده لغة كل الأجهزة الرقمية.</li>
          <li>الفقاعة الصغيرة في رمز البوابة تعني النفي: NAND = AND + فقاعة، NOR = OR + فقاعة.</li>
          <li>⚠️ XOR بتختلف عن OR في حالة واحدة بس: لما المدخلان 1 ⇒ OR تعطي 1 لكن XOR تعطي 0 (حصرية!).</li>
          <li>NAND وNOR يُسمّيان البوابتان الشاملتان — أي بوابة تانية ممكن تتبني منهم بس.</li>
          <li>مثال محلول: A=1, B=0 ⇒ AND=0، OR=1، XOR=1، NAND=1، NOR=0 — طابقها على الجدول فوق.</li>
        </ul>
      </div>
    </div>
  );
}
