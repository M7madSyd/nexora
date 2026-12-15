// بيحوّل الملف المجمّع للأسئلة الموثقة (JSON) لملف محتوى واحد للمنصة.
// إعادة التشغيل بنسخة أحدث بتستبدل الملف بالكامل، فمفيش تكرار أسئلة.
// الاستخدام: node scripts/import-math-papers.mjs /downloads/math_bank_verified-xxxx.json
import { readFileSync, writeFileSync } from "node:fs";

const src = process.argv[2];
if (!src) {
  console.error("usage: node scripts/import-math-papers.mjs <bank.json>");
  process.exit(1);
}
const bank = JSON.parse(readFileSync(src, "utf8"));
const qs = (bank.questions ?? []).filter((q) => q.question && Array.isArray(q.options) && q.options.length);
const isPure = (q) => (q.subject ?? "").includes("البحتة");
const prefixOf = (q) => (isPure(q) ? "mathpure" : "mathapplied");
const slug = (q) => {
  const seg = (q.source_url ?? "").split("/").filter(Boolean).pop() ?? "";
  const base = seg || (q.paper ?? "").trim();
  return base.replace(/[^a-zA-Z0-9-]+/g, "-").replace(/-+/g, "-").toLowerCase() || "paper";
};
const esc = (s) => String(s).replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\n");

const papers = new Map();
for (const q of qs) {
  const id = `${prefixOf(q)}-${slug(q)}`;
  if (!papers.has(id)) papers.set(id, { id, subject: q.subject, paper: q.paper, sourceUrl: q.source_url, questions: [] });
  papers.get(id).questions.push(q);
}

const out = [];
out.push('import type { Lesson } from "./types";\n');
out.push(`// مولّد آليًا من ${src.split("/").pop()} — ${qs.length} سؤالًا موثقًا في ${papers.size} ورقة.`);
out.push("// أعد توليده بـ: node scripts/import-math-papers.mjs <bank.json>");
out.push("export const MATH_VERIFIED_PAPERS: Lesson[] = [");
for (const p of papers.values()) {
  const n = p.questions.length;
  out.push("  {");
  out.push(`    id: "${p.id}",`);
  out.push(`    title: "${esc(p.paper)} (${n} سؤالًا موثقًا)",`);
  out.push('    group: "🧪 نماذج الوزارة الاسترشادية والامتحانات السابقة",');
  out.push('    status: "مكتمل",');
  out.push("    review: [],");
  out.push("    quiz: [");
  for (const q of p.questions) {
    const opts = q.options.map((o) => `"${esc(o)}"`).join(", ");
    out.push("      {");
    out.push(`        id: "${p.id}-q${q.number}",`);
    out.push(`        question: "${esc(q.question)}",`);
    out.push(`        options: [${opts}],`);
    out.push(`        correctIndex: ${Number(q.correct_index)},`);
    out.push(`        explanation: "${esc(q.note ?? "")}",`);
    out.push(`        source: "${esc(p.paper)}، سؤال ${q.number}",`);
    if (p.sourceUrl) out.push(`        sourceUrl: "${esc(p.sourceUrl)}",`);
    out.push("        ministry: true,");
    out.push("        paperEligible: true,");
    out.push('        paperKind: "ministry",');
    out.push("      },");
  }
  out.push("    ],");
  out.push("  },");
}
out.push("];");
writeFileSync("lib/content/math-verified-papers.ts", out.join("\n") + "\n", "utf8");
console.log(`papers: ${papers.size}, questions: ${qs.length}`);
