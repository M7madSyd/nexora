import type { QuizQuestion } from "./content/types";

/** أقصى عدد أسئلة في محاولة واحدة (طلب محمد: مش أكتر من 20). */
export const EXAM_SIZE = 20;

/**
 * أول ظهور بس لكل نص سؤال — عشان سؤال بنفس الصيغة متكررش في نفس السحبة.
 * البنك اللي بيتعرض للطالب هو البنك بعد الفلترة دي، فأي رقم في الواجهة لازم
 * يتحسب من هنا (زرار الدرس وكارت «بنك الدرس» كانوا بيوروا رقمين مختلفين).
 */
export function dedupByStem(pool: QuizQuestion[]): QuizQuestion[] {
  const seen = new Set<string>();
  return pool.filter((q) => {
    const k = (q.passage ? q.passage.slice(0, 60) + "|" : "") + q.question.trim();
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

/** البنك الفعلي للدرس — نفس الدالة اللي QuizRunner بيسحب منها. */
export function lessonPool(questions: QuizQuestion[]): QuizQuestion[] {
  return dedupByStem(questions);
}
