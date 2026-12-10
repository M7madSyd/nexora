// Shape of one book summary. One JSON file per book in content/summaries/,
// validated at build time, rendered without any code change.

export type SummaryKeyPointKind = "idea" | "rule" | "step" | "warning";

export type SummaryFigure = { src: string; alt?: string; caption?: string; bookPage?: string };

export type SummaryKeyPoint = {
  kind: SummaryKeyPointKind;
  text: string;
  steps?: string[];
  figure?: SummaryFigure;
  /** أكتر من شكل لنفس العنصر؛ بيتعرضوا بعد الشكل الواحد */
  figures?: SummaryFigure[];
  bookPage?: string;
};

export type SummaryDefinition = { term: string; text: string; bookPage?: string };

export type SummaryFormula = { text: string; meaning?: string; unit?: string; bookPage?: string };

export type SummaryExercise = {
  id: string;
  question: string;
  answer: string;
  steps?: string[];
  /** «مقالي» = سؤال من أسئلة الكتاب المقالية اللي مفيش لها إجابة مطبوعة. */
  difficulty?: "سهل" | "متوسط" | "صعب" | "مقالي";
  bookPage?: string;
  figure?: SummaryFigure;
  figures?: SummaryFigure[];
};

export type SummarySection = {
  id: string;
  title: string;
  bookPages?: string;
  figure?: SummaryFigure;
  /** أكتر من شكل للقسم (مثلًا شكلين مطبوعين متجاورين)؛ بيتعرضوا بعد الشكل الواحد */
  figures?: SummaryFigure[];
  keyPoints: SummaryKeyPoint[];
  definitions?: SummaryDefinition[];
  formulas?: SummaryFormula[];
  exercises: SummaryExercise[];
};

export type SummaryChapter = {
  id: string;
  title: string;
  intro?: string;
  sections: SummarySection[];
};

export type SummaryBook = {
  id: string;
  subject: string;
  title: string;
  subtitle?: string;
  source: { book: string; edition?: string; pages?: string; note?: string };
  chapters: SummaryChapter[];
};
