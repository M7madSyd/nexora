import fs from "node:fs";
import path from "node:path";
import type { SummaryBook } from "./types";

const DIR = path.join(process.cwd(), "content", "summaries");
const KINDS = new Set(["idea", "rule", "step", "warning"]);

/** Structural check. Any error fails the build, so a bad summary never reaches the site. */
export function validateSummary(b: unknown, file: string): string[] {
  const e: string[] = [];
  const push = (m: string) => e.push(`${file}: ${m}`);
  if (!b || typeof b !== "object") return [`${file}: not a JSON object`];
  const book = b as Partial<SummaryBook>;
  if (!book.id) push("missing id");
  if (!book.title) push("missing title");
  if (!book.source?.book) push("missing source.book");
  if (!Array.isArray(book.chapters) || !book.chapters.length) push("chapters must be a non-empty array");
  const chapterIds = new Set<string>();
  const badFigure = (where: string, f: unknown) => {
    if (f === undefined || f === null) return;
    const fig = f as Record<string, unknown>;
    if (!fig || typeof fig !== "object") return push(`${where}: figure must be an object`);
    if (typeof fig.src !== "string" || !fig.src) push(`${where}: figure needs a src`);
    if (fig.src && !String(fig.src).startsWith("/")) push(`${where}: figure src must be an absolute path like /summaries/figs/...`);
  };
  const badFigures = (where: string, list: unknown) => {
    if (list === undefined || list === null) return;
    if (!Array.isArray(list)) return push(`${where}: figures must be an array`);
    list.forEach((f, i) => badFigure(`${where} figures[${i}]`, f));
  };
  const exerciseIds = new Set<string>();
  for (const c of book.chapters ?? []) {
    if (!c.id || !c.title) push(`chapter without id/title`);
    if (chapterIds.has(c.id)) push(`duplicate chapter id ${c.id}`);
    chapterIds.add(c.id);
    if (!Array.isArray(c.sections) || !c.sections.length) push(`chapter ${c.id}: sections must be a non-empty array`);
    for (const s of c.sections ?? []) {
      if (!s.id || !s.title) push(`section without id/title in chapter ${c.id}`);
      // A section that only carries the book's end-of-chapter questions has no key points of its
      // own; it is still valid as long as it actually shows exercises.
      const hasExercises = Array.isArray(s.exercises) && s.exercises.length > 0;
      if (!Array.isArray(s.keyPoints) || (!s.keyPoints.length && !hasExercises)) {
        push(`section ${s.id}: keyPoints must be non-empty (unless the section carries exercises)`);
      }
      badFigure(`section ${s.id}`, (s as { figure?: unknown }).figure);
      badFigures(`section ${s.id}`, (s as { figures?: unknown }).figures);
      for (const k of s.keyPoints ?? []) {
        if (!KINDS.has(k.kind)) push(`section ${s.id}: keyPoint kind must be idea|rule|step|warning (got ${String(k.kind)})`);
        if (!k.text) push(`section ${s.id}: keyPoint without text`);
        // a "step" key point may carry its steps as separate lines (steps[]) or as running text;
        // both are allowed, so a missing steps[] is not an error
        if (k.steps !== undefined && !Array.isArray(k.steps)) push(`section ${s.id}: keyPoint steps must be an array`);
        badFigure(`section ${s.id} keyPoint`, (k as { figure?: unknown }).figure);
        badFigures(`section ${s.id} keyPoint`, (k as { figures?: unknown }).figures);
      }
      if (!Array.isArray(s.exercises)) push(`section ${s.id}: exercises must be an array (may be empty)`);
      for (const x of s.exercises ?? []) {
        if (!x.id) push(`section ${s.id}: exercise without id`);
        if (exerciseIds.has(x.id)) push(`duplicate exercise id ${x.id}`);
        exerciseIds.add(x.id);
        if (!x.question) push(`exercise ${x.id}: missing question`);
        if (!x.answer || !String(x.answer).trim()) push(`exercise ${x.id}: missing answer`);
        badFigure(`exercise ${x.id}`, (x as { figure?: unknown }).figure);
        badFigures(`exercise ${x.id}`, (x as { figures?: unknown }).figures);
      }
    }
  }
  return e;
}

let cache: SummaryBook[] | null = null;

export function summaryBooks(): SummaryBook[] {
  if (cache) return cache;
  let files: string[] = [];
  try {
    files = fs.readdirSync(DIR).filter((f) => f.endsWith(".json"));
  } catch {
    files = [];
  }
  const errors: string[] = [];
  const books: SummaryBook[] = [];
  for (const f of files) {
    const raw = fs.readFileSync(path.join(DIR, f), "utf8");
    let json: unknown;
    try {
      json = JSON.parse(raw);
    } catch (err) {
      errors.push(`${f}: invalid JSON (${(err as Error).message})`);
      continue;
    }
    const errs = validateSummary(json, f);
    if (errs.length) errors.push(...errs);
    else books.push(json as SummaryBook);
  }
  if (errors.length) throw new Error(`Summary content is invalid:\n${errors.join("\n")}`);
  cache = books;
  return books;
}

export function getSummaryBook(id: string): SummaryBook | null {
  return summaryBooks().find((b) => b.id === id) ?? null;
}

export function getSummaryChapter(bookId: string, chapterId: string) {
  const book = getSummaryBook(bookId);
  if (!book) return null;
  const chapter = book.chapters.find((c) => c.id === chapterId);
  return chapter ? { book, chapter } : null;
}
