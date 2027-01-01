import type { QuizQuestion } from "./types";

// أسئلة مقالية من النماذج الوزارية الاسترشادية — عرض للتدريب بس.
// correctIndex = -1 يعني مفيش تصحيح آلي، والدرجة مش بتتحسب. مفيش مفتاح منشور للمقالي.
// الصورتين اللي كانوا مقطوعين (فيزياء نموذج ٢ س٤٦ وكيمياء نموذج ٢ س٤٦) اتعادوا قص من صفحة النموذج نفسها، ورجعوا للپول.
// نص السؤال مكتوب هنا من صورة السؤال المطبوعة نفسها (مفيش تأليف ولا تلخيص للمطلوب)،
// عشان التصحيح بالذكاء الاصطناعي يقدر يقرا السؤال؛ الصورة تفضل معروضة زي ما هي.
const mk = (
  id: string,
  subject: string,
  model: string,
  qno: string,
  figure: string,
  marks: number,
  text: string,
  graded: { modelAnswer: string; rubric: { label: string; max: number }[] }
): QuizQuestion => ({
  id,
  question: `سؤال مقالي ${qno} — النموذج الوزاري الاسترشادي (${model})`,
  essayText: text,
  modelAnswer: graded.modelAnswer,
  rubric: graded.rubric,
  options: [],
  correctIndex: -1,
  explanation: "",
  figures: [figure],
  source: `وزارة التربية والتعليم — ${subject}، النموذج الاسترشادي (${model})، سؤال ${qno} (${marks} درجات)`,
  note: "سؤال مقالي: درجته مش داخلة في الدرجة الآلية للورقة. تقدر تكتب إجابتك وتاخد تقدير مبدئي بالذكاء الاصطناعي، والدرجة النهائية عند المستر.",
  ministry: true,
  paperEligible: false,
});

/**
 * سؤال مقالي إنجليزي من النموذج الوزاري. مفيش صورة للسؤال (النص مطبوع)،
 * والإجابة النموذجية مكتوبة على المنصة لأن الوزارة مش بتطبع إجابة للمقالي.
 */
const mkEnEssay = (
  id: string,
  sectionKey: string,
  paperId: string,
  paper: string,
  qno: string,
  marks: number,
  prompt: string,
  graded: { modelAnswer: string; rubric: { label: string; max: number }[] }
): QuizQuestion => ({
  id,
  question: prompt,
  essayText: prompt,
  modelAnswer: graded.modelAnswer,
  rubric: graded.rubric,
  options: [],
  correctIndex: -1,
  explanation: "",
  figures: [],
  source: `وزارة التربية والتعليم — إنجليزي، ${paper}، سؤال ${qno} (${marks} درجات)`,
  note: "إجابة نموذجية مكتوبة على المنصة (الوزارة مش بتطبع إجابة للمقالي). بيتصحح بالذكاء الاصطناعي على البنود، والدرجة النهائية عند المستر.",
  ministry: true,
  paperEligible: false,
  essaySectionKey: sectionKey,
  essayPaperId: paperId,
});

export const essayPool: Record<string, QuizQuestion[]> = {
  english: [
    mkEnEssay(
      "eng-model1-essay-q40",
      "s3",
      "eng-model-2026-1",
      "النموذج الاسترشادي ٢٠٢٦ (نموذج ١)",
      "٤٠",
      2,
      "Compare Edmond's hope with Fernand's jealousy. How do these two emotions lead to conflict? Give two points.",
      {
        modelAnswer:
          "Edmond's hope is what keeps him alive: even inside the Château d'If he believes he will be free and see Mercédès again, and that hope is the reason he works with Faria, learns everything the old man teaches him and plans the escape. Fernand's jealousy goes the other way: he is jealous of Edmond's happiness with Mercédès, so he writes the letter that sends Edmond to prison and then marries Mercédès himself. The conflict starts when the two emotions meet: Edmond's hope brings him back free and rich, and Fernand's jealousy has already destroyed his life, so Edmond returns to take his revenge on Fernand.",
        rubric: [
          { label: "وصف أمل إدموند بدليل من القصة (السجن، فرار، عودة)", max: 1 },
          { label: "وصف غيرة فرناند وإزاي خلقت الصراع (الوشاية والخيانة)", max: 1 },
        ],
      }
    ),
    mkEnEssay(
      "eng-model1-essay-q41",
      "s3",
      "eng-model-2026-1",
      "النموذج الاسترشادي ٢٠٢٦ (نموذج ١)",
      "٤١",
      2,
      "How do you think the promise of great wealth can motivate someone to survive hardships? Give two reasons.",
      {
        modelAnswer:
          "First, the promise of a treasure gives the prisoner a clear goal to live for: Edmond stops waiting for death and starts planning his escape with Faria because he knows the treasure of Monte Cristo is waiting for him. Second, wealth promises power and justice: Edmond believes that money will let him reward the people who were good to him, like old Morrel, and punish the people who destroyed him, so he endures the hardship because he is sure it is not the end of his story. Wealth by itself does not make anyone better — Danglars and Caderousse are ruined by it — but for Edmond the promise of it turns his suffering into a plan.",
        rubric: [
          { label: "سبب أول واضح ومترابط (هدف يخليه يستحمل)", max: 1 },
          { label: "سبب تاني واضح ومترابط (قوة/عدل/أمل في المستقبل)", max: 1 },
        ],
      }
    ),
    mkEnEssay(
      "eng-model1-essay-q42",
      "s4",
      "eng-model-2026-1",
      "النموذج الاسترشادي ٢٠٢٦ (نموذج ١)",
      "٤٢",
      5,
      "Write a six-line body paragraph about the factors that motivate you to overcome challenges in your life.",
      {
        modelAnswer:
          "My family is the first factor that pushes me to face difficulties, because I know that my success will make their life easier and that they believe in me. A clear goal also keeps me going: when I know exactly what I want to reach, a hard day looks small compared with the result. Faith and self-confidence help me as well, since they remind me that I have already survived worse days. In addition, the support of a good friend or a teacher gives me the courage to ask for help instead of giving up. Finally, the memory of a past success proves to me that difficulty is temporary and that effort is never wasted. All these factors work together to turn a challenge from a reason to stop into a reason to continue.",
        rubric: [
          { label: "معالجة الموضوع: عوامل حقيقية ومترابطة مع حياة الطالب", max: 2 },
          { label: "ستة أسطر مترابطة، كل سطر بفكرة", max: 1 },
          { label: "روابط وأدوات ربط منظمة (also, in addition, finally)", max: 1 },
          { label: "سلامة اللغة والإملاء وتركيب الجملة", max: 1 },
        ],
      }
    ),
    // مقالي امتحان الدور الأول ٢٠٢٦ (الدفعة ١). سؤال ٤٢ (التعبير) ناقص النص
    // في ملف الدفعة، فمش مضاف لحد ما يتوفر نصه المطبوع.
    mkEnEssay(
      "eng-2026-first-essay-q40",
      "s3",
      "eng-2026-first",
      "امتحان الدور الأول ٢٠٢٦",
      "٤٠",
      2,
      "Why did Faria share the secret of the treasure with Edmond and how did the treasure change Edmond's life?",
      {
        modelAnswer:
          "Faria shared the secret with Edmond because they spent years together in the Château d'If and the old priest came to love him like a son: Edmond nursed him during his illness and stayed with him, Faria had no family left to inherit it, and he trusted Edmond completely. The treasure changed Edmond's life completely: it gave him his freedom and a new identity, it gave him knowledge, power and a place in society, and above all it gave him the means to reward the people who had been good to him, like old Morrel, and to take his revenge on the men who had destroyed his life.",
        rubric: [
          { label: "سبب مشاركة فاريا السر (الحب والثقة ومفيش وريث)", max: 1 },
          { label: "إزاي الكنز غيّر حياة إدموند (الحرية/الهوية/القوة/العدل)", max: 1 },
        ],
      }
    ),
    mkEnEssay(
      "eng-2026-first-essay-q42",
      "s4",
      "eng-2026-first",
      "امتحان الدور الأول ٢٠٢٦",
      "٤٢",
      5,
      "Write a paragraph of six (6) lines on the following topic: \"Actions speak louder than words\"",
      {
        modelAnswer:
          "People usually judge us by what we do, not by what we say, because words are cheap and easy while actions cost time and effort. A friend who promises to help and then disappears teaches us nothing, but a friend who quietly arrives when we need him proves his loyalty without a single promise. In my own life, I trust the people who keep their word in small daily things — coming on time, finishing what they started, apologising when they are wrong — more than the ones who only speak beautifully. The same is true of schools and countries: an institution that says it cares about people but never fixes what is broken shows the opposite. Words can explain a plan, but only actions can prove it. That is why I try to promise less and do more, and why I judge myself by what I finished today, not by what I intended to do.",
        rubric: [
          { label: "معالجة الموضوع: الفرق بين الكلام والفعل بأمثلة", max: 2 },
          { label: "ستة أسطر مترابطة، كل سطر بفكرة", max: 1 },
          { label: "روابط وأدوات ربط منظمة", max: 1 },
          { label: "سلامة اللغة والإملاء وتركيب الجملة", max: 1 },
        ],
      }
    ),
    mkEnEssay(
      "eng-2026-first-essay-q41",
      "s3",
      "eng-2026-first",
      "امتحان الدور الأول ٢٠٢٦",
      "٤١",
      2,
      "Dantès achieved his goals by wearing different masks. Mention two masks and how they helped him.",
      {
        modelAnswer:
          "The first mask is Abbé Busoni, the Italian priest: Edmond used it to visit Caderousse and the other people from his past, to forgive Caderousse and to get information without anyone knowing who he really was. The second mask is the Count of Monte Cristo, the rich mysterious nobleman: it opened the doors of Parisian society for him and gave him the power and the distance he needed to destroy Fernand, Danglars and Villefort one by one. He also used the mask of the unknown sailor to save old Morrel from ruin without taking any credit, which shows that behind every mask he was still the same kind man.",
        rubric: [
          { label: "القناع الأول ووظيفته في القصة", max: 1 },
          { label: "القناع التاني ووظيفته في القصة", max: 1 },
        ],
      }
    ),
  ],
  physics: [
    mk("phys-model1-essay-q45", "فيزياء", "١", "٤٥", "/qbank/essays/phys_model1_q45.png", 2, "مولد تيار متردد يتكون من ملف مستطيل طوله 26 cm وعرضه 21 cm وعدد لفاته 200 لفة، يدور بتردد 1800 دورة في الدقيقة في مجال مغناطيسي منتظم كثافة فيضه 0.06 T. احسب القوة الدافعة الكهربية المستحثة اللحظية المتولدة بعد مرور ثلث الزمن الدوري من وضع الصفر.",
    {
      modelAnswer:
        "التردد الزاوي ω = ٢π ت = ٢π × (١٨٠٠ ÷ ٦٠) = ٦٠π راديان/ث، ومساحة الملف A = ٠٫٢٦ × ٠٫٢١ = ٠٫٠٥٤٦ م². القوة الدافعة العظمى = NABω = ٢٠٠ × ٠٫٠٥٤٦ × ٠٫٠٦ × ٦٠π ≈ ١٢٣٫٥ فولت. بعد ثلث الزمن الدوري تكون الزاوية ωt = ٢π/٣ وجيبها √٣/٢ ≈ ٠٫٨٦٦، فالقوة الدافعة اللحظية = ١٢٣٫٥ × ٠٫٨٦٦ ≈ ١٠٧ فولت.",
      rubric: [{ label: "حساب التردد الزاوي ω والزاوية المقابلة لثلث الزمن الدوري", max: 1 }, { label: "التعويض في قانون القوة الدافعة المستحثة والوصول إلى ١٠٧ فولت تقريبًا", max: 1 }],
    }),
    mk("phys-model1-essay-q46", "فيزياء", "١", "٤٦", "/qbank/essays/phys_model1_q46.png", 2, "سقط شعاع أحادي الطول الموجي طاقة فوتوناته (5hv_c) على سطح فلز دالة الشغل له (hv_c)، فتحرر إلكترون من سطح الفلز بسرعة قصوى تساوي (v). احسب السرعة القصوى للالكترون المتحرر بدلالة (v) عند سقوط نفس الشعاع على سطح فلز آخر دالة الشغل له (3hv_c).",
    {
      modelAnswer:
        "من معادلة أينشتاين للفلز الأول: ½ م ع² = ٥ hν_c − hν_c = ٤ hν_c. وللفلز الثاني: ½ م ع′² = ٥ hν_c − ٣ hν_c = ٢ hν_c. بالقسمة: ع′²/ع² = ٢/٤ = ½ ⇒ ع′ = ع/√٢ ≈ ٠٫٧٠٧ ع.",
      rubric: [{ label: "تطبيق معادلة أينشتاين على الفلز الأول (½ م ع² = ٤ hν_c)", max: 1 }, { label: "تطبيقها على الفلز الثاني والوصول إلى ع/√٢", max: 1 }],
    }),
    mk("phys-model2-essay-q45", "فيزياء", "٢", "٤٥", "/qbank/essays/phys_model2_q45.png", 2, "حلقة معدنية معلقة بخيط تتأرجح مارة خلال مجال مغناطيسي منتظم عمودي على مستواها للخارج، بدءًا من الموضع (X) إلى الموضع (Z) مرورًا بالموضع (Y) كما بالشكل. (أ) لماذا ينعدم التيار الكهربي المستحث بالحلقة عند مرورها بالموضع (Y)؟ (ب) حدد اتجاه التيار المستحث في الحلقة عند الموضعين (X) و (Z).",
    {
      modelAnswer:
        "(أ) عند الموضع (Y) الفيض المغناطيسي اللي بيخترق الحلقة في أقصى قيمة ليه، فمعدل تغيّر الفيض بالنسبة للزمن = صفر، وبالتالي القوة الدافعة الكهربية المستحثة = صفر والتيار المستحث = صفر. (ب) عند (X) الفيض بيزيد، فالتيار المستحث بينشئ مجالًا يعارض الزيادة. وعند (Z) الفيض بيقل، فالتيار بياخد اتجاه معاكس عشان يعارض النقصان — يعني الاتجاهين متضادين زي ما بيقول قانون لنز.",
      rubric: [{ label: "تعليل انعدام التيار عند Y: الفيض أقصى ومعدل تغيّره صفر", max: 1 }, { label: "تحديد اتجاه التيار عند X وعند Z (اتجاهان متضادان) حسب قانون لنز", max: 1 }],
    }),
    mk("phys-model2-essay-q46", "فيزياء", "٢", "٤٦", "/qbank/essays/phys_model2_q46.png", 2, "في أنبوبة كولدج لإنتاج الأشعة السينية، عند زيادة عدد الإلكترونات المنبعثة من الفتيلة، ماذا يحدث لكل من (مع التفسير)؟ ١- الفرق بين أقل طول موجي في الطيف المستمر وأقصر طول موجي في الطيف المميز. ٢- شدة الأشعة السينية الناتجة.",
    {
      modelAnswer:
        "(١) الفرق ما بيتغيرش: أقصر طول موجي في الطيف المستمر بيتحدد بجهد التعجيل بس (λmin = hc/eV)، وأقصر طول موجي في الطيف المميز بيتحدد بمادة الهدف، والاتنين مش بيتأثروا بعدد الإلكترونات المنبعثة. (٢) شدة الأشعة السينية بتزيد لأن عدد الإلكترونات المتصادمة بيزيد فيزيد عدد الفوتونات المنبعثة، مع إن الطيف نفسه وأطواله الموجية ما بتتغيرش.",
      rubric: [{ label: "إن الفرق ما بيتغيرش مع تفسير اعتماد λmin على جهد التعجيل ومادة الهدف", max: 1 }, { label: "إن الشدة تزيد مع تفسير زيادة عدد الفوتونات", max: 1 }],
    }),
  ],
  chemistry: [
    mk("chem-model1-essay-q45", "كيمياء", "١", "٤٥", "/qbank/essays/chem_model1_q45.png", 2, "المخطط التالي يعبر عن بعض تفاعلات الحديد ومركباته: (B) مركب أسود يتفاعل مع H2SO4 المخفف ليعطي (C)، و(A) يتفاعل مع H2SO4 المخفف ليعطي (C) نفسه، و(C) بالتسخين (Δ) يعطي (D)، و(D) بعملية رقم (1) يرجع (B)، وبعملية رقم (2) يرجع (A). (أ) اذكر اسم كل من العملية رقم (1) والعملية رقم (2). (ب) اكتب الصيغة الكيميائية لكل من (C) و (D).",
    {
      modelAnswer:
        "(B) أكسيد الحديد(II) FeO، مسحوق أسود، ومع حمض الكبريتيك المخفف بيدي كبريتات الحديد(II) FeSO₄ لوحدها وهي (C) مع ماء؛ ودي اللي بتفرّقه عن Fe₃O₄ اللي بيدي ملحين مع بعض FeSO₄ + Fe₂(SO₄)₃. و(A) حديد Fe، وهو كمان مع الحمض المخفف بيدي FeSO₄. و(C) بالتسخين بتتفكك إلى أكسيد الحديد(III) Fe₂O₃ وهي (D) مع SO₂ وSO₃. العملية (1) اختزال جزئي: Fe₂O₃ → FeO. والعملية (2) اختزال كامل: Fe₂O₃ → Fe. يعني العمليتين اختزال (اختزال Fe³⁺)، والفرق في درجة الاختزال بس.",
      rubric: [{ label: "تسمية العملية (1) اختزال (Fe₂O₃ → FeO)", max: 0.5 }, { label: "تسمية العملية (2) اختزال (Fe₂O₃ → Fe)", max: 0.5 }, { label: "صيغة (C) = FeSO₄", max: 0.5 }, { label: "صيغة (D) = Fe₂O₃", max: 0.5 }],
    }),
    mk("chem-model1-essay-q46", "كيمياء", "١", "٤٦", "/qbank/essays/chem_model1_q46.png", 2, "ادرس المخطط التالي: (A) بتخمر كحولي يعطي (B)، و(B) بعملية (C) يعطي (D)، و(D) مع H2O2 يعطي CnH2n+2O2، وبعملية (E) يعطي (F). إذا علمت أن (F) حمض كربوكسيلي ثنائي القاعدية: (أ) أكتب اسم كل من المركبات العضوية (A) و (D). (ب) أذكر اسم العمليتين (C) و (E).",
    {
      modelAnswer:
        "(A) جلوكوز C₆H₁₂O₆، والتخمر الكحولي بيدي (B) إيثانول C₂H₅OH. و(B) بعملية نزع الماء (C) بيدي (D) إيثين C₂H₄. و(D) مع H₂O₂ بيدي إيثيلين جليكول C₂H₆O₂ اللي بيطابق CnH2n+2O2 عند n = ٢. و(D) بعملية أكسدة (E) بيدي (F) حمض الأوكساليك (COOH)₂ وهو حمض كربوكسيلي ثنائي القاعدية.",
      rubric: [{ label: "تسمية (A) جلوكوز و(D) إيثين (إيثيلين)", max: 1 }, { label: "تسمية العملية (C) نزع ماء والعملية (E) أكسدة", max: 1 }],
    }),
    mk("chem-model2-essay-q45", "كيمياء", "٢", "٤٥", "/qbank/essays/chem_model2_q45.png", 2, "الشكل التالي يوضح ثلاثة محاليل (A، B، C) لحمض الهيدروفلوريك عند درجة حرارة الغرفة، وكل محلول فيه HF و F⁻ و OH⁻ و H3O⁺: المحلول (A) تركيزه M = 0.4M و Ka = 6.7 × 10⁻⁴، والمحلول (B) تركيزه M = 0.28M، والمحلول (C) تركيزه M = 0.02M. ادرس الشكل ثم أجب: (1) أي المحاليل له أعلى قيمة pH؟ (2) أي المحاليل به أعلى تركيز لأيونات الفلوريد السالبة؟ (3) ما هي قيمة Ka للمحلول (B)؟ (4) أي المحاليل تكون نسبة تفكك الحمض 4.9%؟",
    {
      modelAnswer:
        "(١) أعلى pH هو المحلول (C) لأنه أقل تركيزًا فدرجة تأينه أكبر وتركيز H⁺ أقل. (٢) أعلى تركيز لأيون الفلوريد هو المحلول (A)، لأن [F⁻] ≈ √(Ka·C) وبتزيد بزيادة التركيز: (A) ≈ ١٫٦ × ١٠⁻² م و(B) ≈ ١٫٤ × ١٠⁻² م و(C) ≈ ٣٫٧ × ١٠⁻³ م. (٣) Ka للمحلول (B) = ٦٫٧ × ١٠⁻⁴ لأن Ka ثابت الحمض وبتعتمد على درجة الحرارة بس. (٤) نسبة التفكك ٤٫٩٪ = ٠٫٠٤٩ ⇒ C = Ka/α² = ٦٫٧ × ١٠⁻⁴ ÷ ٠٫٠٠٢٤ ≈ ٠٫٢٨ م ⇒ المحلول (B).",
      rubric: [{ label: "أعلى قيمة pH = المحلول (C)", max: 0.5 }, { label: "أعلى تركيز لأيون الفلوريد = المحلول (A)", max: 0.5 }, { label: "Ka للمحلول (B) = ٦٫٧ × ١٠⁻⁴", max: 0.5 }, { label: "المحلول اللي نسبة تفككه ٤٫٩٪ = المحلول (B)", max: 0.5 }],
    }),
    mk("chem-model2-essay-q46", "كيمياء", "٢", "٤٦", "/qbank/essays/chem_model2_q46.png", 2, "ادرس المخطط التالي: (A) هو CH2O2 يتفاعل مع 2H2/CuCrO4 ليعطي (B)، و(B) يتفاعل مع المركب (A) ليعطي (C)، و(C) مع NH3 يعطي CnH2n+1ON وهو (D). أجب عن الأسئلة التالية: ١- ما الاسم الشائع للمركب (A)؟ ٢- اكتب الصيغة البنائية للمركب الناتج من تفاعل (B) مع C7H6O3. ٣- ما الاسم الأيوباك للمركب (C)؟ ٤- اكتب الصيغة البنائية للمركب (D).",
    {
      modelAnswer:
        "(A) حمض الميثانويك HCOOH. ١- الاسم الشائع: حمض الفورميك. (A) بالاختزال بـ 2H₂/CuCrO₄ بيدي (B) ميثانول CH₃OH، و(B) مع (A) في تفاعل أسترة بيدي (C) فورمات الميثيل HCOOCH₃. ٢- ميثانول + حمض الساليسيليك C₇H₆O₃ بيدي سالسيلات الميثيل (زيت الجولترينجرين). ٣- الاسم الأيوباك لـ (C): ميثانوات الميثيل. ٤- (C) مع NH₃ بيدي (D) فورماميد HCONH₂ اللي بيطابق CnH2n+1ON عند n = ١.",
      rubric: [{ label: "الاسم الشائع لـ (A) = حمض الفورميك", max: 0.5 }, { label: "ناتج (B) مع C₇H₆O₃ = سالسيلات الميثيل", max: 0.5 }, { label: "الاسم الأيوباك لـ (C) = ميثانوات الميثيل", max: 0.5 }, { label: "الصيغة البنائية لـ (D) = فورماميد HCONH₂", max: 0.5 }],
    }),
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
      note: "سؤال مقالي: درجته مش داخلة في الدرجة الآلية للورقة. تقدر تكتب إجابتك وتاخد تقدير مبدئي بالذكاء الاصطناعي، والدرجة النهائية عند المستر.",
      ministry: true,
      paperEligible: false,
    },
    {
      id: "math2025-essay-q20",
      question: "سؤال مقالي ٢٠ — الرياضيات البحتة، الثانوية العامة ٢٠٢٥ (الدور الأول)",
      // النص منقول من صورة السؤال: الكسر مقروء (خمسة على سبعة) والباقي نثر، فمفيش رموز مش مضمونة.
      essayText:
        "أسطوانة دائرية قائمة طول نصف قطر قاعدتها يساوي خمسة على سبعة من ارتفاعها، بحيث تظل محتفظة بشكلها وبنفس النسبة، فيزداد ارتفاعها بمعدل ٠,٠٢١ سم/ث. أوجد معدل تغير حجم الأسطوانة عندما يكون طول الارتفاع = ١٤ سم (علمًا بأن حجم الأسطوانة = π نق٢ ع).",
      modelAnswer:
        "نق = (٥/٧) ع ⇒ ح = π نق² ع = (٢٥π/٤٩) ع³. دح/دن = (٧٥π/٤٩) ع² × دع/دن. عند ع = ١٤ و دع/دن = ٠٫٠٢١: دح/دن = (٧٥π/٤٩) × ١٩٦ × ٠٫٠٢١ = ٦٫٣π ≈ ١٩٫٧٩ سم³/ث.",
      rubric: [
        { label: "التعبير عن الحجم بدلالة ع ثم الاشتقاق بالنسبة للزمن", max: 1 },
        { label: "التعويض عند ع = ١٤ والوصول إلى ٦٫٣π ≈ ١٩٫٨ سم³/ث", max: 1 },
      ],
      options: [],
      correctIndex: -1,
      explanation: "",
      figures: ["/qbank/mathpure/m2025-q20.png"],
      source: "وزارة التربية والتعليم — الرياضيات البحتة، الثانوية العامة ٢٠٢٥، الدور الأول، سؤال ٢٠ (مقالي)",
      note: "سؤال مقالي: درجته مش داخلة في الدرجة الآلية للورقة. تقدر تكتب إجابتك وتاخد تقدير مبدئي بالذكاء الاصطناعي، والدرجة النهائية عند المستر.",
      ministry: true,
      paperEligible: false,
    },
  ],
};
