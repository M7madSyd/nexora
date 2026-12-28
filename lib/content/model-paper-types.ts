/** أنواع أوراق النماذج الوزارية الثابتة (مش سحب عشوائي). */

export type ModelItem = {
  id: string;
  number: number;
  marks: number;
  /** نص السؤال لو متاح كنص؛ لو السؤال صورة بس يبقى فاضي والصورة في figures */
  question: string;
  /** علامات الاختيارات المطبوعة، مثل «١ ٢ ٣ ٤» أو «أ ب ج د» */
  optionMarkers?: string;
  options: string[];
  /** -1 يعني مفيش إجابة متأكدة (سؤال مقالي أو مفتاح مش متاح): بيتعرض ومش داخل الدرجة */
  correctIndex: number;
  figures?: string[];
  answerKey?: string;
  answerKeyLabel?: string;
  // ورقة المراجعة (بلا تصحيح آلي): حالة إجابة السؤال كما هي في المصادر
  keyStatus?: "single" | "conflict" | "hedged" | "none" | "essay";
  keyText?: string | null;
  explanation?: string;
  source: string;
  note?: string;
  bookHeading?: string;
};

export type ModelSection = {
  key: string;
  label: string;
  items: ModelItem[];
  /** الدرجات اللي المصدر نفسه بيعلنها للقسم؛ لو موجودة بتتعرض بدل مجموع درجات الأسئلة */
  marksStated?: number;
  /** سطر النقص المطبوع على الورقة، لو القسم ناقص */
  shortfall?: string;
};

export type ModelPaper = {
  id: string;
  subjectId: string;
  label: string;
  /** comprehensive = ورقة على مواصفة ٢٠٢٦، practice = ورقة تدريب إضافية */
  kind: "comprehensive" | "practice";
  title: string;
  // ملاحظة الوقت لما المدة نفسها مش مطبوعة في المصدر
  durationNote?: string;
  durationMinutes?: number | null;
  marksTotal: number;
  // مجموع المواصفة لما يختلف عن مجموع البنود المطبوعة
  specTotal?: number;
  // ورقة مراجعة بلا تصحيح آلي
  reviewOnly?: boolean;
  /** ورقة ناقصة: فيها أسئلة مبنية على نص مش موجود في الورقة. بتتعرض بلافتة ومش بتتقترح في «أوراق تانية». */
  incomplete?: boolean;
  /** ملاحظات لازم تفضل ظاهرة على الورقة */
  caveats: string[];
  /** سطر واحد تحت جدول الأقسام، لو توزيع الدرجات مش جدول وزارة مطبوع */
  sectionsNote?: string;
  /** جدول درجات الورقة الحقيقية لو متاح سؤالًا سؤالًا (مصدر مطبوع) */
  realMarks?: {
    source: string;
    marksTotal: number;
    marksReadable: number;
    missingQuestions: number[];
    missingMarks: number;
    rows: { q: number; marks?: number | null; inScan: boolean; note?: string }[];
  };
  sections: ModelSection[];
};
