export type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  passage?: string;
  difficulty?: "سهل" | "متوسط" | "صعب";
};

export type ReviewSection = { heading: string; points: string[] };

export type ExplainExample = {
  question: string;
  steps: string[];
  answer: string;
};

/** وحدة شرح صغيرة: فكرة واحدة + خطوات + مثال محلول خطوة بخطوة (من كتاب الوزارة) */
export type ExplainUnit = {
  title: string;
  intro?: string;
  steps: string[];
  example?: ExplainExample;
  /** مرجع الكتاب: «ص12» أو «مثال 3 ص14» */
  source?: string;
};

export type Lesson = {
  id: string;
  title: string;
  status?: "مكتمل" | "لسه في النص" | "قريبًا";
  group?: string;
  review: ReviewSection[];
  quiz: QuizQuestion[];
  explain?: ExplainUnit[];
};

export type Subject = {
  id: string;
  title: string;
  icon: string;
  color: string;
  description: string;
  lessons: Lesson[];
};
