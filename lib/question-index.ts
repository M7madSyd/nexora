import { subjects } from "./content";
import { essayPool } from "./content/essays";
import type { QuizQuestion } from "./content/types";

/**
 * فهرس كل سؤال في المنصة بمكانه (المادة والدرس).
 * بيستخدمه سجل الإجابات عشان يكتب مادة ودرس كل سؤال، وصفحة المراجعة عشان تلاقي نص السؤال وشرحه من الـid.
 */
export type QuestionMeta = {
  q: QuizQuestion;
  subjectId: string;
  subjectTitle: string;
  lessonId: string;
  lessonTitle: string;
};

let cache: Map<string, QuestionMeta> | null = null;

function build(): Map<string, QuestionMeta> {
  const map = new Map<string, QuestionMeta>();
  for (const s of subjects) {
    for (const l of s.lessons) {
      for (const q of l.quiz ?? []) {
        if (!map.has(q.id)) {
          map.set(q.id, { q, subjectId: s.id, subjectTitle: s.title, lessonId: l.id, lessonTitle: l.title });
        }
      }
    }
  }
  for (const [subjectId, qs] of Object.entries(essayPool)) {
    const s = subjects.find((x) => x.id === subjectId);
    for (const q of qs) {
      if (!map.has(q.id)) {
        map.set(q.id, {
          q,
          subjectId,
          subjectTitle: s?.title ?? subjectId,
          lessonId: "",
          lessonTitle: "أسئلة مقالية (نماذج وزارة)",
        });
      }
    }
  }
  return map;
}

export function questionIndex(): Map<string, QuestionMeta> {
  if (!cache) cache = build();
  return cache;
}

export function questionMeta(id: string): QuestionMeta | null {
  return questionIndex().get(id) ?? null;
}

export function subjectTitleOf(subjectId: string | null | undefined): string {
  if (!subjectId) return "مواد تانية";
  return subjects.find((s) => s.id === subjectId)?.title ?? subjectId;
}
