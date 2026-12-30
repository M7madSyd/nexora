import { getLesson } from "./index";

/**
 * دروس بنك أسئلة الوزارة (phys-chN-sM) عندها أسئلة بس ومفيش ملخص مكتوب،
 * فصفحة الدرس كانت بتفتح على أزرار و«جارٍ تجهيز الامتحان…» ومفيش أي شرح.
 * هنا بنجيب نقط الدرس من مراجعة باب الكتاب (درس «الكتاب: ... — مراجعة عامة»)
 * اللي فيها نفس المحتوى — من غير ما نألّف أي حاجة جديدة.
 *
 * الخريطة: معرّف درس البنك → أرقام الأقسام في درس مراجعة الباب (بالترتيب).
 */
const PHYS_SECTION_MAP: Record<string, number[]> = {
  // الباب الأول — التيار الكهربي وقانون أوم وقانونا كيرشوف
  "phys-ch1-s1": [0],
  "phys-ch1-s2": [1],
  "phys-ch1-s3": [2],
  "phys-ch1-s4": [3],
  // الباب الثاني — التأثير المغناطيسي وأجهزة القياس
  "phys-ch2-s2": [0],
  "phys-ch2-s4": [1],
  "phys-ch2-s3": [2, 3],
  "phys-ch2-s1": [4, 5],
  // الباب الثالث — الحث الكهرومغناطيسي
  "phys-ch3-s4": [0],
  "phys-ch3-s1": [1],
  "phys-ch3-s3": [4],
  "phys-ch3-s2": [5],
  // الباب الرابع — دوائر التيار المتردد
  "phys-ch4-s1": [0, 1],
  "phys-ch4-s2": [2],
  "phys-ch4-s3": [2],
  "phys-ch4-s4": [3],
  // الباب الخامس — ازدواجية الموجة والجسيم
  "phys-ch5-s1": [4],
  "phys-ch5-s2": [0],
  // الباب السادس — الأطياف الذرية
  "phys-ch6-s1": [0, 1, 2],
  // الباب السابع — الليزر
  "phys-ch7-s1": [0, 1, 2, 3, 4, 5],
  // الباب الثامن — الإلكترونيات الحديثة
  "phys-ch8-s1": [0, 1, 2],
  "phys-ch8-s2": [3, 4],
};

export type LessonNotes = {
  sections: { title: string; points: string[] }[];
  /** درس المراجعة الكامل للباب، لو الطالب عايز يكمل */
  full?: { id: string; title: string };
};

/** ملخص الدرس من مراجعة باب الكتاب — بيرجع null لو الدرس عنده شرح/مراجعة خاصة بيه. */
export function lessonNotes(subjectId: string, lessonId: string): LessonNotes | null {
  if (subjectId !== "physics") return null;
  const lesson = getLesson(subjectId, lessonId);
  if (!lesson) return null;
  // الدرس عنده محتواه الخاص: مفيش داعي نكرر
  if (lesson.review.length > 0 || (lesson.explain && lesson.explain.length > 0)) return null;
  const wanted = PHYS_SECTION_MAP[lessonId];
  if (!wanted) return null;
  const chapter = /^phys-ch(\d)-/.exec(lessonId)?.[1];
  if (!chapter) return null;
  const review = getLesson("physics", `phys-book-ch${chapter}`);
  if (!review) return null;
  const sections = wanted
    .map((i) => review.review[i])
    .filter(Boolean)
    .map((s) => ({ title: s.heading, points: s.points }));
  if (sections.length === 0) return null;
  return { sections, full: { id: review.id, title: review.title } };
}
