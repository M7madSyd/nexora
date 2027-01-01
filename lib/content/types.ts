export type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  passage?: string;
  difficulty?: "سهل" | "متوسط" | "صعب";
  /**
   * صورة الرسمة المرافقة للسؤال: مسار تحت public (زي /qbank/...png) أو لينك كامل.
   * تتعرض تحت نص السؤال وفوق الخيارات، وبتتكبر بالدوس عليها.
   */
  image_path?: string;
  /** صور الأشكال المرافقة للسؤال (مسارات تحت public) */
  figures?: string[];
  /** صورة مفتاح الإجابة المطبوعة في ملف الوزارة */
  answerKey?: string;
  /** نص اللينك اللي بيفتح صورة المفتاح — بيقول إن كانت صورة السؤال نفسه ولا مفتاح الامتحان كله. */
  answerKeyLabel?: string;
  /** سطر المصدر الظاهر تحت السؤال */
  source?: string;
  sourceUrl?: string;
  /** عنوان قسم الكتاب الذي ينتمي إليه السؤال + صفحته */
  bookHeading?: string;
  bookPage?: string;
  /**
   * نص السؤال المقالي مكتوب من الصورة المطبوعة (لو اتكتب). الصورة تفضل معروضة،
   * والنص ده هو اللي التصحيح بالذكاء الاصطناعي بيقراه.
   */
  essayText?: string;
  /**
   * نموذج الإجابة المكتوب للسؤال المقالي (من المنهج). التصحيح الذكي بيعتمد عليه،
   * ولو مش موجود السؤال بيتحول لمراجعة المستر بدل ما الموديل يخترع بنود.
   */
  modelAnswer?: string;
  /**
   * بنود تصحيح السؤال المقالي: كل بند بدرجته، ومجموع الدرجات لازم يساوي الدرجة
   * الكاملة للسؤال. البنود دي هي اللي بتتبعت للموديل وبيتصحح عليها حرفيًا.
   */
  rubric?: { label: string; max: number }[];
  /** ملاحظة التوزيع: أقرب قسم اتحط فيه السؤال وليه */
  note?: string;
  /** سؤال وزارة حقيقي (مش من إعداد المنصة) */
  ministry?: boolean;
  /** ينفع يدخل الامتحان الشامل (الأسئلة المشكوك في إجابتها لأ) */
  paperEligible?: boolean;
  /**
   * العلامة المطبوعة جنب كل اختيار جوه صورة السؤال (مثلًا ١ ٢ ٣ ٤ أو أ ب ج د).
   * الأزرار تحت لازم تعرض نفس العلامة، وإلا الطالب يجاوب على اختيار غير اللي يقصده.
   */
  optionMarkers?: string[];
  /** نوع الورقة اللي السؤال ده بيتبني فيها: ورقة على مواصفة الوزارة، ولا تدريب اختيار من متعدد */
  paperKind?: "ministry" | "practice_mcq";
  /**
   * للسؤال المقالي: مفتاح القسم اللي بيتسحب فيه (زي "s3" أو "s4").
   * بيستخدم لما الورقة فيها أكتر من قسم مقالي بدرجات مختلفة، عشان سؤال التعبير
   * ميجيش في قسم المقالي القصير بالعكس. لو مش موجود، السحب القديم زي ما هو.
   */
  essaySectionKey?: string;
  /**
   * معرّف الورقة اللي السؤال المقالي بتاعها (زي "eng-2026-first"). لو الطالب
   * اختار ورقة معيّنة، المقالي بيتسحب من نفس الورقة الأول، وبعدين يرجع لباقي
   * البنك لو الورقة دي مفيهاش سؤال في القسم ده.
   */
  essayPaperId?: string;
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
  /** سطر صغير بيتعرض تحت عنوان الورقة (مصدر النسخة/حالة مفتاح الإجابة) */
  sourceNote?: string;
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
