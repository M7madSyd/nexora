import { Subject, Lesson } from "./types";
import { physics } from "./physics";
import { chemistry as chemistryBase } from "./chemistry";
import { orgPolyAlkynes, orgCyclicBenzene } from "./chem-org-b";
import { orgAlcohols } from "./chem-org-c";
import { orgPhenols } from "./chem-org-d";
import { orgAcids } from "./chem-org-e";
import { math as mathBase } from "./math";
import { mathBookPolar } from "./math-book";
import { mathBookVectors } from "./math-book2";
import { mathBookCoords3d } from "./math-book-coords3d";
import { mathBookLine } from "./math-book3";
import { mathBookPlane } from "./math-book4";
import { mathBookBinomial } from "./math-book5";
import { mathBookImplicit } from "./math-book6";
import { mathBookHigher } from "./math-book7";
import { mathBookExpLog } from "./math-book8";
import { mathBookRates } from "./math-book9";
import { mathBookMonotone } from "./math-book10";
import { mathBookExtrema } from "./math-book11";
import { mathBookCurves } from "./math-book12";
import { mathBookApps } from "./math-book13";
import { mathBookIntExpLog } from "./math-book14";
import { mathBookIntMethods } from "./math-book15";
import { mathBookDefInt } from "./math-book16";
import { mathBookIntApps } from "./math-book17";
import { appBookMoments } from "./math-book18";
import { appBookParallel } from "./math-book19";
import { appBookEquilibrium } from "./math-book20";
import { appBookCouples } from "./math-book21";
import { appBookResultCouple } from "./math-book22";
import { appBookRectilinear } from "./math-book23";
import { appBookAccel } from "./math-book24";
import { appBookEx11 } from "./math-book-ex11";
import { appBookNewton } from "./math-book25";
import { appBookLift } from "./math-book26";
import { appBookImpulse } from "./math-book27";
import { appBookWork } from "./math-book28";
import { appBookEnergy } from "./math-book29";
import { appBookPower } from "./math-book30";
import { physBookCh1 } from "./ph-book1";
import { physBookCh2 } from "./ph-book2";
import { physBookCh3 } from "./ph-book3";
import { physBookCh4 } from "./ph-book4";
import { physBookCh5 } from "./ph-book5";
import { physBookCh6 } from "./ph-book6";
import { physBookCh7 } from "./ph-book7";
import { physBookCh8 } from "./ph-book8";
import { physBookReview } from "./ph-bookr";
import { bankLessons } from "./bank";
import { arLessons } from "./ar-bank";
import { AR_VERIFIED_PAPERS } from "./ar-verified-papers";
import { AR_MODEL1_PAPERS } from "./ar-model1-verified-papers";
import { AR_MODEL2_PAPERS } from "./ar-model2-verified-papers";
import { mathPure2025 } from "./math-2025";

export const MATH_GROUPS: Record<string, string> = {
  "math-book-binomial": "📐 الوحدة ١: الجبر", "permutations-binomial": "📐 الوحدة ١: الجبر", "complex-numbers": "📐 الوحدة ١: الجبر",
  "math-book-polar": "📏 الوحدة ٢: الهندسة وحساب المثلثات", "math-book-coords3d": "📏 الوحدة ٢: الهندسة وحساب المثلثات", "math-book-vectors": "📏 الوحدة ٢: الهندسة وحساب المثلثات", "math-book-line": "📏 الوحدة ٢: الهندسة وحساب المثلثات", "math-book-plane": "📏 الوحدة ٢: الهندسة وحساب المثلثات", "geometry-3d": "📏 الوحدة ٢: الهندسة وحساب المثلثات",
  "math-book-implicit": "📈 الوحدة ٣: التفاضل والتكامل", "math-book-higher": "📈 الوحدة ٣: التفاضل والتكامل", "math-book-explog": "📈 الوحدة ٣: التفاضل والتكامل", "math-book-rates": "📈 الوحدة ٣: التفاضل والتكامل", "math-book-monotone": "📈 الوحدة ٣: التفاضل والتكامل", "math-book-extrema": "📈 الوحدة ٣: التفاضل والتكامل", "math-book-curves": "📈 الوحدة ٣: التفاضل والتكامل", "math-book-apps": "📈 الوحدة ٣: التفاضل والتكامل", "math-book-int-explog": "📈 الوحدة ٣: التفاضل والتكامل", "math-book-int-methods": "📈 الوحدة ٣: التفاضل والتكامل", "math-book-def-int": "📈 الوحدة ٣: التفاضل والتكامل", "math-book-int-apps": "📈 الوحدة ٣: التفاضل والتكامل", "limits-continuity": "📈 الوحدة ٣: التفاضل والتكامل", "differentiation": "📈 الوحدة ٣: التفاضل والتكامل", "integration": "📈 الوحدة ٣: التفاضل والتكامل",
  "mechanics": "⚙️ الميكانيكا",
  "app-book-moments": "⚙️ الميكانيكا",
  "app-book-parallel": "⚙️ الميكانيكا",
  "app-book-equilibrium": "⚙️ الميكانيكا",
  "app-book-couples": "⚙️ الميكانيكا",
  "app-book-result-couple": "⚙️ الميكانيكا",
  "app-book-rectilinear": "🚀 الديناميكا",
  "app-book-accel": "🚀 الديناميكا",
  "app-book-ex11": "🚀 الديناميكا",
  "app-book-newton": "🚀 الديناميكا",
  "app-book-lift": "🚀 الديناميكا",
  "app-book-impulse": "🚀 الديناميكا",
  "app-book-work": "⚡ الشغل والطاقة",
  "app-book-energy": "⚡ الشغل والطاقة",
  "app-book-power": "⚡ الشغل والطاقة",
};
// دروس قديمة اتدمجت في دروس الكتاب (differentiation/integration) أو بقت درس 3-1 الرسمي (geometry-3d)
const MATH_MERGED = new Set(["differentiation", "integration", "geometry-3d", "permutations-binomial", "limits-continuity", "complex-numbers", "mechanics"]);
const mathLessons = [mathBookBinomial, mathBookPolar, mathBookCoords3d, mathBookVectors, mathBookLine, mathBookPlane, mathBookImplicit, mathBookHigher, mathBookExpLog, mathBookRates, mathBookMonotone, mathBookExtrema, mathBookCurves, mathBookApps, mathBookIntExpLog, mathBookIntMethods, mathBookDefInt, mathBookIntApps, appBookMoments, appBookParallel, appBookEquilibrium, appBookCouples, appBookResultCouple, appBookRectilinear, appBookAccel, appBookEx11, appBookNewton, appBookLift, appBookImpulse, appBookWork, appBookEnergy, appBookPower, ...mathBase.lessons.filter((l) => !MATH_MERGED.has(l.id))];
/** دروس الرياضيات التطبيقية من الكتاب (الاستاتيكا والديناميكا) — بتغذي ورقة التطبيقية. */
export const mathAppliedLessons: Lesson[] = mathLessons.filter((l) => l.id.startsWith("app-book-"));
/** دروس كتاب الرياضيات البحتة (الجبر والهندسة والتفاضل) — بتغذي اختيار فصول ورقة البحتة. */
export const mathPureBookLessons: Lesson[] = mathLessons.filter((l) => l.id.startsWith("math-book-"));

const math: Subject = { ...mathBase, lessons: [mathPure2025, ...mathLessons].map((l) => (MATH_GROUPS[l.id] && !l.group ? { ...l, group: MATH_GROUPS[l.id] } : l)) };
import { english, arabic, italian } from "./english";
import { EN_U1_6_FOCUSED } from "./en-u1-6-focused";

/**
 * ورقة تدريب إنجليزي مركّزة على الوحدات ١–٦ (١٤ سؤال اختيار من متعدد).
 * مش ورقة وزارة ومش امتحان شامل — بنك مستقل بيتحمّل مع الإنجليزي زي باقي
 * البنوك (نماذج الوزارة العربية)، وبيظهر كاختيار لوحده في صفحة الامتحانات.
 */
export { EN_U1_6_FOCUSED };
const englishWithPractice: Subject = { ...english, lessons: [...english.lessons, ...EN_U1_6_FOCUSED] };

const ARABIC_GROUPS: [string, (id: string) => boolean][] = [
  ["📝 النصوص: نماذج الوزارة (استرشادي وسابق)", (id) => id.startsWith("ar-min-")],
  ["📖 قراءة عامة", (id) => id.startsWith("ar-gen-") || id === "ar-qiraa" || id === "ar-masrah" || id === "ar-kenisa" || id === "ar-ilm" || id === "ar-qiyam" || id === "qiraah-quds"],
  ["📚 قراءة أدبية", (id) => id.startsWith("ar-lit-")],
  ["🎼 النصوص المقررة", (id) => id === "ar-nosos" || id === "ahwaka-ya-watani" || id === "ar-naima" || id === "ar-nosour"],
  ["🎭 القصة: الأيام", (id) => id === "ar-qissa" || id === "ar-ayyam-1b" || id === "ar-ayyam-2a" || id === "ar-ayyam-2b" || id === "ar-ayyam-2c" || id === "ar-ayyam-2d" || id === "ar-ayyam-2e" || id === "ar-ayyam-2f" || id === "ar-ayyam-2g" || id === "alayam-part2"],
  ["✨ البلاغة", (id) => id === "ar-balagha" || id === "balagha-advanced"],
  ["📜 الأدب", (id) => id === "ar-adab" || id === "adab-diwan-apollo"],
  ["✏️ النحو", (id) => id.startsWith("nahw-") || id === "ar-nahw" || id === "nahw567" || id === "nahw-general"],
  ["🧪 قصائد تدريب من تأليفنا (مش من الوزارة)", (id) => id.startsWith("ar-nus-")],
];
function groupArabic(s: Subject): Subject {
  const order = (id: string) => { const i = ARABIC_GROUPS.findIndex(([, f]) => f(id)); return i < 0 ? 99 : i; };
  const lessons = s.lessons.map((l) => { const g = ARABIC_GROUPS.find(([, f]) => f(l.id)); return g ? { ...l, group: g[0] } : l; });
  return { ...s, lessons: lessons.map((l, i) => ({ l, i })).sort((a, b) => order(a.l.id) - order(b.l.id) || a.i - b.i).map((x) => x.l) };
}

const G_PHYS: Record<string, string> = {
  "ohm-resistance": "⚡ الباب الأول: الكهربية التيارية", "series-parallel": "⚡ الباب الأول: الكهربية التيارية", "emf-internal": "⚡ الباب الأول: الكهربية التيارية", "power-energy": "⚡ الباب الأول: الكهربية التيارية", "kirchhoff": "⚡ الباب الأول: الكهربية التيارية",
  "magnetic-effects": "🧲 الباب الثاني: التأثيرات المغناطيسية", "measuring-devices": "🧲 الباب الثاني: التأثيرات المغناطيسية",
  "induction-emf": "🔄 الباب الثالث: الحث الكهرومغناطيسي", "ac-circuits": "〰️ الباب الرابع: دوائر التيار المتردد",
  "modern-physics": "⚛️ الأبواب ٥ إلى ٨: الفيزياء الحديثة", "atomic-spectra-xray": "⚛️ الأبواب ٥ إلى ٨: الفيزياء الحديثة", "laser": "⚛️ الأبواب ٥ إلى ٨: الفيزياء الحديثة", "semiconductors": "⚛️ الأبواب ٥ إلى ٨: الفيزياء الحديثة",
};
const G_CHEM: Record<string, string> = {
  "transition-elements": "🧪 الباب الأول: العناصر الانتقالية", "chemical-analysis": "🔬 الباب الثاني: التحليل الكيميائي",
  "equilibrium-state": "⚖️ الباب الثالث: الاتزان وسرعة التفاعل", "le-chatelier": "⚖️ الباب الثالث: الاتزان وسرعة التفاعل", "kc-calculations": "⚖️ الباب الثالث: الاتزان وسرعة التفاعل", "reaction-rate": "⚖️ الباب الثالث: الاتزان وسرعة التفاعل",
  "electrochemistry": "🔋 الباب الرابع: الكيمياء الكهربية", "organic-chemistry": "🧬 الباب الخامس: الكيمياء العضوية", "organic-alkanes-alkenes": "🧬 الباب الخامس: الكيمياء العضوية", "organic-esters-life": "🧬 الباب الخامس: الكيمياء العضوية", "organic-poly-alkynes": "🧬 الباب الخامس: الكيمياء العضوية", "organic-carboxylic-acids": "🧬 الباب الخامس: الكيمياء العضوية", "organic-phenols": "🧬 الباب الخامس: الكيمياء العضوية", "organic-alcohols": "🧬 الباب الخامس: الكيمياء العضوية", "organic-cyclic-benzene": "🧬 الباب الخامس: الكيمياء العضوية",
};
function groupBy(s: Subject, f: (id: string) => string | undefined): Subject {
  return { ...s, lessons: s.lessons.map((l) => { const g = f(l.id); return g && !l.group ? { ...l, group: g } : l; }) };
}
const groupEnglish = (id: string) => id.startsWith("book-unit") ? "📘 وحدات الكتاب (Units 1-12)" : id.startsWith("model-exam") ? "📝 نماذج الوزارة الاسترشادية" : id.startsWith("eng-vocab") ? "🔤 المفردات" : id.startsWith("monte-cristo") ? "📖 القصة: Count of Monte Cristo" : undefined;
const groupItalian = (id: string) => (id.startsWith("italian-book") || id === "italian-lezione9") ? "📘 وحدات الكتاب (Unità)" : "🇮🇹 شرح الأساسيات (دروس سابقة)";

// أسئلة امتحانات الوزارة الحقيقية موزَّعة على أقسام الكتاب (مرحلة ٢)
const bankOf = (ids: string[]) => bankLessons.filter((l) => ids.includes(l.id));
const PHYS_BOOK: Subject["lessons"] = [
  physBookCh1, ...bankOf(["phys-ch1-s1", "phys-ch1-s2", "phys-ch1-s3", "phys-ch1-s4"]),
  physBookCh2, ...bankOf(["phys-ch2-s1", "phys-ch2-s2", "phys-ch2-s3", "phys-ch2-s4"]),
  physBookCh3, ...bankOf(["phys-ch3-s1", "phys-ch3-s2", "phys-ch3-s3", "phys-ch3-s4"]),
  ...bankOf(["phys-ch4-s1", "phys-ch4-s2", "phys-ch4-s3", "phys-ch4-s4", "phys-ch4-s5"]), physBookCh4,
  physBookCh5, physBookCh6, physBookCh7, physBookCh8, physBookReview,
];
// باب واحد لكل فصل: دروس الكتاب ودروس بنك أسئلة الوزارة كانوا في مجموعتين
// بعنوانين شبه بعض (واحد «الكهربية التيارية» والتاني «التيار الكهربي وقانون أوم»)،
// فالطالب كان شايف كل باب مقسوم مرتين. بقى لكل باب مجموعة واحدة بعدّاد واحد.
const PHYS_CHAPTER_GROUP: Record<string, string> = {
  ch1: "⚡ الباب الأول: التيار الكهربي وقانون أوم وقانونا كيرشوف",
  ch2: "🧲 الباب الثاني: التأثير المغناطيسي وأجهزة القياس",
  ch3: "🔄 الباب الثالث: الحث الكهرومغناطيسي",
  ch4: "〰️ الباب الرابع: دوائر التيار المتردد",
  ch5: "⚛️ الباب الخامس: ازدواجية الموجة والجسيم",
  ch6: "🌈 الباب السادس: الأطياف الذرية",
  ch7: "🔦 الباب السابع: الليزر",
  ch8: "💠 الباب الثامن: الإلكترونيات الحديثة",
};
const PHYS_REVIEW_GROUP = "📝 مراجعة عامة على الكتاب";
// ترتيب الدروس داخل كل باب بالترتيب الدراسي، والمراجعة العامة آخر الباب.
const PHYS_ORDER: string[] = [
  "phys-ch1-s1", "phys-ch1-s2", "phys-ch1-s3", "phys-ch1-s4", "lecture-3-rescue", "phys-book-ch1",
  "phys-ch2-s2", "phys-ch2-s4", "phys-ch2-s3", "phys-ch2-s1", "phys-book-ch2",
  "phys-ch3-s4", "phys-ch3-s1", "phys-ch3-s2", "phys-ch3-s3", "phys-book-ch3",
  "phys-ch4-s1", "phys-ch4-s2", "phys-ch4-s3", "phys-ch4-s4", "phys-ch4-s5", "phys-book-ch4",
  "phys-ch5-s1", "phys-ch5-s2", "phys-book-ch5",
  "phys-ch6-s1", "phys-book-ch6",
  "phys-ch7-s1", "phys-book-ch7",
  "phys-ch8-s1", "phys-ch8-s2", "phys-book-ch8",
  "phys-book-review",
];
// عناوين اتصلحت: «فانون فاراداي» غلطة مطبعية، و«ملاحظات مهمة» كان عنوان مش بيقول حاجة.
const PHYS_TITLE_FIX: Record<string, string> = {
  "phys-ch3-s4": "قانون فاراداي",
  "lecture-3-rescue": "ملاحظات مهمة: تأثير الريوستات والمفتاح على قراءة الأميتر وإضاءة المصباح",
};
const PHYS_OLD_EXPLAIN = new Set(["ohm-resistance", "series-parallel", "emf-internal", "power-energy", "kirchhoff", "magnetic-effects", "measuring-devices", "induction-emf", "ac-circuits", "modern-physics", "atomic-spectra-xray", "laser", "semiconductors"]);
const physChapterOf = (id: string): string => {
  if (id === "lecture-3-rescue") return "ch1";
  const m = /^phys-(?:book-)?ch(\d)/.exec(id);
  return m ? `ch${m[1]}` : "";
};
const physicsBook: Subject = (() => {
  const all = new Map<string, Lesson>();
  for (const l of [...PHYS_BOOK, ...physics.lessons.filter((l) => !PHYS_OLD_EXPLAIN.has(l.id))]) all.set(l.id, l);
  const ordered = [...PHYS_ORDER.filter((id) => all.has(id)), ...[...all.keys()].filter((id) => !PHYS_ORDER.includes(id))];
  const lessons = ordered.map((id) => {
    const l = all.get(id)!;
    const ch = physChapterOf(id);
    const group = id === "phys-book-review" ? PHYS_REVIEW_GROUP : ch ? (PHYS_CHAPTER_GROUP[ch] ?? l.group) : l.group;
    return { ...l, title: PHYS_TITLE_FIX[id] ?? l.title, group };
  });
  return { ...physics, lessons };
})();
const CHEM_BANK_AFTER: Record<string, string[]> = {
  "chemical-analysis": ["chem-ch2-s1", "chem-ch2-s2", "chem-ch2-s3"],
  electrochemistry: ["chem-ch4-s1", "chem-ch4-s2", "chem-ch4-s3", "chem-ch4-s4"],
};
const chemistry = {
  ...chemistryBase,
  lessons: chemistryBase.lessons.flatMap((l) => [
    ...(CHEM_BANK_AFTER[l.id] ? [l, ...bankOf(CHEM_BANK_AFTER[l.id])] : [l]),
    ...(l.id === "organic-alkanes-alkenes" ? [orgPolyAlkynes, orgCyclicBenzene, orgAlcohols, orgPhenols, orgAcids] : []),
  ]),
};
export const subjects: Subject[] = [math, groupBy(physicsBook, (id) => G_PHYS[id]), groupBy(chemistry, (id) => G_CHEM[id]), groupArabic({ ...arabic, lessons: [...arLessons.filter((l) => l.id !== "ar-m9"), ...AR_VERIFIED_PAPERS, ...AR_MODEL1_PAPERS, ...AR_MODEL2_PAPERS, ...arabic.lessons] }), groupBy(englishWithPractice, groupEnglish), groupBy(italian, groupItalian)];

export function getSubject(id: string) {
  return subjects.find((s) => s.id === id);
}

export function getLesson(subjectId: string, lessonId: string) {
  return getSubject(subjectId)?.lessons.find((l) => l.id === lessonId);
}

export function totalQuestions(s: Subject) {
  return s.lessons.reduce((n, l) => n + l.quiz.length, 0);
}
