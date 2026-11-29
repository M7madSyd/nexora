import { Subject } from "./types";
import { physics } from "./physics";
import { chemistry } from "./chemistry";
import { math as mathBase } from "./math";
import { mathBookPolar } from "./math-book";
import { mathBookVectors } from "./math-book2";
import { mathBookLine } from "./math-book3";
import { mathBookPlane } from "./math-book4";
import { mathBookBinomial } from "./math-book5";
import { mathBookImplicit } from "./math-book6";
import { mathBookHigher } from "./math-book7";
import { mathBookExpLog } from "./math-book8";
import { mathBookRates } from "./math-book9";
import { mathBookMonotone } from "./math-book10";

const MATH_GROUPS: Record<string, string> = {
  "math-book-binomial": "📐 الوحدة ١: الجبر", "permutations-binomial": "📐 الوحدة ١: الجبر", "complex-numbers": "📐 الوحدة ١: الجبر",
  "math-book-polar": "📏 الوحدة ٢: الهندسة وحساب المثلثات", "math-book-vectors": "📏 الوحدة ٢: الهندسة وحساب المثلثات", "math-book-line": "📏 الوحدة ٢: الهندسة وحساب المثلثات", "math-book-plane": "📏 الوحدة ٢: الهندسة وحساب المثلثات", "geometry-3d": "📏 الوحدة ٢: الهندسة وحساب المثلثات",
  "math-book-implicit": "📈 الوحدة ٣: التفاضل والتكامل", "math-book-higher": "📈 الوحدة ٣: التفاضل والتكامل", "math-book-explog": "📈 الوحدة ٣: التفاضل والتكامل", "math-book-rates": "📈 الوحدة ٣: التفاضل والتكامل", "math-book-monotone": "📈 الوحدة ٣: التفاضل والتكامل", "limits-continuity": "📈 الوحدة ٣: التفاضل والتكامل", "differentiation": "📈 الوحدة ٣: التفاضل والتكامل", "integration": "📈 الوحدة ٣: التفاضل والتكامل",
  "mechanics": "⚙️ الميكانيكا",
};
const mathLessons = [mathBookBinomial, mathBookPolar, mathBookVectors, mathBookLine, mathBookPlane, mathBookImplicit, mathBookHigher, mathBookExpLog, mathBookRates, mathBookMonotone, ...mathBase.lessons];
const math: Subject = { ...mathBase, lessons: mathLessons.map((l) => (MATH_GROUPS[l.id] && !l.group ? { ...l, group: MATH_GROUPS[l.id] } : l)) };
import { english, arabic, italian } from "./english";

const ARABIC_GROUPS: [string, (id: string) => boolean][] = [
  ["📝 النصوص: نماذج الوزارة (استرشادي وسابق)", (id) => id.startsWith("ar-min-")],
  ["📖 قراءة عامة", (id) => id.startsWith("ar-gen-") || id === "ar-qiraa" || id === "qiraah-quds"],
  ["📚 قراءة أدبية", (id) => id.startsWith("ar-lit-")],
  ["🎼 النصوص المقررة", (id) => id === "ar-nosos" || id === "ahwaka-ya-watani"],
  ["🎭 القصة: الأيام", (id) => id === "ar-qissa" || id === "alayam-part2"],
  ["✨ البلاغة", (id) => id === "ar-balagha" || id === "balagha-advanced"],
  ["📜 الأدب", (id) => id === "ar-adab" || id === "adab-diwan-apollo"],
  ["✏️ النحو", (id) => id.startsWith("nahw-") || id === "ar-nahw"],
  ["🧪 قصائد تدريب من تأليفنا (مش من الوزارة)", (id) => id.startsWith("ar-nus-")],
];
function groupArabic(s: Subject): Subject {
  const order = (id: string) => { const i = ARABIC_GROUPS.findIndex(([, f]) => f(id)); return i < 0 ? 99 : i; };
  const lessons = s.lessons.map((l) => { const g = ARABIC_GROUPS.find(([, f]) => f(l.id)); return g ? { ...l, group: g[0] } : l; });
  return { ...s, lessons: lessons.map((l, i) => ({ l, i })).sort((a, b) => order(a.l.id) - order(b.l.id) || a.i - b.i).map((x) => x.l) };
}

export const subjects: Subject[] = [math, physics, chemistry, groupArabic(arabic), english, italian];

export function getSubject(id: string) {
  return subjects.find((s) => s.id === id);
}

export function getLesson(subjectId: string, lessonId: string) {
  return getSubject(subjectId)?.lessons.find((l) => l.id === lessonId);
}

export function totalQuestions(s: Subject) {
  return s.lessons.reduce((n, l) => n + l.quiz.length, 0);
}
