import { bankLessons } from "./content/bank";
import { arLessons } from "./content/ar-bank";
import type { Lesson, QuizQuestion } from "./content/types";

/**
 * مواصفات ورقة الامتحان الشامل لكل مادة.
 *
 * الأرقام (٤٦ سؤالًا: ٤٤ اختيار من متعدد + سؤالين مقالي، ٦٠ درجة، ٧٠٪ بسيط/متوسط و٣٠٪ أعلى)
 * مأخوذة من تغطية صحفية لمواصفات وزارة التربية والتعليم، لأن ملفات المواصفات على موقع الوزارة بترجع 403.
 * المقالي مش مبني لحد ما تتوفر أسئلة مقالية وتشتغل مراجعة الـ AI.
 */
export type ExamSubjectId = "chemistry" | "physics" | "arabic" | "english";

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
};

export const PAPER_SPECS: Record<ExamSubjectId, PaperSpec> = {
  chemistry: {
    subjectId: "chemistry",
    label: "الكيمياء",
    mcqCount: 44,
    essayCount: 2,
    totalMarks: 60,
    difficulty: { simpleMedium: 70, higher: 30 },
    specNote:
      "المواصفة: ٤٦ سؤالًا (٤٤ اختيار من متعدد + سؤالان مقالي)، ٦٠ درجة، ٧٠٪ بسيط ومتوسط و٣٠٪ أعلى. المصدر تغطية صحفية لمواصفات الوزارة لأن ملفات المواصفات على moe.gov.eg بترجع 403، فهي أفضل المتاح مش نص رسمي. الورقة دلوقتي على الـ٤٤ اختيار فقط؛ المقالي بيتضاف لما تتوفر أسئلته.",
    difficultyNote: "التصنيف (سهل/متوسط/صعب) بقواعد آلية على نص السؤال، مش مراجَع من مدرس.",
  },
  physics: {
    subjectId: "physics",
    label: "الفيزياء",
    mcqCount: 44,
    essayCount: 2,
    totalMarks: 60,
    difficulty: { simpleMedium: 70, higher: 30 },
    specNote:
      "المواصفة: ٤٦ سؤالًا (٤٤ اختيار من متعدد + سؤالان مقالي)، ٦٠ درجة، ٧٠٪ بسيط ومتوسط و٣٠٪ أعلى. المصدر تغطية صحفية لمواصفات الوزارة لأن ملفات المواصفات على moe.gov.eg بترجع 403، فهي أفضل المتاح مش نص رسمي. الورقة دلوقتي على الـ٤٤ اختيار فقط؛ المقالي بيتضاف لما تتوفر أسئلته.",
    difficultyNote: "التصنيف (سهل/متوسط/صعب) بقواعد آلية على نص السؤال، مش مراجَع من مدرس.",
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
      "المواصفة: ٤٢ سؤالًا (٣٩ اختيار من متعدد + ٣ أسئلة مقالية)، ٦٠ درجة (٥١ للاختيار و٩ للمقالي). المصدر: نفس تغطية مواصفات الوزارة بتاريخ ٢٧ يونيو ٢٠٢٦. الورقة دلوقتي على الـ٣٩ اختيار فقط.",
    difficultyNote: "توزيع الصعوبة للغة الإنجليزية مش منشور في المصدر المتاح، فمفيش نسبة مستهدفة هنا.",
    specSource: "https://www.youm7.com/story/2026/6/27/عدد-الأسئلة-وتوزيع-درجات-مواد-المجموع-بالثانوية-العامة-استعدادا-لأمتحان/7462563",
  },
};

export type Chapter = {
  id: string;
  title: string;
  group: string;
  sections: { id: string; title: string; page: string; pool: QuizQuestion[] }[];
  total: number;
};

function chapterOf(l: Lesson): { id: string; title: string } {
  // معرّفات البنك على شكل chem-ch2-s1 / phys-ch4-s5
  const m = l.id.match(/^(chem|phys)-(ch\d+)-/);
  const id = m ? `${m[1]}-${m[2]}` : l.id;
  const raw = (l.group ?? "").replace(/^[^\u0600-\u06FF]+/, "").trim();
  return { id, title: raw || l.title };
}

/** فصول الكتاب اللي عندها أسئلة وزارة حقيقية في البنك، مقسّمة على أقسام الكتاب. */
export function chaptersFor(subjectId: ExamSubjectId): Chapter[] {
  const prefix = subjectId === "chemistry" ? "chem-" : subjectId === "physics" ? "phys-" : subjectId === "arabic" ? "ar-" : "eng-";
  const source = subjectId === "arabic" ? arLessons : bankLessons;
  const out: Chapter[] = [];
  for (const l of source) {
    if (!l.id.startsWith(prefix)) continue;
    const { id, title } = chapterOf(l);
    const page = (l.title.match(/\((ص[^)]+)\)/) ?? [])[1] ?? "";
    let ch = out.find((c) => c.id === id);
    if (!ch) {
      ch = { id, title, group: l.group ?? "", sections: [], total: 0 };
      out.push(ch);
    }
    ch.sections.push({ id: l.id, title: l.title.replace(/\s*\(ص[^)]+\)\s*$/, ""), page, pool: l.quiz });
    ch.total += l.quiz.length;
  }
  return out;
}
