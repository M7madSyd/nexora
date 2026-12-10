"use client";

/**
 * نتيجة الورقة المحفوظة على جهاز الطالب + الدرجة الفعلية بعد التظلمات.
 *
 * الورقة بتتسجل مرة واحدة عند التسليم (الاختياري + المقالي)، وبعد كده أي تظلم
 * اتحكم فيه المستر بيغيّر المجموع اللي الطالب بيشوفه، من غير ما يحتاج يعيد
 * الورقة. لو مقالي لسه بيتصحح أو فشل تصحيحه، بيتسجل بحالته ومش بيتحسب صفر.
 */

export type EssayStatus = "pending" | "ok" | "failed" | "empty" | "manual";

export type EssayMark = {
  questionId: string;
  max: number;
  /** null معناها مش متصححة (لسه / فشلت / مفيش إجابة) — مش صفر */
  mark: number | null;
  status: EssayStatus;
};

export type PaperRecord = {
  quizId: string;
  at: string;
  mcqMarks: number;
  mcqMax: number;
  essays: EssayMark[];
};

const key = (quizId: string) => `nexora:paper:${quizId}`;

export function savePaperRecord(record: PaperRecord) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key(record.quizId), JSON.stringify(record));
  } catch {
    // التخزين ممتلئ أو مقفول: النتيجة بتفضل معروضة في الصفحة
  }
}

export function readPaperRecord(quizId: string): PaperRecord | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(key(quizId));
    return raw ? (JSON.parse(raw) as PaperRecord) : null;
  } catch {
    return null;
  }
}

export type AppealMark = { questionId: string; finalMark: number | null; status: string; createdAt: string };

export type EffectiveTotal = {
  total: number;
  max: number;
  /** مقالي درجة المستر غيّرها */
  corrected: { questionId: string; from: number | null; to: number }[];
  /** مقالي لسه بتتصحح أو فشلت — مش داخلة في المجموع */
  open: EssayMark[];
};

/** مجموع الورقة بعد ما نستبدل درجة أي مقالي اتظلم فيه واتعدل */
export function effectiveTotal(record: PaperRecord, appeals: AppealMark[]): EffectiveTotal {
  const decided = new Map<string, number>();
  for (const a of appeals) {
    // التظلمات بتيجي مرتّبة من الأحدث، فأول واحدة معدّلة هي المعتمدة
    if (a.status === "regraded" && typeof a.finalMark === "number" && !decided.has(a.questionId)) {
      decided.set(a.questionId, a.finalMark);
    }
  }
  let total = record.mcqMarks;
  let max = record.mcqMax;
  const corrected: EffectiveTotal["corrected"] = [];
  const open: EssayMark[] = [];
  for (const e of record.essays) {
    const decidedMark = decided.get(e.questionId);
    if (typeof decidedMark === "number") {
      total += decidedMark;
      max += e.max;
      if (decidedMark !== e.mark) corrected.push({ questionId: e.questionId, from: e.mark, to: decidedMark });
      continue;
    }
    if (e.mark !== null) {
      total += e.mark;
      max += e.max;
    } else {
      open.push(e);
    }
  }
  return { total, max, corrected, open };
}
