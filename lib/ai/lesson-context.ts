/**
 * المادة اللي بنبعت بيها للشرح بالذكاء الاصطناعي.
 *
 * الراوت ممنوع يبعت للموديل سؤال من غير محتوى، لأن النتيجة بتبقى كلام عن
 * «مفيش نقط» بدل شرح. هنا بنجمع نص الدرس الحقيقي اللي على المنصة (المراجعة
 * ووحدات الشرح). ولو الدرس نفسه فاضي، بنجمع محتوى نفس الباب من نفس المادة،
 * وبالطريقة دي الشرح بيبقى مبني على كتاب الوزارة اللي على المنصة مش على دماغ
 * الموديل. ولو مفيش محتوى خالص، بنرجّع null عشان الراوت يقول للطالب اسم الدرس
 * وليه مفيش شرح، بدل ما الموديل يرد برد مش مفيد.
 */

import { createHash } from "node:crypto";
import type { Lesson } from "@/lib/content/types";
import { getSubject } from "@/lib/content";

const CHAPTER_WORDS =
  "الأول|الثاني|الثالث|الرابع|الخامس|السادس|السابع|الثامن|التاسع|العاشر|الحادي عشر|الثاني عشر";

/** «⚡ الباب الثاني: التأثير المغناطيسي…» ⇒ «الباب الثاني» */
function chapterKey(group?: string): string | null {
  if (!group) return null;
  const m = group.match(new RegExp(`(الباب|الوحدة)\\s+(${CHAPTER_WORDS}|\\d+)`));
  return m ? `${m[1]} ${m[2]}` : null;
}

function sectionsOf(lesson: Lesson): string[] {
  const out: string[] = [];
  for (const sec of lesson.review ?? []) {
    const points = (sec.points ?? []).filter(Boolean);
    if (!points.length) continue;
    out.push([`## ${sec.heading}`, ...points.map((p) => `- ${p}`)].join("\n"));
  }
  for (const unit of lesson.explain ?? []) {
    const bits = [`## ${unit.title}`];
    if (unit.intro) bits.push(unit.intro);
    for (const [i, step] of (unit.steps ?? []).entries()) bits.push(`${i + 1}) ${step}`);
    if (unit.example) {
      bits.push(`مثال: ${unit.example.question}`);
      for (const [i, step] of (unit.example.steps ?? []).entries()) bits.push(`خطوة ${i + 1}: ${step}`);
      bits.push(`الإجابة: ${unit.example.answer}`);
    }
    out.push(bits.join("\n"));
  }
  return out;
}

export type LessonMaterial = {
  /** النص اللي بيتبعت للموديل كمرجع */
  text: string;
  /** الدرس نفسه ولا محتوى الباب اللي بيتبعه */
  source: "lesson" | "chapter";
  /** أسماء الدروس اللي المحتوى اتجمع منها — للعرض والتشخيص */
  from: string[];
};

const MAX_CHARS = 7000;

export function lessonMaterial(subjectId: string, lesson: Lesson): LessonMaterial | null {
  const own = sectionsOf(lesson);
  if (own.length) {
    return { text: own.join("\n\n").slice(0, MAX_CHARS), source: "lesson", from: [lesson.title] };
  }

  // الدرس فاضي: نجمع محتوى نفس الباب من نفس المادة (زي محتوى كتاب الوزارة للباب)
  const key = chapterKey(lesson.group);
  if (!key) return null;
  const siblings = (getSubject(subjectId)?.lessons ?? []).filter(
    (l) => l.id !== lesson.id && chapterKey(l.group) === key
  );
  const parts: string[] = [];
  const from: string[] = [];
  let total = 0;
  for (const l of siblings) {
    const secs = sectionsOf(l);
    if (!secs.length) continue;
    const block = [`# ${l.title}`, ...secs].join("\n");
    if (total + block.length > MAX_CHARS) break;
    parts.push(block);
    from.push(l.title);
    total += block.length;
  }
  if (!parts.length) return null;
  return { text: parts.join("\n\n"), source: "chapter", from };
}

/**
 * مفتاح الكاش. فيه بصمة نص المحتوى، عشان أي شرح قديم اتولّد من غير محتوى
 * (زي رد «مفيش نقط») مايتقدّمش للطالب تاني بعد ما المحتوى بقى موجود.
 */
export function explainCacheKey(subjectId: string, lessonId: string, materialText: string): string {
  const h = createHash("sha1").update(materialText, "utf8").digest("hex").slice(0, 10);
  return `${subjectId}:${lessonId}@${h}`;
}
