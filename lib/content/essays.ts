import type { QuizQuestion } from "./types";

// أسئلة مقالية من النماذج الوزارية الاسترشادية — عرض للتدريب بس.
// correctIndex = -1 يعني مفيش تصحيح آلي، والدرجة مش بتتحسب. مفيش مفتاح منشور للمقالي.
// الصورتين اللي كانوا مقطوعين (فيزياء نموذج ٢ س٤٦ وكيمياء نموذج ٢ س٤٦) اتعادوا قص من صفحة النموذج نفسها، ورجعوا للپول.
const mk = (
  id: string,
  subject: string,
  model: string,
  qno: string,
  figure: string,
  marks: number
): QuizQuestion => ({
  id,
  question: `سؤال مقالي ${qno} — النموذج الوزاري الاسترشادي (${model})`,
  options: [],
  correctIndex: -1,
  explanation: "",
  figures: [figure],
  source: `وزارة التربية والتعليم — ${subject}، النموذج الاسترشادي (${model})، سؤال ${qno} (${marks} درجات)`,
  note: "سؤال مقالي: بيتصحح بالتصحيح اليدوي عند المدرس، فدرجته مش داخلة في الدرجة الآلية للورقة.",
  ministry: true,
  paperEligible: false,
});

export const essayPool: Record<string, QuizQuestion[]> = {
  physics: [
    mk("phys-model1-essay-q45", "فيزياء", "١", "٤٥", "/qbank/essays/phys_model1_q45.png", 2),
    mk("phys-model1-essay-q46", "فيزياء", "١", "٤٦", "/qbank/essays/phys_model1_q46.png", 2),
    mk("phys-model2-essay-q45", "فيزياء", "٢", "٤٥", "/qbank/essays/phys_model2_q45.png", 2),
    mk("phys-model2-essay-q46", "فيزياء", "٢", "٤٦", "/qbank/essays/phys_model2_q46.png", 2),
  ],
  chemistry: [
    mk("chem-model1-essay-q45", "كيمياء", "١", "٤٥", "/qbank/essays/chem_model1_q45.png", 2),
    mk("chem-model1-essay-q46", "كيمياء", "١", "٤٦", "/qbank/essays/chem_model1_q46.png", 2),
    mk("chem-model2-essay-q45", "كيمياء", "٢", "٤٥", "/qbank/essays/chem_model2_q45.png", 2),
    mk("chem-model2-essay-q46", "كيمياء", "٢", "٤٦", "/qbank/essays/chem_model2_q46.png", 2),
  ],
  mathpure: [
    {
      id: "math2025-essay-q19",
      question: "سؤال مقالي ١٩ — الرياضيات البحتة، الثانوية العامة ٢٠٢٥ (الدور الأول)",
      options: [],
      correctIndex: -1,
      explanation: "",
      figures: ["/qbank/mathpure/m2025-q19.png"],
      source: "وزارة التربية والتعليم — الرياضيات البحتة، الثانوية العامة ٢٠٢٥، الدور الأول، سؤال ١٩ (مقالي)",
      note: "سؤال مقالي: بيتصحح بالتصحيح اليدوي عند المدرس، فدرجته مش داخلة في الدرجة الآلية للورقة.",
      ministry: true,
      paperEligible: false,
    },
    {
      id: "math2025-essay-q20",
      question: "سؤال مقالي ٢٠ — الرياضيات البحتة، الثانوية العامة ٢٠٢٥ (الدور الأول)",
      options: [],
      correctIndex: -1,
      explanation: "",
      figures: ["/qbank/mathpure/m2025-q20.png"],
      source: "وزارة التربية والتعليم — الرياضيات البحتة، الثانوية العامة ٢٠٢٥، الدور الأول، سؤال ٢٠ (مقالي)",
      note: "سؤال مقالي: بيتصحح بالتصحيح اليدوي عند المدرس، فدرجته مش داخلة في الدرجة الآلية للورقة.",
      ministry: true,
      paperEligible: false,
    },
  ],
};
