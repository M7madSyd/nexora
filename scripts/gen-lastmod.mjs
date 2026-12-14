// بيولّد lib/content/lastmod.json — تاريخ آخر تعديل حقيقي لكل محتوى على الموقع،
// مأخوذ من git log لملف المحتوى اللي بيعرّف العنصر (مش تاريخ مخترع).
//
// الاستخدام: node scripts/gen-lastmod.mjs
// بيتشغّل يدويًا وقت ما المحتوى يتغير، والنتيجة بتتكمّت مع الكود عشان الـsitemap
// يقراها وقت البناء (Vercel بيبني من غير تاريخ git كامل).
//
// قاعدة الأمان: أي عنصر مالوش ملف بيعرّفه بوضوح مابيدخلش في الملف، والـsitemap
// بيرجع لسلوكه القديم (تاريخ ثابت) بدل ما يخترع تاريخ.

import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from "node:fs";
import path from "node:path";

const root = process.cwd();

function gitDate(file) {
  try {
    return execFileSync("git", ["log", "-1", "--format=%cs", "--", file], {
      cwd: root,
      encoding: "utf8",
    }).trim();
  } catch {
    return "";
  }
}

function walk(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const entry of readdirSync(dir)) {
    const p = path.join(dir, entry);
    const st = statSync(p);
    if (st.isDirectory()) walk(p, out);
    else if (/\.(ts|tsx)$/.test(p)) out.push(p);
  }
  return out;
}

// ملفات المحتوى اللي بتعرّف الدروس والمواد والحكايات والمعامل
const contentFiles = [
  ...walk("lib/content"),
  "lib/physicsChapters.ts",
  "lib/chemLabs.ts",
  "lib/al-ayyam",
].filter((f) => existsSync(f) && statSync(f).isFile());

// صفحات ثابتة: تاريخ آخر تعديل لملف الصفحة نفسه
const pageFiles = {
  "/": "app/page.tsx",
  "/subjects": "app/subjects/page.tsx",
  "/exams": "app/exams/page.tsx",
  "/summaries": "app/summaries/page.tsx",
  "/labs": "app/labs/page.tsx",
  "/labs/physics": "app/labs/physics/page.tsx",
  "/labs/chemistry": "app/labs/chemistry/page.tsx",
  "/labs/chemistry/organic": "app/labs/chemistry/organic/page.tsx",
  "/stories": "app/stories/page.tsx",
  "/stories/al-ayyam/review": "app/stories/al-ayyam/review/page.tsx",
  "/library": "app/library/page.tsx",
  "/privacy": "app/privacy/page.tsx",
  "/terms": "app/terms/page.tsx",
};

const pages = {};
for (const [route, file] of Object.entries(pageFiles)) {
  const d = existsSync(file) ? gitDate(file) : "";
  if (d) pages[route] = d;
}

// كل عنصر (مادة/درس/حكاية/فصل/معمل) بياخد أقدم تاريخ... لأ، الأحدث بين الملفات اللي بتعرّفه
const ids = {};
const conflicts = {};
const idPattern = /"?\bid"?\s*:\s*"([^"]+)"/g;
for (const file of contentFiles) {
  const date = gitDate(file);
  if (!date) continue;
  const text = readFileSync(file, "utf8");
  for (const m of text.matchAll(idPattern)) {
    const id = m[1];
    const prev = ids[id];
    if (!prev) {
      ids[id] = date;
    } else if (prev !== date) {
      const best = prev > date ? prev : date;
      ids[id] = best;
      conflicts[id] = (conflicts[id] ?? 1) + 1;
    }
  }
}

const out = {
  note: "مولّد بـ scripts/gen-lastmod.mjs من تاريخ git لكل ملف محتوى. أعد توليده لما المحتوى يتغير.",
  ids,
  pages,
};
writeFileSync("lib/content/lastmod.json", JSON.stringify(out, null, 2) + "\n", "utf8");

const dates = Object.values(ids).concat(Object.values(pages));
const uniq = [...new Set(dates)].sort();
console.log(`ids: ${Object.keys(ids).length}, pages: ${Object.keys(pages).length}, distinct dates: ${uniq.length}`);
console.log(`range: ${uniq[0]} .. ${uniq[uniq.length - 1]}`);
console.log(`ids seen in more than one file (latest wins): ${Object.keys(conflicts).length}`);
