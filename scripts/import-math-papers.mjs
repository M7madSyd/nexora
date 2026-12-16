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

// الطالب مش شايف أي رسمة، فشرح الحل مايشاورش على شكل/رسمة. بيشيل الإشارة وبيسيب الحل زي ما هو.
const NOTE_FIXES = [
  ["شكل (١): ", "الحالة الأولى: "],
  ["شكل (٢): ", "الحالة الثانية: "],
  ["معطيات الشكلين كلها في النص (مين على أنهي طرف) — الرسمة توضيحية — المعطيات كلها في النص.", "معطيات الحالتين كلها في النص (مين على أنهي طرف)."],
  ["الرسمة توضيحية — المعطيات كلها في النص: ", "المعطيات كلها في النص: "],
  ["الرسمة توضيحية — المعطيات كلها في النص (", "المعطيات كلها في النص ("],
  ["الرسمة توضيحية — المعطيات كلها في النص.", "المعطيات كلها في النص."],
  ["الرسمة توضيحية والمعطيات كلها في النص.", "المعطيات كلها في النص."],
  ["والقوة أفقية كما في الرسمة:", "والقوة أفقية:"],
  [" | المعطيات كلها في النص (اتشالت عبارة «في الشكل المقابل» وأُعيدت صياغة النص ليقول كل حاجة الرسمة بتقولها، ١٥/١٢).", ""],
  [" | الرسمة توضيحية — المعطيات كلها في النص (اتشالت عبارة «في الشكل المقابل» وأُعيدت صياغة النص ليقول كل حاجة الرسمة بتقولها، ١٥/١٢).", ""],
  ["(اتشالت عبارة «في الشكل المقابل» وأُعيدت صياغة النص ليقول كل حاجة الرسمة بتقولها، ١٥/١٢)", ""],
];
const cleanNote = (s) => {
  let t = String(s ?? "");
  for (const [from, to] of NOTE_FIXES) t = t.split(from).join(to);
  return t.trim();
};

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
    out.push(`        explanation: "${esc(cleanNote(q.note))}",`);
    out.push(`        source: "${esc(p.paper)}، سؤال ${q.number}",`);
    if (p.sourceUrl) out.push(`        sourceUrl: "${esc(p.sourceUrl)}",`);
    out.push("        ministry: true,");
    // الأسئلة المعلّمة needs_review تفضل في المحتوى لكن ماتدخلش الامتحانات الشاملة.
    out.push(`        paperEligible: ${q.needs_review ? "false" : "true"},`);
    out.push('        paperKind: "ministry",');
    out.push("      },");
  }
  out.push("    ],");
  out.push("  },");
}
out.push("];");
// ===== حارس ما بعد الاستيراد =====
// السكربت بيبني الملف من البنك، والبنك مفيهوش أي حقل صور ولا سطر مصدر،
// فالتوليد لوحده بيرمي حقل figures و sourceNote من الملف الحي. الحراسة دي بتمنع ده.
const OUT_PATH = "lib/content/math-verified-papers.ts";
let generated = out.join("\n") + "\n";

const figuresOf = (text) => {
  const rows = new Map();
  for (const block of text.split('        id: "').slice(1)) {
    const qid = block.split('"', 1)[0];
    if (/figures:\s*\[/.test(block.split("\n      },")[0])) rows.set(qid, true);
  }
  return rows;
};
const sourceNotesOf = (text) => {
  const notes = new Map();
  for (const block of text.split("\n  {").slice(1)) {
    const id = (block.match(/id: "([^"]+)"/) ?? [])[1];
    const note = (block.match(/sourceNote: "((?:[^"\\]|\\.)*)"/) ?? [])[1];
    if (id && note) notes.set(id, note);
  }
  return notes;
};

let previous = "";
try {
  previous = readFileSync(OUT_PATH, "utf8");
} catch {
  previous = "";
}
if (previous) {
  const before = figuresOf(previous);
  const after = figuresOf(generated);
  const lost = [...before.keys()].filter((id) => !after.has(id));
  if (lost.length) {
    console.error(`رفضت الرفعة: ${lost.length} سؤال هيفقد رسمته لو الملف اتكتب بالبنك ده.`);
    for (const id of lost.slice(0, 20)) console.error(`  - ${id}`);
    console.error("الملف ما اتغيرش. ارجع البنك يحط حقل الصور، أو اربط الرسومات يدويًا بعد المراجعة.");
    process.exit(1);
  }
  // سطور المصدر المكتوبة بإيد بتتنقل تلقائيًا لو البنك مش بيبعتها.
  const notes = sourceNotesOf(previous);
  for (const [paperId, note] of notes) {
    const marker = `    id: "${paperId}",\n`;
    const i = generated.indexOf(marker);
    if (i === -1) continue;
    const titleEnd = generated.indexOf("\n", generated.indexOf('    title: "', i)) + 1;
    const blockEnd = generated.indexOf("\n  },", titleEnd);
    if (generated.slice(titleEnd, blockEnd).includes("sourceNote:")) continue;
    generated = generated.slice(0, titleEnd) + `    sourceNote: "${note}",\n` + generated.slice(titleEnd);
  }
  const figsBefore = figuresOf(previous).size;
  const figsAfter = figuresOf(generated).size;
  console.log(`حارس الرسومات: ${figsBefore} صف فيه رسمة قبل، ${figsAfter} بعده.`);
}

// حقول بيانات مصدر ممنوع توصل للمحتوى اللي الطالب بيشوفه (أسماء ملفات PDF وحالة المفتاح).
const FORBIDDEN_FIELDS = ["answer_key_status", "official_pdf", "image_path", "source_column", "question_en", "answer_key"];
const leaked = FORBIDDEN_FIELDS.filter((f) => new RegExp(`\\b${f}\\s*:`).test(generated));
if (leaked.length) {
  console.error(`رفضت الرفعة: حقول مصدر هتتكتب في المحتوى: ${leaked.join(", ")}`);
  console.error("الملف ما اتغيرش.");
  process.exit(1);
}

writeFileSync(OUT_PATH, generated, "utf8");
console.log(`papers: ${papers.size}, questions: ${qs.length}`);
