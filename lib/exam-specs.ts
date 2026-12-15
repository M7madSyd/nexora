import { bankLessons } from "./content/bank";
import { arLessons } from "./content/ar-bank";
import { mathPure2025 } from "./content/math-2025";
import { mathPure2026First } from "./content/math-2026-first";
import { mathPure2026Model1 } from "./content/math-2026-model1";
import { mathPure2026Model2 } from "./content/math-2026-model2";
import { mathPure2026Model3 } from "./content/math-2026-model3";
import { mathPure2026Model4 } from "./content/math-2026-model4";
import { mathPure2026Model5 } from "./content/math-2026-model5";
import { mathPure2026Model6 } from "./content/math-2026-model6";
import { mathPure2026Model7 } from "./content/math-2026-model7";
import { mathApplied2026Model3 } from "./content/applied-2026-model3";
import { mathApplied2026Model4 } from "./content/applied-2026-model4";
import { mathApplied2026Model5 } from "./content/applied-2026-model5";
import { mathApplied2026Model6 } from "./content/applied-2026-model6";
import { mathApplied2026Model7 } from "./content/applied-2026-model7";
import { mathApplied2026Model8 } from "./content/applied-2026-model8";
import { mathApplied2026Model9 } from "./content/applied-2026-model9";
import { mathApplied2026Model1 } from "./content/applied-2026-model1";
import { mathApplied2026Model2 } from "./content/applied-2026-model2";
import { mathAppliedLessons, mathPureBookLessons, MATH_GROUPS } from "./content";
import type { Lesson, QuizQuestion } from "./content/types";

/**
 * مواصفات ورقة الامتحان الشامل لكل مادة.
 *
 * الأرقام (٤٦ سؤالًا: ٤٤ اختيار من متعدد + سؤالين مقالي، ٦٠ درجة، ٧٠٪ بسيط/متوسط و٣٠٪ أعلى)
 * مأخوذة من تغطية صحفية لمواصفات وزارة التربية والتعليم، لأن ملفات المواصفات على موقع الوزارة بترجع 403.
 * المقالي مش مبني لحد ما تتوفر أسئلة مقالية وتشتغل مراجعة الـ AI.
 */
export type ExamSubjectId = "chemistry" | "physics" | "arabic" | "english" | "mathpure" | "mathapplied";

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
  /** ملاحظة على تقسيمة الدرجات جوه الأقسام، لو مش مطبوعة في مصدر رسمي */
  sectionsNote?: string;
};

export type PaperSectionSpec = {
  key: string;
  label: string;
  count: number;
  marksPerQuestion: number;
  kind: "objective" | "essay";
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
  english: {
    subjectId: "english",
    label: "اللغة الإنجليزية (اللغة الأولى)",
    mcqCount: 39,
    essayCount: 3,
    totalMarks: 60,
    marksSplit: { mcq: 51, essay: 9 },
    difficulty: null,
    specNote:
      "المواصفة: ٤٢ سؤالًا (٣٩ اختيار من متعدد + ٣ أسئلة مقالية)، ٦٠ درجة (٥١ للاختيار و٩ للمقالي). المصدر: نفس تغطية مواصفات الوزارة بتاريخ ٢٧ يونيو ٢٠٢٦. الورقة بتتعرض بأقسامها بالترتيب الرسمي، والأقسام المقالية مكتوبة على الورقة إنها مش متاحة لحد ما أسئلتها توصل.",
    difficultyNote: "توزيع الصعوبة للغة الإنجليزية مش منشور في المصدر المتاح، فمفيش نسبة مستهدفة هنا.",
    specSource: "https://www.youm7.com/story/2026/6/27/عدد-الأسئلة-وتوزيع-درجات-مواد-المجموع-بالثانوية-العامة-استعدادا-لأمتحان/7462563",
    sections: [
      { key: "s1", label: "Section 1 — objective (1 mark)", count: 27, marksPerQuestion: 1, kind: "objective" },
      { key: "s2", label: "Section 2 — objective (2 marks)", count: 12, marksPerQuestion: 2, kind: "objective" },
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
    questionLabel: "سؤال من ورقة ٢٠٢٥ (الدور الأول)",
    specNote: "",
    difficultyNote: "التصنيف (سهل/متوسط/صعب) في ورقة ٢٠٢٥ جاي من قراءة السؤال نفسه، مش مراجَع من مدرس.",
    practiceNote:
      "دي ورقة تدريب على المنصة، مش نسخة مطابقة لورقة الوزارة. أسئلة الرياضيات المقالية بتتحل بالرسم، ومربع الكتابة على الموبايل مش بياخد رسم، فالقسم المقالي بيتعرض للتدريب بس، وبيتصحح يدويًا عند المدرس، ومش داخل في الدرجة الآلية. الورقة بتتسحب من أسئلة امتحانات الوزارة اللي إجاباتها مؤكدة بس، وعددها بيتكتب فوق كل ورقة.",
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
      "توزيع الدرجات مأخوذ من النموذج الوزاري نفسه (Applid_Math_AR_3Secondary_1.pdf و Applid_Math_AR_3Secondary_2.pdf): س١–١٠ بدرجة (١٠)، س١١–١٨ بدرجتين (١٦)، والمقالي س١٩–٢٠ بدرجتين (٤) — ٢٠ سؤالًا و٣٠ درجة وساعتان. أسئلة الورقة على المنصة من كتاب الرياضيات التطبيقية، فالأرقام دي هي الشكل الرسمي للورقة مش مصدر الأسئلة.",
    difficultyNote: "التصنيف (سهل/متوسط/صعب) بقواعد آلية على نص السؤال، مش مراجَع من مدرس.",
    practiceNote:
      "دي ورقة تدريب اختيار من متعدد على المنصة، مش نسخة مطابقة لورقة الوزارة. أسئلة الرياضيات المقالية بتتحل بالرسم، ومربع الكتابة على الموبايل مش بياخد رسم، فالقسم المقالي في الورقة ظاهر إنه فاضي ومش متاح، ومش داخل في الدرجة. الأسئلة دلوقتي من أقسام كتاب الرياضيات التطبيقية (الاستاتيكا والديناميكا) اللي على المنصة؛ ولما توصل ورقة وزارة بمفتاح إجاباتها، هي اللي تبقى ورقة التطبيقية الأساسية.",
    questionLabel: "سؤال من كتاب الرياضيات التطبيقية",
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
  const id = m ? `${m[1]}-${m[2]}` : l.id;
  return { id, title: raw || l.title };
}

/** فصول الكتاب اللي عندها أسئلة وزارة حقيقية في البنك، مقسّمة على أقسام الكتاب. */
export function chaptersFor(subjectId: ExamSubjectId): Chapter[] {
  const prefix =
    subjectId === "chemistry" ? "chem-"
    : subjectId === "physics" ? "phys-"
    : subjectId === "arabic" ? "ar-"
    : subjectId === "mathpure" ? "mathpure-"
    : subjectId === "mathapplied" ? "app-book-"
    : "eng-";
  // البحتة: الورقة الموثقة الوحيدة لحد الآن هي ورقة ٢٠٢٥ الدور الأول (٢٥ سؤالًا).
  // أسئلة كتاب المدرسة اتشالت من الشامل لحد ما تبقى موثقة بمصدر ورقة.
  const source =
    subjectId === "arabic" ? arLessons
    : subjectId === "mathpure" ? [mathPure2025, mathPure2026First, mathPure2026Model1, mathPure2026Model2, mathPure2026Model3, mathPure2026Model4, mathPure2026Model5, mathPure2026Model6, mathPure2026Model7]
    : subjectId === "mathapplied" ? [mathApplied2026Model1, mathApplied2026Model2, mathApplied2026Model3, mathApplied2026Model4, mathApplied2026Model5, mathApplied2026Model6, mathApplied2026Model7, mathApplied2026Model8, mathApplied2026Model9]
    : bankLessons;
  const out: Chapter[] = [];
  for (const l of source) {
    if (!l.id.startsWith(prefix)) continue;
    const { id, title } = chapterOf(l);
    const page = (l.title.match(/\((ص[^)]+)\)/) ?? [])[1] ?? "";
    let ch = out.find((c) => c.id === id);
    if (!ch) {
      ch = { id, title, group: l.group ?? "", sections: [], total: 0, eligible: 0 };
      out.push(ch);
    }
    ch.sections.push({ id: l.id, title: l.title.replace(/\s*\(ص[^)]+\)\s*$/, ""), page, pool: l.quiz });
    ch.total += l.quiz.length;
    ch.eligible += l.quiz.filter((q) => q.paperEligible !== false).length;
  }
  return out;
}
