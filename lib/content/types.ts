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

export type Lesson = {
  id: string;
  title: string;
  status?: "مكتمل" | "لسه في النص" | "قريبًا";
  group?: string;
  review: ReviewSection[];
  quiz: QuizQuestion[];
};

export type Subject = {
  id: string;
  title: string;
  icon: string;
  color: string;
  description: string;
  lessons: Lesson[];
};
