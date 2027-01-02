import { bankLessons } from "./content/bank";
import { mathPure2025 } from "./content/math-2025";
import { MATH_VERIFIED_PAPERS } from "./content/math-verified-papers";
import { EN_VERIFIED_PAPERS } from "./content/en-verified-papers";
import { IT_VERIFIED_PAPERS } from "./content/it-verified-papers";
import { AR_VERIFIED_PAPERS } from "./content/ar-verified-papers";
import { AR_MODEL1_PAPERS } from "./content/ar-model1-verified-papers";
import { AR_MODEL2_PAPERS } from "./content/ar-model2-verified-papers";
import { getSubject, mathAppliedLessons, mathPureBookLessons, MATH_GROUPS } from "./content";
import { EN_UNIT_SKILL } from "./content/en-unit-skill-tags";
import type { Lesson, QuizQuestion } from "./content/types";

/**
 * مواصفات ورقة الامتحان الشامل لكل مادة.
 *
 * الأرقام (٤٦ سؤالًا: ٤٤ اختيار من متعدد + سؤالين مقالي، ٦٠ درجة، ٧٠٪ بسيط/متوسط و٣٠٪ أعلى)
 * مأخوذة من تغطية صحفية لمواصفات وزارة التربية والتعليم، لأن ملفات المواصفات على موقع الوزارة بترجع 403.
 * المقالي مش مبني لحد ما تتوفر أسئلة مقالية وتشتغل مراجعة الـ AI.
 */
export type ExamSubjectId = "chemistry" | "physics" | "arabic" | "english" | "mathpure" | "mathapplied" | "italian";

export type PaperSpec = {
  subjectId: ExamSubjectId;
  label: string;
  mcqCount: number;
  essayCount: number;
  totalMarks: number;
  difficulty: { simpleMedium: number; higher: number } | null;
  specNote: string;
  difficultyNote: string;
  /** درجة النجاح من المنشور الرسمي، لو معروفة */
  passMark?: number;
  /** درجة الاختيار من متعدد ودرجة المقالي، لو المنشور فصلهم */
  marksSplit?: { mcq: number; essay: number };
  specSource?: string;
  /**
   * ministry = الورقة ماشية على مواصفة الوزارة وبتعرض سطر المواصفة.
   * practice_mcq = ورقة تدريب اختيار من متعدد على المنصة، مش نسخة من ورقة الوزارة (الرياضيات).
   */
  paperKind?: "ministry" | "practice_mcq";
  /** النص اللي بيظهر مكان سطر المواصفة في أوراق التدريب */
  practiceNote?: string;
  /** إزاي نسمي السؤال في العدّ والملاحظات (افتراضي: سؤال وزارة) */
  questionLabel?: string;
  /** أقسام الورقة بالترتيب الرسمي، بدرجة كل سؤال وعدد أسئلته */
  sections?: PaperSectionSpec[];
  /** الوقت المسموح، بالنص اللي بيتطبع على الورقة */
  timeAllowed?: string;
  /** ملاحظة على تقسيمة الدرجات جوه الأقسام، لو مش مطبوع في مصدر رسمي */
  sectionsNote?: string;
  /**
   * المادة متسجلة في محرّك الشامل بس ورقتها لسه ما وصلتش. الصفحة بتقول
   * «لسه بتتجهز» بدل ما تعرض اختيار فصول فاضي أو ترجع ٤٠٤. أول ما الورقة
   * توصل: بتتشال الفلاج دي وبتتضاف أرقام المواصفة الحقيقية — من غير أي
   * تغيير في شكل الصفحة.
   */
  pending?: boolean;
};

export type PaperSectionSpec = {
  key: string;
  label: string;
  count: number;
  marksPerQuestion: number;
  kind: "objective" | "essay";
  /**
   * وسم المهارة اللي القسم ده بيتسحب منها (bookHeading في أسئلة الإنجليزي).
   * لما الأقسام تكون موسومة، السحب بيبقى قسم بقسم: كل قسم بياخد نصيبه من
   * بنك المهارة بتاعته بدل ما الورقة تتوزع بالنسب على الكل.
   */
  tag?: string;
};

/**
 * درجات الأسئلة المقالية مش محسوبة في مجموع أي ورقة لحد ما تصحيحها وحلولها تبقى جوه المنصة.
 * عشان ترجّع كل المجاميع زي مواصفة الوزارة: خلّي القيمة true — مفيش أي مكان تاني محتاج تعديل.
 */
export const ESSAY_MARKS_COUNTED = true;

/** مجموع درجات أقسام المقالي في المواصفة (ولو المواصفة فصلت الدرجات بدون أقسام، بناخدها من marksSplit) */
export function essayMarksOf(spec: PaperSpec): number {
  const fromSections = (spec.sections ?? [])
    .filter((sec) => sec.kind === "essay")
    .reduce((n, sec) => n + sec.count * sec.marksPerQuestion, 0);
  if (fromSections) return fromSections;
  return spec.marksSplit?.essay ?? 0;
}

/** هل درجات المقالي محسوبة في المجموع المعروض؟ */
export function essayMarksCounted(_spec: PaperSpec): boolean {
  return ESSAY_MARKS_COUNTED;
}

/** المجموع المعروض للطالب: مجموع المواصفة، ناقص المقالي طول ما التصحيح مش شغال */
export function displayTotalMarks(spec: PaperSpec): number {
  return ESSAY_MARKS_COUNTED ? spec.totalMarks : spec.totalMarks - essayMarksOf(spec);
}

export const PAPER_SPECS: Record<ExamSubjectId, PaperSpec> = {
  chemistry: {
    subjectId: "chemistry",
    label: "الكيمياء",
    mcqCount: 44,
    essayCount: 2,
    totalMarks: 60,
    difficulty: { simpleMedium: 70, higher: 30 },
    specNote:
      "المواصفة: ٤٦ سؤالًا (٤٤ اختيار من متعدد + سؤالان مقالي)، ٦٠ درجة، ٧٠٪ بسيط ومتوسط و٣٠٪ أعلى. المصدر تغطية صحفية لمواصفات الوزارة لأن ملفات المواصفات على moe.gov.eg بترجع 403، فهي أفضل المتاح مش نص رسمي. الورقة بتتعرض بأقسامها بالترتيب: ٣٢ سؤالًا بدرجة + ١٢ سؤالًا بدرجتين + سؤالان مقاليان، والقسم المقالي معروض بأسئلته، ودرجاته مش محسوبة في مجموع الورقة لحد ما التصحيح الذكي يشتغل.",
    difficultyNote: "التصنيف (سهل/متوسط/صعب) بقواعد آلية على نص السؤال، مش مراجَع من مدرس.",
    sections: [
      { key: "s1", label: "أولًا: أسئلة موضوعية (اختيار من متعدد)", count: 32, marksPerQuestion: 1, kind: "objective" },
      { key: "s2", label: "ثانيًا: أسئلة موضوعية (اختيار من متعدد)", count: 12, marksPerQuestion: 2, kind: "objective" },
      { key: "s3", label: "ثالثًا: أسئلة مقالية", count: 2, marksPerQuestion: 2, kind: "essay" },
    ],
    timeAllowed: "لم يُطبع على نموذج الوزارة",
    sectionsNote: "تقسيمة الدرجات جوه الاختيار من متعدد (٣٢ سؤال بدرجة و١٢ بدرجتين) مش مطبوعة في نموذج الوزارة؛ معمولة على قياس الفيزياء لحد ما الوزارة تنشر رقمها.",

  },
  physics: {
    subjectId: "physics",
    label: "الفيزياء",
    mcqCount: 44,
    essayCount: 2,
    totalMarks: 60,
    difficulty: { simpleMedium: 70, higher: 30 },
    specNote:
      "المواصفة: ٤٦ سؤالًا (٤٤ اختيار من متعدد + سؤالان مقالي)، ٦٠ درجة، ٧٠٪ بسيط ومتوسط و٣٠٪ أعلى. المصدر تغطية صحفية لمواصفات الوزارة لأن ملفات المواصفات على moe.gov.eg بترجع 403، فهي أفضل المتاح مش نص رسمي. الورقة بتتعرض بأقسامها بالترتيب: ٣٢ سؤالًا بدرجة + ١٢ سؤالًا بدرجتين + سؤالان مقاليان، والقسم المقالي معروض بأسئلته، ودرجاته مش محسوبة في مجموع الورقة لحد ما التصحيح الذكي يشتغل.",
    difficultyNote: "التصنيف (سهل/متوسط/صعب) بقواعد آلية على نص السؤال، مش مراجَع من مدرس.",
    sections: [
      { key: "s1", label: "أولًا: أسئلة موضوعية (اختيار من متعدد)", count: 32, marksPerQuestion: 1, kind: "objective" },
      { key: "s2", label: "ثانيًا: أسئلة موضوعية (اختيار من متعدد)", count: 12, marksPerQuestion: 2, kind: "objective" },
      { key: "s3", label: "ثالثًا: أسئلة مقالية", count: 2, marksPerQuestion: 2, kind: "essay" },
    ],
    timeAllowed: "لم يُطبع على نموذج الوزارة",

  },
  arabic: {
    subjectId: "arabic",
    label: "اللغة العربية",
    mcqCount: 51,
    essayCount: 4,
    totalMarks: 80,
    passMark: 40,
    marksSplit: { mcq: 70, essay: 10 },
    difficulty: { simpleMedium: 70, higher: 30 },
    specNote:
      "المواصفة: ٥٥ سؤالًا (٥١ اختيار من متعدد + ٤ أسئلة مقالية)، ٨٠ درجة (٧٠ للاختيار و١٠ للمقالي)، ودرجة النجاح ٤٠، و٧٠٪ بسيط ومتوسط و٣٠٪ أعلى. المصدر: تغطية صحفية لمواصفات الوزارة بتاريخ ٢٧ يونيو ٢٠٢٦ (مصرواي، اليوم السابع، المصري اليوم). الورقة دلوقتي على الـ٥١ اختيار فقط؛ المقالي بيتضاف لما تتوفر أسئلته.",
    difficultyNote: "التصنيف (سهل/متوسط/صعب) بقواعد آلية على نص السؤال، مش مراجَع من مدرس.",
    specSource: "https://www.youm7.com/story/2026/6/27/عدد-الأسئلة-وتوزيع-درجات-مواد-المجموع-بالثانوية-العامة-استعدادا-لأمتحان/7462563",
  },
  italian: {
    subjectId: "italian",
    label: "اللغة الإيطالية (لغة ثانية)",
    mcqCount: 28,
    essayCount: 0,
    totalMarks: 28,
    difficulty: null,
    // ورقة تدريب على المنصة، مش نسخة من ورقة الوزارة — ومكتوب كده على الورقة نفسها.
    paperKind: "practice_mcq",
    questionLabel: "سؤال تدريب",
    practiceNote:
      "ورقة تدريب مش نسخة من ورقة الوزارة — مواصفة الوزارة للإيطالي مش منشورة في مصدر متاح، والدرجة درجة لكل سؤال. ٧ أسئلة من امتحان ٢٠٢٦ بمفتاح منشور، و٢١ من كراسة منشورة راجعناها سؤالًا سؤالًا.",
    specNote:
      "الورقة دي تدريب، مش امتحان وزارة: مفيش مواصفة إيطالي منشورة في مصدر متاح، والدرجة درجة لكل سؤال. الأسئلة اللي محتاجة قطعة قراءة اتستبعدت لأن نصها مش متوفر.",
    difficultyNote: "توزيع الصعوبة للإيطالي مش منشور في المصدر المتاح، فمفيش نسبة مستهدفة هنا.",
    sections: [
      { key: "s1", label: "أولًا: المواقف اليومية", count: 13, marksPerQuestion: 1, kind: "objective" },
      { key: "s2", label: "ثانيًا: القواعد", count: 15, marksPerQuestion: 1, kind: "objective" },
    ],
  },
  english: {
    subjectId: "english",
    label: "اللغة الإنجليزية (اللغة الأولى)",
    mcqCount: 39,
    essayCount: 3,
    totalMarks: 60,
    marksSplit: { mcq: 51, essay: 9 },
    difficulty: null,
    specNote:
      "المواصفة: ٤٢ سؤالًا (٣٩ اختيار من متعدد + ٣ أسئلة مقالية)، ٦٠ درجة (٥١ للاختيار و٩ للمقالي). المصدر: نفس تغطية مواصفات الوزارة بتاريخ ٢٧ يونيو ٢٠٢٦. الورقة بتتعرض بأقسامها بالترتيب الرسمي، والأقسام المقالية مكتوبة على الورقة إنها مش متاحة لحد ما أسئلتها توصل. فصول الوحدات أسئلتها من كتاب الوزارة (تدريب على الوحدة)، وفصول النماذج أسئلة وزارة حقيقية.",
    difficultyNote: "توزيع الصعوبة للغة الإنجليزية مش منشور في المصدر المتاح، فمفيش نسبة مستهدفة هنا.",
    // فصول الإنجليزي بقت وحدات الكتاب + القصة + النموذجين الوزاريين، فسؤال الوحدة
    // مش «سؤال وزارة» — النص اللي بيتعرض في اختيار الفصول بيتغير معاه.
    questionLabel: "سؤال",
    specSource: "https://www.youm7.com/story/2026/6/27/عدد-الأسئلة-وتوزيع-درجات-مواد-المجموع-بالثانوية-العامة-استعدادا-لأمتحان/7462563",
    // الورقة بتتبني قسم بقسم على شكل ورقة الوزارة: ٩ مفردات + ٢ قواعد + ١٦ قراءة
    // (بدرجة لكل سؤال = ٢٧)، ثم ٨ تركيب + ٤ ترجمة (بدرجتين = ١٢) ⇒ ٣٩ سؤالًا و٥١ درجة،
    // وبعدهم مقالي القصة (٢×٢) والتعبير (١×٥) = ٩ درجات.
    sections: [
      { key: "vocab", label: "Vocabulary — المفردات (درجة لكل سؤال)", count: 9, marksPerQuestion: 1, kind: "objective", tag: "vocabulary" },
      { key: "grammar", label: "Grammar — القواعد (درجة لكل سؤال)", count: 2, marksPerQuestion: 1, kind: "objective", tag: "grammar" },
      { key: "reading", label: "Reading — القطع والقراءة (درجة لكل سؤال)", count: 16, marksPerQuestion: 1, kind: "objective", tag: "reading" },
      { key: "rewriting", label: "Rewriting — التركيب اللغوي (درجتان لكل سؤال)", count: 8, marksPerQuestion: 2, kind: "objective", tag: "rewriting" },
      { key: "translation", label: "Translation — الترجمة (درجتان لكل سؤال)", count: 4, marksPerQuestion: 2, kind: "objective", tag: "translation" },
      { key: "s3", label: "Section 3 — essay (2 marks)", count: 2, marksPerQuestion: 2, kind: "essay" },
      { key: "s4", label: "Section 4 — essay (5 marks)", count: 1, marksPerQuestion: 5, kind: "essay" },
    ],
    timeAllowed: "لم يُطبع على نموذج الوزارة",

  },
  mathpure: {
    subjectId: "mathpure",
    label: "الرياضيات البحتة",
    mcqCount: 18,
    essayCount: 0,
    totalMarks: 30,
    marksSplit: { mcq: 26, essay: 4 },
    difficulty: null,
    paperKind: "practice_mcq",
    questionLabel: "سؤال موثق",
    specNote: "",
    difficultyNote: "التصنيف (سهل/متوسط/صعب) في ورقة ٢٠٢٥ جاي من قراءة السؤال نفسه، مش مراجَع من مدرس.",
    practiceNote:
      "دي ورقة بتتسحب على المنصة من أسئلة امتحانات الوزارة، مش نسخة مطابقة لورقة الوزارة. أسئلة الرياضيات المقالية بتتحل بالرسم، ومربع الكتابة على الموبايل مش بياخد رسم، فالقسم المقالي بيتعرض للتدريب بس، وبيتصحح يدويًا عند المدرس، ومش داخل في الدرجة الآلية. الورقة بتتسحب من أسئلة امتحانات الوزارة اللي إجاباتها مؤكدة بس، وعددها بيتكتب فوق كل ورقة.",
    sections: [
      { key: "s1", label: "أولًا: أسئلة موضوعية (درجة لكل سؤال)", count: 10, marksPerQuestion: 1, kind: "objective" },
      { key: "s2", label: "ثانيًا: أسئلة موضوعية (درجتان لكل سؤال)", count: 8, marksPerQuestion: 2, kind: "objective" },
      { key: "s3", label: "ثالثًا: أسئلة مقالية (درجتان لكل سؤال)", count: 2, marksPerQuestion: 2, kind: "essay" },
    ],
    timeAllowed: "ساعتان",

  },
  mathapplied: {
    subjectId: "mathapplied",
    label: "الرياضيات التطبيقية",
    mcqCount: 18,
    essayCount: 2,
    totalMarks: 30,
    marksSplit: { mcq: 26, essay: 4 },
    difficulty: null,
    paperKind: "practice_mcq",
    // توزيع الدرجات ده مطبوع في النموذج الوزاري نفسه (Applid_Math_AR_3Secondary_1.pdf و_2.pdf):
    // القسم الأول س١–١٠ بدرجة لكل سؤال، والقسم التاني س١١–١٨ بدرجتين، والمقالي س١٩–٢٠ بدرجتين.
    sections: [
      { key: "s1", label: "أولًا: س١–١٠ (درجة لكل سؤال)", count: 10, marksPerQuestion: 1, kind: "objective" },
      { key: "s2", label: "ثانيًا: س١١–١٨ (درجتان لكل سؤال)", count: 8, marksPerQuestion: 2, kind: "objective" },
      { key: "s3", label: "ثالثًا: س١٩–٢٠ مقالي (درجتان لكل سؤال)", count: 2, marksPerQuestion: 2, kind: "essay" },
    ],
    timeAllowed: "ساعتان",
    specNote:
      "توزيع الدرجات مأخوذ من النموذج الوزاري نفسه (Applid_Math_AR_3Secondary_1.pdf و Applid_Math_AR_3Secondary_2.pdf): س١–١٠ بدرجة (١٠)، س١١–١٨ بدرجتين (١٦)، والمقالي س١٩–٢٠ بدرجتين (٤) — ٢٠ سؤالًا و٣٠ درجة وساعتان. أسئلة الورقة من نماذج الوزارة والامتحانات السابقة الموثقة.",
    difficultyNote: "التصنيف (سهل/متوسط/صعب) بقواعد آلية على نص السؤال، مش مراجَع من مدرس.",
    practiceNote:
      "دي ورقة بتتسحب على المنصة من أسئلة امتحانات الوزارة، مش نسخة مطابقة لورقة الوزارة. أسئلة الرياضيات المقالية بتتحل بالرسم، ومربع الكتابة على الموبايل مش بياخد رسم، فالقسم المقالي في الورقة ظاهر إنه فاضي ومش متاح، ومش داخل في الدرجة. الأسئلة من نماذج الوزارة الاسترشادية والامتحانات السابقة للرياضيات التطبيقية، وكل ورقة مكتوب مصدرها على السؤال.",
    questionLabel: "سؤال موثق",
    specSource: "https://www.youm7.com/story/2026/4/6/مواصفة-امتحان-مادة-الرياضيات-التطبيقية-20-سؤالا-منها-2-مقالى/7349931",
  },
};

export type Chapter = {
  id: string;
  title: string;
  group: string;
  sections: { id: string; title: string; page: string; pool: QuizQuestion[] }[];
  total: number;
  /** عدد الأسئلة اللي ينفع تتحسب في ورقة (بعد استبعاد اللي مفتاحها مش مؤكد) */
  eligible: number;
  /** سطر صغير تحت عنوان الورقة (مصدر النسخة/حالة المفتاح) */
  sourceNote?: string;
};

function chapterOf(l: Lesson): { id: string; title: string; group?: string } {
  // معرّفات البنك على شكل chem-ch2-s1 / phys-ch4-s5
  const m = l.id.match(/^(chem|phys)-(ch\d+)-/);
  const raw = (l.group ?? "").replace(/^[^\u0600-\u06FF]+/, "").trim();
  // دروس الرياضيات: كل درس بيتعرض في الاختيار باسمه، ومسبوق بالوحدة بتاعته
  // (الجبر/الهندسة/التفاضل للبحتة، والميكانيكا/الديناميكا/الشغل والطاقة للتطبيقية)
  // عشان الطالب يقدر يختار الدروس اللي عايز يتمتحن فيها بنفسه.
  if (/^(app|math)-book-/.test(l.id)) {
    const unit = (raw || MATH_GROUPS[l.id] || "").replace(/^[^\u0600-\u06FF]+/, "").trim();
    const clean = l.title
      .replace(/^الكتاب\s*\([^)]*\)\s*:\s*/, "")
      .replace(/\s*\(ص[^)]+\)\s*$/, "")
      .trim();
    const title = unit && unit !== clean ? `${unit} — ${clean}` : clean || l.title;
    return { id: l.id, title, group: unit };
  }
  // ورقة الإيطالي: اسمها هو اللي بيتعرض، والمجموعة بتفضل للمعلومة
  if (/^it-/.test(l.id)) {
    const clean = l.title.replace(/\s*\(\d+\s*سؤالًا\)\s*/, " ").replace(/\s{2,}/g, " ").trim();
    return { id: l.id, title: clean || l.title, group: raw };
  }
  // أوراق الإنجليزي الموثقة (نموذجَي الوزارة): كل ورقة تبقى فصل لوحدها باسمها
  if (/^eng-model-/.test(l.id)) {
    const clean = l.title.replace(/\s*—\s*\d+\s*سؤالًا موثقًا\s*$/, "").trim();
    return { id: l.id, title: clean || l.title, group: raw };
  }
  // أوراق الرياضة الموثقة: اسم الورقة هو العنوان، والمجموعة بتفضل للمعلومة
  if (/^math(pure|applied)-/.test(l.id)) {
    const clean = l.title.replace(/\s*\(\d+\s*سؤالًا موثقًا\)\s*$/, "").trim();
    return { id: l.id, title: clean || l.title, group: raw };
  }
  const id = m ? `${m[1]}-${m[2]}` : l.id;
  return { id, title: raw || l.title };
}

/**
 * الورقة وزارة ولا ورقة تدريب؟ الحكم من مصدر الأسئلة نفسها: أي سؤال عليه
 * ministry: false معناها ورقة تدريب (زي الإيطالي). كل الأوراق التانية أسئلتها
 * ministry: true، فبترجع «امتحان شامل» من غير أي حالة خاصة لمادة.
 */
export function isTrainingPaper(subjectId: ExamSubjectId): boolean {
  return chaptersFor(subjectId).some((c) => c.sections.some((s) => s.pool.some((q) => q.ministry === false)));
}

/** اسم الورقة في اختيار الفصول: الجزء الأول من عنوان الدرس قبل «— لغة عربية». */
function arabicPaperTitle(l: Lesson): string {
  return l.title.split("—")[0].trim() || l.title;
}

/** فصول الكتاب اللي عندها أسئلة وزارة حقيقية في البنك، مقسّمة على أقسام الكتاب. */
export function chaptersFor(subjectId: ExamSubjectId): Chapter[] {
  // العربي: كل ورقة وزارة استرشادية فصل لوحده، وجواه أقسام الورقة نفسها من
  // bookHeading (قراءة/نصوص/أدب/بلاغة/نحو/تعبير). كده الطالب يختار ورقة كاملة
  // بـ٤٥ سؤالها، أو يختار أكتر من ورقة فتتسحب الورقة من التلاتة مع بعض.
  if (subjectId === "arabic") {
    const order = ["قراءة", "نصوص", "أدب", "بلاغة", "نحو", "تعبير"];
    const out: Chapter[] = [];
    for (const lesson of [...AR_VERIFIED_PAPERS, ...AR_MODEL1_PAPERS, ...AR_MODEL2_PAPERS]) {
      const sections: Chapter["sections"] = [];
      for (const heading of order) {
        const pool = lesson.quiz.filter((q) => (q.bookHeading ?? "") === heading && q.paperEligible !== false);
        if (!pool.length) continue;
        sections.push({ id: `${lesson.id}-${heading}`, title: heading, page: "", pool });
      }
      if (!sections.length) continue;
      out.push({
        id: lesson.id,
        title: arabicPaperTitle(lesson),
        group: lesson.group ?? "",
        sections,
        total: sections.reduce((n, s) => n + s.pool.length, 0),
        eligible: sections.reduce((n, s) => n + s.pool.filter((q) => q.paperEligible !== false).length, 0),
        sourceNote: lesson.sourceNote,
      });
    }
    return out;
  }
  // الإنجليزي: فصول الورقة = وحدات الكتاب (١–١٢) + القصة + النموذجين الوزاريين.
  // قبل كده كان المتاح ورقتين الوزارة بس، فمكانش ينفع الطالب يختار «الوحدات ١–٦»
  // ولا أي وحدة بعينها زي باقي المواد (طلب محمد، ١ يناير ٢٠٢٧).
  if (subjectId === "english") {
    const out: Chapter[] = [];
    // وسم القسم اللي جاي مع بنك الأوراق (bookHeading): كل مهارة تبقى قسم لوحدها
    // في اختيار الفصول، والسحب بيتوزع عليها — دي أرضية السحب قسم بقسم.
    const TAG_LABEL: Record<string, string> = {
      vocabulary: "المفردات (Vocabulary)",
      grammar: "القواعد (Grammar)",
      reading: "القطع والقراءة (Reading)",
      rewriting: "التركيب اللغوي (Rewriting)",
      translation: "الترجمة (Translation)",
      novel: "القصة (Novel)",
      writing: "التعبير (Writing)",
    };
    const TAG_ORDER = ["vocabulary", "grammar", "reading", "rewriting", "translation", "novel", "writing"];
    // أسئلة وحدات الكتاب مش موسومة جوه البنك، والوسم جاي في خريطة منفصلة بالـid.
    // بنضيف الوسم وقت بناء الفصول (نسخة جديدة من السؤال، مش تعديل للبنك).
    const withSkill = (q: QuizQuestion): QuizQuestion => {
      if ((q.bookHeading ?? "").trim()) return q;
      const skill = EN_UNIT_SKILL[q.id];
      return skill ? { ...q, bookHeading: skill } : q;
    };
    // سؤال القراءة من غير نص مينفعش يدخل ورقة امتحان: الطالب مش هيبقى قدامه حاجة يقراها.
    // الأسئلة دي بتفضل في كويز الدرس، وبتتشال من أي سحب في الشامل لحد ما يتوصل نصها.
    const answerableInPaper = (q: QuizQuestion) => {
      if (q.paperEligible === false) return false;
      const tag = (q.bookHeading ?? "").trim();
      return tag !== "reading" || !!q.passage;
    };
    const add = (l: Lesson, group: string, title?: string) => {
      const pool = l.quiz.map(withSkill).filter(answerableInPaper);
      if (!pool.length) return;
      const clean = (title ?? l.title).trim();
      const tags = [...new Set(pool.map((q) => (q.bookHeading ?? "").trim()).filter(Boolean))];
      const sections: Chapter["sections"] =
        tags.length > 1
          ? TAG_ORDER.filter((t) => tags.includes(t)).map((t) => ({
              id: `${l.id}-${t}`,
              title: TAG_LABEL[t] ?? t,
              page: "",
              pool: pool.filter((q) => (q.bookHeading ?? "").trim() === t),
            }))
          : [{ id: l.id, title: clean.replace(/^Unit \d+:\s*/, ""), page: "", pool }];
      // أي سؤال بوسم مش في القائمة المعروفة يفضل داخل الورقة في قسم «أسئلة تانية»
      const covered = new Set(sections.flatMap((s) => s.pool));
      const rest = pool.filter((q) => !covered.has(q));
      if (rest.length) sections.push({ id: `${l.id}-other`, title: "أسئلة تانية", page: "", pool: rest });
      out.push({
        id: l.id,
        title: clean,
        group,
        sections,
        total: l.quiz.length,
        eligible: pool.length,
        sourceNote: l.sourceNote,
      });
    };
    const lessons = getSubject("english")?.lessons ?? [];
    for (const l of lessons) if (/^book-unit\d+$/.test(l.id)) add(l, "📘 وحدات الكتاب (Units 1-12)");
    for (const l of lessons) if (/^monte-cristo-/.test(l.id)) add(l, "📖 القصة: Count of Monte Cristo");
    for (const l of EN_VERIFIED_PAPERS) {
      // ورقة وزارة فيها أسئلة قراءة من غير قطعها = ورقة ناقصة. مش بنعرضها في الاختيار
      // لحد ما نصوص قطعها تتوصل، بدل ما الطالب يفتح ورقة ناقصة ويحسبها ٣٩.
      // (الدور الأول ٢٠٢٦ كان كده، وقطعته اتوصلت من ورقة الامتحان في ٢ يناير.)
      const readingQs = l.quiz.filter((q) => (q.bookHeading ?? "").trim() === "reading");
      const servableReading = readingQs.filter((q) => !!q.passage);
      if (readingQs.length && !servableReading.length) continue;
      add(l, "🧪 نماذج الوزارة الاسترشادية ٢٠٢٦");
    }
    return out;
  }
  const prefix =
    subjectId === "chemistry" ? "chem-"
    : subjectId === "physics" ? "phys-"
    : subjectId === "mathpure" ? "mathpure-"
    : subjectId === "mathapplied" ? "app-book-"
    : "it-";
  // البحتة: الورقة الموثقة الوحيدة لحد الآن هي ورقة ٢٠٢٥ الدور الأول (٢٥ سؤالًا).
  // أسئلة كتاب المدرسة اتشالت من الشامل لحد ما تبقى موثقة بمصدر ورقة.
  const source =
    subjectId === "mathpure" ? [mathPure2025, ...MATH_VERIFIED_PAPERS.filter((p) => p.id.startsWith("mathpure-"))]
    : subjectId === "mathapplied" ? MATH_VERIFIED_PAPERS.filter((p) => p.id.startsWith("mathapplied-"))
    : subjectId === "italian" ? IT_VERIFIED_PAPERS
    : bankLessons;
  const out: Chapter[] = [];
  // التطبيقية بقت أوراقها الموثقة بادئتها mathapplied- (نماذج الوزارة والامتحانات السابقة)
  const matchPrefix = (id: string) =>
    subjectId === "mathapplied" ? id.startsWith(prefix) || id.startsWith("mathapplied-") : id.startsWith(prefix);
  for (const l of source) {
    if (!matchPrefix(l.id)) continue;
    const { id, title } = chapterOf(l);
    const page = (l.title.match(/\((ص[^)]+)\)/) ?? [])[1] ?? "";
    let ch = out.find((c) => c.id === id);
    if (!ch) {
      ch = { id, title, group: l.group ?? "", sections: [], total: 0, eligible: 0, sourceNote: l.sourceNote };
      out.push(ch);
    } else if (!ch.sourceNote && l.sourceNote) {
      ch.sourceNote = l.sourceNote;
    }
    ch.sections.push({ id: l.id, title: l.title.replace(/\s*\(ص[^)]+\)\s*$/, ""), page, pool: l.quiz });
    ch.total += l.quiz.length;
    ch.eligible += l.quiz.filter((q) => q.paperEligible !== false).length;
  }
  return out;
}
