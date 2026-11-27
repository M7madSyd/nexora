import { Subject } from "./types";

export const english: Subject = {
  id: "english",
  title: "الإنجليزي",
  icon: "🇬🇧",
  color: "#f59e0b",
  description: "Vocabulary و Language Notes حتى Unit 3.4",
  lessons: [
    {
      id: "eng-vocab-1",
      title: "Vocabulary MCQ (Units 1-3.4)",
      status: "مكتمل",
      review: [
        {
          heading: "طريقة حل أسئلة الـ Vocabulary",
          points: [
            "اقرأ الجملة كاملة قبل الاختيارات — السياق هو اللي بيحدد المعنى مش الكلمة لوحدها.",
            "استبعد الكلمات اللي معناها لا يدخل في الجملة نحويًا (فعل/اسم/صفة).",
            "راجع الـ collocations: الكلمات اللي بتيجي مع بعض (bear the brunt, take place, make an effort).",
            "احفظ الكلمة بجملة من عندك، مش ترجمتها بس.",
          ],
        },
        {
          heading: "كلمات مهمة اتسألت فيها قبل كده",
          points: [
            "bear the brunt of = يتحمل العبء الأكبر من / يتعرض للجزء الأكبر من",
            "entangled = متشابك / متورط",
            "inevitable = حتمي لا مفر منه",
            "accomplish = يحقق / ينجز",
          ],
        },
      ],
      quiz: [
        {
          id: "en1-q1",
          question: "The coastal villages .......... the brunt of the storm, with hundreds of homes destroyed.",
          options: ["bored", "bore", "born", "bearing"],
          correctIndex: 1,
          explanation: "التركيب الصحيح: bear the brunt of = يتحمل العبء الأكبر.\nالجملة ماضي (destroyed) ⇒ التصريف الماضي bore.\nborn = مولود، bored = شعر بالملل — كلمات شكلها قريب لكن معناها مختلف تمامًا.",
        },
        {
          id: "en1-q2",
          question: "The fisherman found a sea turtle .......... in a plastic net and set it free.",
          options: ["entitled", "entangled", "entered", "enclosed"],
          correctIndex: 1,
          explanation: "entangled in = متشابك/عالق في — السياق (سلحفاة في شبكة بلاستيك) محتاج كلمة تعني عالقة.\nentitled = له الحق، enclosed = مرفق/محاط، entered = دخل — لا تناسب السياق.",
        },
        {
          id: "en1-q3",
          question: "With climate change, more extreme weather events seem ..........",
          options: ["avoidable", "inevitable", "enviable", "incredible"],
          correctIndex: 1,
          explanation: "inevitable = حتمي لا مفر منه — يناسب فكرة إن الظواهر المتطرفة هتحصل أكتر.\navoidable = يمكن تجنبه (عكس المعنى)، enviable = يُحسد عليه، incredible = لا يُصدق.",
        },
        {
          id: "en1-q4",
          question: "It took the scientists ten years to .......... their goal of finding a cure.",
          options: ["accomplish", "accompany", "accuse", "acquire"],
          correctIndex: 0,
          explanation: "accomplish a goal = يحقق هدفًا — collocation ثابتة.\naccompany = يرافق، accuse = يتهم (accuse someone of)، acquire = يكتسب — معاني قريبة في الشكل مختلفة في الاستخدام.",
        },
        {
          id: "en1-q5",
          question: "The new law aims to .......... plastic waste in the Mediterranean Sea.",
          options: ["raise", "reduce", "remind", "remove"],
          correctIndex: 1,
          explanation: "reduce waste = يقلل المخلفات — المعنى المنطقي لقانون بيئي.\nraise = يرفع/يزيد (عكس الهدف)، remind = يذكّر، remove = يزيل تمامًا (غير واقعي في السياق؛ القانون يستهدف التقليل).",
        },
        {
          id: "en1-q6",
          question: "My grandfather is a .......... man; everyone in the village respects him.",
          options: ["considerable", "considerate", "considering", "consideration"],
          correctIndex: 1,
          explanation: "considerate = مراعٍ لمشاعر الآخرين (صفة للشخص) — تناسب إن الناس تحترمه.\nconsiderable = كبير/ضخم (للأشياء)، considering = حرف جر (بالنظر إلى)، consideration = اسم. الفرق بينهم سؤال متكرر.",
        },
      ],
    },
    {
      id: "eng-grammar",
      title: "Language Notes: قواعد (Units 1-3.4)",
      status: "مكتمل",
      review: [
        {
          heading: "نقاط القواعد المتكررة",
          points: [
            "Present Perfect مع already / just / yet / since / for — والماضي البسيط مع ago ووقت محدد.",
            "المبني للمجهول: be + التصريف الثالث، ونغيّر be حسب الزمن.",
            "الشرطية الثانية (غير حقيقي في الحاضر): If + ماضي بسيط، would + مصدر.",
            "الروابط: who للعاقل، which لغير العاقل، where للمكان.",
          ],
        },
      ],
      quiz: [
        {
          id: "en2-q1",
          question: "I .......... my homework already, so I can go out now.",
          options: ["finish", "finished", "have finished", "had finished"],
          correctIndex: 2,
          explanation: "كلمة already من علامات المضارع التام ⇒ have/has + التصريف الثالث.\n⇒ I have finished.\nالماضي البسيط finished بيحتاج وقت محدد زي yesterday أو ago.",
        },
        {
          id: "en2-q2",
          question: "This novel .......... by a famous Egyptian writer in 1950.",
          options: ["wrote", "was written", "has written", "is writing"],
          correctIndex: 1,
          explanation: "الفاعل (الرواية) لا يقوم بالفعل ⇒ مبني للمجهول: be + التصريف الثالث.\nالزمن ماضٍ (1950) ⇒ was written.\nعلامة المبني للمجهول دايمًا: وجود by + الفاعل الحقيقي.",
        },
        {
          id: "en2-q3",
          question: "If I .......... enough money, I would buy a new laptop.",
          options: ["have", "will have", "had", "would have"],
          correctIndex: 2,
          explanation: "جملة شرطية من النوع الثاني (موقف غير حقيقي في الحاضر): If + ماضي بسيط، would + مصدر.\nوجود would في الجواب هو اللي بيحدد النوع ⇒ If I had.",
        },
        {
          id: "en2-q4",
          question: "The scientist .......... discovered the new treatment won an international prize.",
          options: ["which", "who", "where", "whose"],
          correctIndex: 1,
          explanation: "الموصوف عاقل (scientist) ومحتاجين ضمير وصل فاعل ⇒ who.\nwhich لغير العاقل، where للمكان، whose للملكية.",
        },
        {
          id: "en2-q5",
          question: "The company was accused .......... polluting the river.",
          options: ["with", "of", "for", "about"],
          correctIndex: 1,
          explanation: "accuse someone of doing something — حرف الجر اللازم مع accuse هو of.\nحروف الجر اللازمة (prepositions) من أكتر النقاط اللي بتتكرر في الامتحان.",
        },
        {
          id: "en2-q6",
          question: "When I was young, I .......... swim in the canal every Friday.",
          options: ["am used to", "used to", "use to", "was used to"],
          correctIndex: 1,
          explanation: "عادة قديمة انتهت ⇒ used to + مصدر.\n⚠️ الفرق مهم: be used to + gerund (معتاد على شيء حاليًا) ≠ used to + مصدر (عادة ماضية).",
        },
        {
          id: "en2-q7",
          question: "My little sister enjoys .......... stories before bed.",
          options: ["read", "to read", "reading", "reads"],
          correctIndex: 2,
          explanation: "enjoy من الأفعال اللي بييجي بعدها gerund (فعل + ing).\nنفس القاعدة مع: avoid, suggest, finish, mind, keep.\nأما أفعال زي want و decide و hope بييجي بعدها to + مصدر.",
        },
      ],
    },
  ],
};

export const arabic: Subject = {
  id: "arabic",
  title: "العربي",
  icon: "🖋️",
  color: "#f87171",
  description: "الوحدتان الثانية والثالثة: نحو وأدب حتى الاتجاه الوجداني والمقال",
  lessons: [
    {
      id: "ar-nahw",
      title: "النحو: الوحدتان الثانية والثالثة",
      status: "مكتمل",
      review: [
        {
          heading: "قواعد عامة للحل",
          points: [
            "اقرأ الجملة وحدد المطلوب أولًا: إعراب، تصريف، أم تصحيح.",
            "المعرفة بأنواعها والنكرة — أساس أغلب أسئلة النحو في الاختيار.",
            "راعِ موقع الكلمة في الجملة: فاعل مرفوع، مفعول منصوب، مضاف إليه مجرور.",
          ],
        },
      ],
      quiz: [
        {
          id: "ar1-q1",
          question: "اختر الجملة الصحيحة نحويًا:",
          options: [
            "نجح الطلابُ المجتهدين في الامتحان",
            "نجح الطلابُ المجتهدونَ في الامتحان",
            "نجح الطلابَ المجتهدون في الامتحان",
            "نجح الطلابِ المجتهدين في الامتحان",
          ],
          correctIndex: 1,
          explanation: "الفاعل (الطلاب) مرفوع بالضمة، والنعت (المجتهدون) يتبع المنعوت في إعرابه.\nالطلاب جمع تكسير مرفوع بالضمة ⇒ نعته يُرفع أيضًا: المجتهدونَ (جمع مذكر سالم يرفع بالواو).\nالمجتهدين بالياء = حالة نصب أو جر، لا تجوز هنا.",
        },
        {
          id: "ar1-q2",
          question: "كلمة (كتابًا) في جملة: (قرأتُ كتابًا مفيدًا) تُعرب:",
          options: ["فاعل مرفوع", "مفعول به منصوب", "مبتدأ مرفوع", "حال منصوبة"],
          correctIndex: 1,
          explanation: "قرأتُ: فعل ماضٍ والتاء فاعل (أنا).\n(كتابًا) وقع عليها فعل القراءة ⇒ مفعول به منصوب بالفتحة.\n(مفيدًا) نعت تابع منصوب مثله.",
        },
        {
          id: "ar1-q3",
          question: "الجملة التي تحتوي على مضاف إليه صحيح:",
          options: [
            "ذهبت إلى مدرسةِ القريةِ",
            "كتابَ الطالبِ جديدٌ",
            "رأيتُ معلمُ الفصلِ",
            "هذا قلمٌ طالبٍ",
          ],
          correctIndex: 0,
          explanation: "المضاف إليه يكون مجرورًا دائمًا ويأتي بعد نكرة: مدرسة (نكرة) + القرية (معرفة مجرورة) ⇒ إضافة صحيحة ومعناها محدد.\nفي (كتابَ الطالبِ جديدٌ) المبتدأ منصوب بالفتحة والصواب رفعه.",
        },
        {
          id: "ar1-q4",
          question: "أسلوب (ما أجملَ السماءَ!) هو أسلوب:",
          options: ["استفهام", "تعجب", "نداء", "نهي"],
          correctIndex: 1,
          explanation: "صيغة (ما أفعلَ) هي إحدى صيغتي التعجب القياسيتين: ما أفعلَ، وأفْعِلْ به.\nالمعنى أيضًا يؤكد: إظهار انفعال تجاه جمال السماء.\nالاستفهام يحتاج حرف استفهام أو همزة، والنداء يحتاج أداة نداء.",
        },
        {
          id: "ar1-q5",
          question: "كلمة (الجوَّ) في جملة (كان الجوُّ جميلًا) تُعرب:",
          options: ["خبر كان منصوبًا", "اسم كان مرفوعًا", "فاعل مرفوعًا", "مبتدأ مرفوعًا"],
          correctIndex: 1,
          explanation: "كان وأخواتها: ترفع المبتدأ ويسمى اسمها، وتنصب الخبر ويسمى خبرها.\n⇒ الجوُّ: اسم كان مرفوع، وجميلًا: خبر كان منصوب.\nقارن بإنَّ وأخواتها (تنصب الاسم وترفع الخبر) — سؤال مقارنة متكرر.",
        },
        {
          id: "ar1-q6",
          question: "اختر الجملة الصحيحة إعرابيًا:",
          options: [
            "إنَّ العلمُ نورٌ",
            "إنَّ العلمَ نورٌ",
            "إنَّ العلمِ نورٌ",
            "إنَّ العلمْ نورٌ",
          ],
          correctIndex: 1,
          explanation: "إنَّ وأخواتها تنصب المبتدأ ويسمى اسمها: العلمَ (منصوب بالفتحة).\nوالخبر يبقى مرفوعًا: نورٌ.\nالخطأ الشائع: رفع اسم إنَّ بالضمة على قاعدة كان — العكس تمامًا.",
        },
        {
          id: "ar1-q7",
          question: "كلمة (المتفوقينَ) في جملة (كرَّم المديرُ الطلابَ المتفوقينَ) علامة إعرابها:",
          options: ["الياء لأنه جمع مذكر سالم", "الفتحة لأنه مفرد", "الكسرة لأنه مضاف إليه", "الضمة لأنه فاعل"],
          correctIndex: 0,
          explanation: "المتفوقين نعت لـ (الطلابَ) المفعول به المنصوب ⇒ منصوب مثله.\nوهو جمع مذكر سالم ⇒ يُنصب بالياء (والياء أيضًا علامة جره).",
        },
      ],
    },
    {
      id: "ar-adab",
      title: "الأدب: حتى الاتجاه الوجداني والمقال",
      status: "مكتمل",
      review: [
        {
          heading: "الاتجاه الوجداني",
          points: [
            "من اتجاهات الأدب الحديث: التعبير عن الذات والوجدان والمشاعر الشخصية.",
            "يركز على النفس البشرية وعواطفها أكثر من القضايا العامة.",
          ],
        },
        {
          heading: "فن المقال",
          points: [
            "المقال: قطعة نثرية تعالج موضوعًا واحدًا بأسلوب مباشر مقنع.",
            "أنواعه: مقال ذاتي (وجداني) ومقال موضوعي (فكري).",
            "من عناصره: عنوان مناسب، مقدمة تشوّق، عرض منظم، خاتمة محكمة.",
          ],
        },
      ],
      quiz: [
        {
          id: "ar2-q1",
          question: "الاتجاه الوجداني في الأدب الحديث يهتم أساسًا بـ:",
          options: ["القضايا السياسية", "التعبير عن مشاعر الأديب الذاتية", "المدح والفخر", "الوصف الخارجي للطبيعة فقط"],
          correctIndex: 1,
          explanation: "الوجداني من (الوجدان) أي العاطفة: يهتم بالنفس البشرية وانفعالاتها وأحاسيس الأديب الذاتية.\nالاهتمام بالقضايا العامة والسياسية يخص الاتجاه الاجتماعي الواقعي — فرق جوهري بين الاتجاهين.",
        },
        {
          id: "ar2-q2",
          question: "من خصائص المقال الذاتي (الوجداني):",
          options: ["يعتمد على الإحصاءات الدقيقة", "يغلب عليه التعبير عن المشاعر والتجارب الشخصية", "لا يستخدم الأساليب البلاغية أبدًا", "يعالج عدة موضوعات معًا"],
          correctIndex: 1,
          explanation: "المقال الذاتي يعبّر عن تجربة الكاتب الشخصية ومشاعره وأفكاره الخاصة.\nأما الموضوعي (الفكري) فيعتمد على الحقائق والبراهين والأدلة المجردة.",
        },
        {
          id: "ar2-q3",
          question: "العنصر الذي لا يُعد من عناصر المقال المكتمل:",
          options: ["العنوان", "المقدمة", "الحوار المسرحي", "الخاتمة"],
          correctIndex: 2,
          explanation: "المقال فن نثري عناصره: عنوان، مقدمة، عرض، خاتمة.\nالحوار المسرحي من عناصر المسرحية (القصة/الدراما) وليس المقال.",
        },
        {
          id: "ar2-q4",
          question: "من أعلام الاتجاه الوجداني في الشعر العربي الحديث:",
          options: ["أحمد شوقي", "علي محمود طه", "حافظ إبراهيم", "أحمد فؤاد نجم"],
          correctIndex: 1,
          explanation: "علي محمود طه (الملاح التائه) من رواد الاتجاه الوجداني ومن جماعة أبولو، شعره يغلب عليه الحلم والوجدان.\nشوقي وحافظ من مدرسة الإحياء (الكلاسيكية الجديدة)، ونجم من شعراء العامية السياسية.",
        },
        {
          id: "ar2-q5",
          question: "الفرق الجوهري بين المقال الذاتي والمقال الموضوعي:",
          options: ["الذاتي أطول من الموضوعي دائمًا", "الذاتي يعبّر عن تجربة الكاتب ومشاعره والموضوعي يعتمد على الحقائق والأدلة", "الموضوعي لا يحتاج إلى عنوان", "لا فرق بينهما في المنهج"],
          correctIndex: 1,
          explanation: "الذاتي (الوجداني): يصدر عن نفس الكاتب وتجربته الشخصية وانفعالاته.\nالموضوعي (الفكري): يعالج قضية بأدلة وبراهين وحيادية، بعيدًا عن الذات.\nسؤال مقارنة بيتكرر في الامتحانات.",
        },
      ],
    },
  ],
};

export const italian: Subject = {
  id: "italian",
  title: "الإيطالي",
  icon: "🇮🇹",
  color: "#22d3ee",
  description: "من الصفر: حروف وتحيات وأرقام وقواعد أساسية",
  lessons: [
    {
      id: "it-basics",
      title: "البداية: التحيات والأرقام",
      status: "مكتمل",
      review: [
        {
          heading: "التحيات الأساسية",
          points: [
            "Ciao = أهلًا / مع السلامة — Buongiorno = صباح الخير — Buonasera = مساء الخير.",
            "Come stai? = كيف حالك؟ — Sto bene = أنا بخير.",
            "Grazie = شكرًا — Prego = عفوًا/تفضل — Per favore = من فضلك.",
          ],
        },
        {
          heading: "الأرقام 1-10",
          points: [
            "uno ١ — due ٢ — tre ٣ — quattro ٤ — cinque ٥",
            "sei ٦ — sette ٧ — otto ٨ — nove ٩ — dieci ١٠",
          ],
        },
      ],
      quiz: [
        {
          id: "it1-q1",
          question: "كلمة (Buongiorno) تعني:",
          options: ["مساء الخير", "صباح الخير", "مع السلامة", "شكرًا"],
          correctIndex: 1,
          explanation: "Buongiorno = buono (جيد) + giorno (يوم) = صباح الخير.\nBuonasera = مساء الخير (sera = مساء) — متتلخبطش بينهم.",
        },
        {
          id: "it1-q2",
          question: "الرقم (sette) بالأرقام العربية هو:",
          options: ["6", "7", "8", "9"],
          correctIndex: 1,
          explanation: "sette = ٧. sei = ٦، otto = ٨، nove = ٩.\nاحفظهم كمجموعتين: sei-sette (٦-٧ شبه بعض) و otto-nove (٨-٩).",
        },
        {
          id: "it1-q3",
          question: "لو عايز تقول (شكرًا) بالإيطالي تقول:",
          options: ["Prego", "Grazie", "Ciao", "Scusa"],
          correctIndex: 1,
          explanation: "Grazie = شكرًا، والرد عليها Prego = عفوًا.\nScusa = آسف/المعذرة، Ciao = تحية للقاء والوداع.",
        },
        {
          id: "it1-q4",
          question: "كلمة (tre) تعني الرقم:",
          options: ["2", "3", "4", "5"],
          correctIndex: 1,
          explanation: "tre = ٣، due = ٢، quattro = ٤، cinque = ٥.\nتشبه كلمة three الإنجليزية — استغل التشابه في الحفظ.",
        },
        {
          id: "it1-q5",
          question: "الجملة (Come stai?) معناها:",
          options: ["ما اسمك؟", "من أين أنت؟", "كيف حالك؟", "كم عمرك؟"],
          correctIndex: 2,
          explanation: "Come stai? = كيف حالك؟ والرد المعتاد: Sto bene, grazie = أنا بخير شكرًا.\nCome ti chiami? = ما اسمك؟ — سؤال تاني خالص.",
        },
        {
          id: "it1-q6",
          question: "الرقم (dieci) يساوي:",
          options: ["5", "9", "10", "12"],
          correctIndex: 2,
          explanation: "dieci = ١٠ — آخر رقم في العشرة الأولى.\nوكمّل بعدها: undici ١١، dodici ١٢.",
        },
      ],
    },
    {
      id: "it-grammar",
      title: "قواعد أساسية: essere / avere وأدوات التعريف",
      status: "مكتمل",
      review: [
        {
          heading: "الفعلان الأهم",
          points: [
            "essere (يكون): io sono, tu sei, lui/lei è, noi siamo, voi siete, loro sono.",
            "avere (يملك): io ho, tu hai, lui/lei ha, noi abbiamo, voi avete, loro hanno.",
          ],
        },
        {
          heading: "أدوات التعريف والتنكير",
          points: [
            "التعريف: il (مذكر)، la (مؤنث)، l' (قبل حرف متحرك)، i/gli/le للجمع.",
            "التنكير: un (مذكر)، una (مؤنث)، un' (مؤنث قبل متحرك).",
            "المؤنث غالبًا ينتهي بـ a والمذكر بـ o.",
          ],
        },
      ],
      quiz: [
        {
          id: "it2-q1",
          question: "اختر التصريف الصحيح: Io .......... uno studente. (أنا طالب)",
          options: ["sei", "sono", "è", "siamo"],
          correctIndex: 1,
          explanation: "io مع فعل essere يأخذ sono: Io sono = أنا أكون.\ntu sei (أنت)، lui è (هو)، noi siamo (نحن) — احفظ جدول التصريف كوحدة واحدة.",
        },
        {
          id: "it2-q2",
          question: "اختر التصريف الصحيح: Lei .......... una penna. (هي تملك قلمًا)",
          options: ["ho", "hai", "ha", "hanno"],
          correctIndex: 2,
          explanation: "lei (هي) مع avere تأخذ ha — ضمير الغائب المفرد.\nio ho (أنا)، tu hai (أنت)، loro hanno (هم).",
        },
        {
          id: "it2-q3",
          question: "الكلمة (casa = بيت) مؤنثة، فأداة التعريف الصحيحة معها:",
          options: ["il", "la", "i", "lo"],
          correctIndex: 1,
          explanation: "الكلمات المنتهية بـ a غالبًا مؤنثة ⇒ la casa.\nil للمذكر (il libro = الكتاب)، i جمع مذكر، lo للمذكر الذي يبدأ بأصوات خاصة (s+حرف، z).",
        },
        {
          id: "it2-q4",
          question: "أداة التنكير المناسبة مع الكلمة المذكرة (libro = كتاب):",
          options: ["una", "un", "un'", "la"],
          correctIndex: 1,
          explanation: "un للمذكر: un libro = كتاب (ما).\nuna للمؤنث (una casa)، un' للمؤنث قبل حرف متحرك (un'amica)، وla أداة تعريف لا تنكير.",
        },
        {
          id: "it2-q5",
          question: "الجملة الصحيحة:",
          options: ["Noi siamo amici", "Noi siete amici", "Noi sono amici", "Noi avete amici"],
          correctIndex: 0,
          explanation: "noi (نحن) مع essere تأخذ siamo: Noi siamo amici = نحن أصدقاء.\nsiete مع voi، sono مع io أو loro، avete مع voi ومن avere لا essere.",
        },
        {
          id: "it2-q6",
          question: "اختر التصريف الصحيح: Tu .......... un libro. (أنت تملك كتابًا)",
          options: ["ho", "hai", "ha", "abbiamo"],
          correctIndex: 1,
          explanation: "tu (أنتَ) مع avere تأخذ hai: Tu hai un libro.\nio ho، lui/lei ha، noi abbiamo — الجدول كله وحدة واحدة احفظه صوتيًا.",
        },
      ],
    },
  ],
};
