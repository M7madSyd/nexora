// الإيطالي: حوارات ومفردات Unità 5 و6 من كتاب الوزارة 3ث ترم 1 (ص35-46 من الكتاب): التسوق، الملابس، الألوان، المقاسات، الأسعار.
// الترجمة العربية من تأليفنا، والعبارات الإيطالية من نص الكتاب.
import type { Lesson } from "./types";

type Q = [string, string[], number, string];
const mk = (prefix: string, qs: Q[]) =>
  qs.map(([question, options, correctIndex, explanation], i) => {
    const n = options.length;
    const target = (i * 3 + 1) % n;
    const opts = options.slice();
    const [right] = opts.splice(correctIndex, 1);
    opts.splice(target, 0, right);
    return { id: `${prefix}-q${i + 1}`, question, options: opts, correctIndex: target, explanation };
  });

export const italianBookU5Dialogue: Lesson = {
  id: "italian-book-u5-dialogue",
  title: "الكتاب: Unità 5 — Facciamo spese (الحوار والمفردات)",
  status: "مكتمل",
  review: [
    {
      heading: "ماذا نتعلم في الوحدة (in questa unità)",
      points: [
        "نتعلم الكلام عن التسوق والمحلات، وطلب الرأي والتعبير عنه، والكلام عن الألوان والملابس، وتحديد موعد.",
        "نتعلم الأفعال المنعكسة والمتبادلة في المضارع و passato prossimo، والأفعال المنعكسة مع الأفعال المساعدة (modali).",
        "نعرف معلومات عن الشباب الإيطالي والموضة والماركات والمصممين الإيطاليين المشهورين.",
      ],
    },
    {
      heading: "حوار A: Dai, ci divertiremo! (ص36) — أهم العبارات",
      points: [
        "الموضوع: ثلاث صديقات (Alessia وGiulia وChiara) يتفقن على الذهاب إلى مركز تجاري (centro commerciale) للتسوق في اليوم التالي.",
        "Ragazze, che ne dite di andare a fare spese domani? = يا بنات، إيه رأيكم نروح نتسوق بكرة؟",
        "Vorrei svegliarmi tardi domattina. Mi sento un po' stanca. = عايزة أصحى متأخر بكرة الصبح، حاسة بتعب شوية.",
        "Possiamo incontrarci verso le 10.30, così ti svegli anche alle 9.30 se vuoi. = نتقابل حوالي 10:30، فتصحي 9:30 لو عايزة.",
        "Dai, ci divertiremo! = يلا، هنتبسط! — Io ci sto. = أنا موافقة.",
        "Al nuovo centro commerciale... quello che si trova dietro il Duomo. = في المركز التجاري الجديد... اللي ورا الدومو.",
        "Bene, mi avete convinta. = تمام، أقنعتوني. — Ma tu vuoi comprare qualcosa in particolare? = بس إنت عايزة تشتري حاجة معينة؟ — Veramente sì, un paio di scarpe. = فعلًا أيوه، جزمة.",
        "Ci vestiamo tutti allo stesso modo? = نلبس كلنا بنفس الطريقة؟ — Siamo una rock band, possiamo vestirci tutti di nero, no? = إحنا فرقة روك، نلبس كلنا أسود، مش كده؟",
        "Il nero non mi piace proprio. Perché non tutti di bianco? Magari jeans blu e magliette bianche con sopra il nome del nostro gruppo! = الأسود مش بيعجبني. إيه رأيكم كلنا أبيض؟ جينز أزرق وتيشيرتات بيضا عليها اسم الفرقة!",
        "Troviamo un colore che piace a tutti. = نلاقي لون يعجب الكل. — Ci diamo appuntamento alle 11 e mezza? = نتقابل 11:30؟ — Alle 10 e mezza!!! = 10:30!!!",
        "ملحوظة: في الحوار فعل أمر/دعوة بـ «Dai» = يلا، و«Boh» = مش عارف، و«A proposito» = بالمناسبة.",
      ],
    },
    {
      heading: "طلب الرأي والتعبير عنه (B: Che ne pensi?)",
      points: [
        "لطلب الرأي (Chiedere un parere): Che ne pensi? / Che ne dici? (بصيغة الجمع: Che ne dite?) / Cosa ne pensi di...?",
        "للتعبير عن الرأي (Esprimere un parere): La trovo molto... / Secondo me, è... / Penso che sia... / Credo che sia...",
        "مثال: Che ne pensi di questa giacca? — Secondo me è molto elegante!",
      ],
    },
    {
      heading: "الملابس والألوان (C: Capi di abbigliamento)",
      points: [
        "jeans = جينز، camicia = قميص، giacca = جاكيت، gonna = تنورة، maglietta = تيشيرت، giubbotto = جاكيت (سترة)، pantaloni = بنطلون، scarpe = أحذية، tuta da ginnastica = بدلة رياضية، borsa = شنطة، felpa = سويت شيرت، occhiali da sole = نظارة شمس.",
        "الألوان: rosa = وردي، azzurro = أزرق فاتح، marrone = بني، rosso = أحمر، verde = أخضر، grigio = رمادي، وأيضًا blu = أزرق، nero = أسود، bianco = أبيض، giallo = أصفر.",
        "مثال من الكتاب: La gonna verde va bene con la camicetta rossa. = التنورة الخضراء تناسب البلوزة الحمراء.",
      ],
    },
    {
      heading: "الأفعال المنعكسة والمتبادلة (ص37-38)",
      points: [
        "svegliarsi: io mi sveglio، tu ti svegli، lui/lei/Lei si sveglia، noi ci svegliamo، voi vi svegliate، loro si svegliano.",
        "الفرق: Anna sveglia sua sorella (توقظ أختها) و Anna si sveglia (تستيقظ هي).",
        "الأفعال المتبادلة: Io ti vedo spesso, tu mi vedi spesso = Ci vediamo spesso. / Tu la ami, lei ti ama = Vi amate molto. / Piero guarda Lisa, Lisa guarda Piero = Piero e Lisa si guardano.",
        "أمثلة من الكتاب: Luca e Antonio si divertono da morire! / Noi in questa classe ci troviamo molto bene. / La mia mamma si veste sempre in fretta.",
      ],
    },
  ],
  quiz: mk("itd5", [
    ["«Ragazze, che ne dite di andare a fare spese domani?» معناها:", ["يا بنات، إيه رأيكم نتسوق بكرة؟", "يا بنات، أنا مش هتسوق بكرة", "يا بنات، متى المحل يفتح؟", "يا بنات، هنذاكر بكرة"], 0, "che ne dite di... = إيه رأيكم في... وfare spese = التسوق."],
    ["أي عبارة تستخدم لطلب الرأي؟", ["Che ne pensi?", "Secondo me", "Credo che sia", "La trovo molto"], 0, "طلب الرأي: Che ne pensi? / Cosa ne pensi di...?. والباقي لإبداء الرأي."],
    ["أي عبارة تستخدم للتعبير عن الرأي؟", ["Secondo me, è bellissimo", "Che ne dici?", "Cosa ne pensi di...?", "Che ne pensate?"], 0, "الرأي: Secondo me / Penso che sia / Credo che sia / La trovo molto."],
    ["«Io ci sto» تعني:", ["أنا موافقة", "أنا هناك", "أنا واقفة", "أنا مش موافقة"], 0, "عبارة من حوار الكتاب بمعنى الموافقة على الخطة."],
    ["ماذا تعني «un paio di scarpe»؟", ["جزمة (زوج أحذية)", "شنطة", "نظارة", "جاكيت"], 0, "scarpe = أحذية، un paio di = زوج من."],
    ["«camicia» تعني:", ["قميص", "تنورة", "بنطلون", "شنطة"], 0, "camicia = قميص، gonna = تنورة، pantaloni = بنطلون، borsa = شنطة."],
    ["«gonna» تعني:", ["تنورة", "قميص", "جاكيت", "بدلة رياضية"], 0, "gonna = تنورة."],
    ["«occhiali da sole» تعني:", ["نظارة شمس", "قبعة", "جوارب", "حزام"], 0, "occhiali = نظارة، sole = شمس."],
    ["«tuta da ginnastica» تعني:", ["بدلة رياضية", "فستان", "معطف", "حذاء"], 0, "tuta da ginnastica = بدلة رياضية (من قائمة الملابس في الكتاب)."],
    ["اللون «giallo» هو:", ["أصفر", "أخضر", "رمادي", "بني"], 0, "giallo = أصفر، verde = أخضر، grigio = رمادي، marrone = بني."],
    ["اللون «azzurro» هو:", ["أزرق فاتح", "أحمر", "أسود", "وردي"], 0, "azzurro = أزرق فاتح، rosa = وردي، rosso = أحمر، nero = أسود."],
    ["أكمل: Io ______ sveglio molto presto.", ["mi", "ti", "si", "ci"], 0, "io ⟵ mi sveglio."],
    ["أكمل: Tu ______ svegli da solo?", ["ti", "mi", "si", "vi"], 0, "tu ⟵ ti svegli (من جدول الكتاب)."],
    ["أكمل: Loro ______ svegliano sempre alla stessa ora.", ["si", "ci", "vi", "ti"], 0, "loro ⟵ si svegliano."],
    ["أي جملة تعني «آنا تستيقظ» (هي نفسها)؟", ["Anna si sveglia", "Anna sveglia sua sorella", "Anna svegliano", "Anna si svegliano"], 0, "المنعكس si sveglia = تستيقظ هي. أما sveglia sua sorella فتعني توقظ أختها."],
    ["«Piero guarda Lisa, Lisa guarda Piero» تساوي:", ["Piero e Lisa si guardano", "Piero e Lisa si guarda", "Piero e Lisa ci guardiamo", "Piero e Lisa mi guardano"], 0, "الفعل المتبادل بين شخصين: si guardano (loro)."],
    ["«Io ti vedo spesso, tu mi vedi spesso» تساوي:", ["Ci vediamo spesso", "Vi vedete spesso", "Si vedono spesso", "Mi vedo spesso"], 0, "الفاعلان أنا وإنت ⟵ noi: ci vediamo."],
    ["أكمل: Luca e Antonio ______ divertono da morire!", ["si", "ci", "mi", "ti"], 0, "loro ⟵ si divertono (جملة من الكتاب)."],
  ]),
};

export const italianBookU6Shopping: Lesson = {
  id: "italian-book-u6-shopping",
  title: "الكتاب: Unità 6 — Che numero porti? (حوار المحل والمقاسات والأسعار)",
  status: "مكتمل",
  review: [
    {
      heading: "حوار A (ص41): في محل الأحذية والملابس",
      points: [
        "Ciao ragazze! Come vedete mi sono svegliata in tempo. = أهلًا يا بنات! زي ما بتشوفوا صحيت في الميعاد.",
        "Brava! Io invece mi sono alzata tardi e mi sono preparata in fretta. = برافو! أنا قمت متأخرة وجهزت نفسي بسرعة.",
        "Ho visto in vetrina un paio di scarpe sportive rosa. = شفت في الفترينة جزمة رياضية وردي.",
        "Buongiorno, posso aiutarvi? = صباح الخير، أقدر أساعدكم؟",
        "Che numero porti? — Il 36. = إنتِ مقاسك كام؟ — 36.",
        "Un attimo che cerco. Eccole. Prego... Vanno bene? = لحظة أدور. اتفضلي. مناسبين؟ — Sì, sono perfette. = أيوه، مثاليين.",
        "Quanto costano? = بكام؟ — Costano 59 euro, ma c'è un 15% di sconto, quindi... 50 e 15 centesimi... 50. = بـ 59 يورو بس فيه خصم 15%، يعني 50 يورو و15 سنت... 50.",
        "Questa maglietta c'è anche in blu? = التيشيرت ده موجود بالأزرق؟ — Sì, in nero, bianco e blu. Che taglia porti? = أيوه بالأسود والأبيض والأزرق. مقاسك إيه؟ — La small. = سمول.",
        "Puoi provare se vuoi. Il camerino è là in fondo. = تقدري تجربي لو عايزة. غرفة القياس في آخر المكان.",
        "Ragazze, com'è? — Ti sta proprio bene. = يا بنات، شكله إيه؟ — شكله حلو عليكي جدًا.",
        "Ok, la prendo. Costa 29, vero? — Sì, le magliette non hanno lo sconto. = تمام هاخده. بـ 29 صح؟ — أيوه، التيشيرتات مفيهاش خصم.",
        "Pagate insieme? — Eh... sì, ecco a lei. 79 euro, no? — Giusto... grazie. = تدفعوا مع بعض؟ — أيوه، اتفضل. 79 يورو، صح؟ — صح، شكرًا. (50 + 29 = 79).",
      ],
    },
    {
      heading: "B: Quanto costa? — عبارات الشراء (ص43)",
      points: [
        "السؤال عن السعر (Chiedere il prezzo): quant'è? / quanto viene? / quanto costa? / c'è lo sconto? (c'è uno sconto?)",
        "الكلام عن اللون: di che colore è? / c'è anche in blu? / lo preferisco nero.",
        "الكلام عن الرقم أو المقاس: che numero porta? (للأحذية) / che taglia è? (للملابس) / è un po' stretto! (ضيق شوية).",
        "إبداء الرأي: è molto elegante! (أنيق جدًا) / è di moda! أو è alla moda! (على الموضة) / è bellissimo! (جميل جدًا).",
        "numero = مقاس الأحذية، taglia = مقاس الملابس (small, medium, large...).",
      ],
    },
    {
      heading: "الأفعال المنعكسة في الأزمنة المركبة (passato prossimo)",
      points: [
        "الأفعال المنعكسة في الأزمنة المركبة تأخذ essere دائمًا ويتفق الـ participio مع الفاعل: Io mi sono preparato/a in tempo. Tu ti sei svegliata in ritardo? Giorgia si è sentita male. Noi ci siamo conosciuti/e ieri. Voi vi siete fermati/e a Piazza Navona? Loro due si sono incontrati/e stamattina.",
        "مثال من تدريب الكتاب: Ci vediamo molto spesso (anche ieri) ⟵ Ci siamo visti anche ieri.",
        "عبارة من الحوار: «ti sta proprio bene» = شكله حلو عليك.",
      ],
    },
    {
      heading: "الأفعال المنعكسة مع الأفعال المساعدة modali (ص43-44)",
      points: [
        "Mi devo fermare per un attimo = Devo fermarmi per un attimo.",
        "A che ora ti vuoi svegliare domani? = A che ora vuoi svegliarti domani?",
        "Ci possiamo vedere stasera? = Possiamo vederci stasera?",
        "الضمير يوضع قبل الفعل المساعد أو في آخر المصدر (كما في وحدة 1).",
      ],
    },
    {
      heading: "D و E: مستهلك التسوق، والمهارات",
      points: [
        "اختبار «Che consumatore sei?»: 10 أسئلة (تجرب الملابس قبل الشراء؟ بتستنى فترة التخفيضات saldi؟ السعر بالنسبة لك...؟). تحسب 3 نقاط للإجابات الزرقاء و2 للحمراء و1 للسوداء. النتيجة 10-16: التسوق مش أهم حاجة في حياتك، 17-24: مستهلك ناضج، 25-30: غالبًا shopaholic.",
        "saldi = فترة التخفيضات. 'Moda e giovani': إيطاليا مرادفة للموضة والـ «made in Italy» مقدّر ومصدّر في العالم كله، والإيطاليون يهتمون بالأناقة وينفقون كثيرًا على الملابس، رغم أن ليس الكل يقدر على شراء الملابس ذات الماركات الكبيرة (capi firmati).",
      ],
    },
  ],
  quiz: mk("itd6", [
    ["«Che numero porti?» يسأل عن:", ["مقاس الحذاء", "رقم التليفون", "عدد الأصدقاء", "الساعة"], 0, "numero = مقاس الأحذية، وtaglia = مقاس الملابس."],
    ["«Che taglia porti?» يسأل عن:", ["مقاس الملابس", "الثمن", "اللون", "الوقت"], 0, "taglia = مقاس الملابس (small, medium...)."],
    ["«Quanto costa?» تعني:", ["بكام؟", "فين؟", "إمتى؟", "مين؟"], 0, "قريبة منها: quant'è? / quanto viene?"],
    ["«c'è uno sconto?» تعني:", ["فيه خصم؟", "فيه مقاس؟", "فيه لون تاني؟", "فيه كاشير؟"], 0, "sconto = خصم."],
    ["«Questa maglietta c'è anche in blu?» تسأل عن:", ["اللون", "السعر", "المقاس", "الماركة"], 0, "c'è anche in blu? = موجود بالأزرق؟ (من عبارات الكتاب عن اللون)."],
    ["«camerino» هو:", ["غرفة القياس", "الكاشير", "المخزن", "الفترينة"], 0, "الموظفة تقول: Il camerino è là in fondo = غرفة القياس في آخر المكان."],
    ["الخصم 15% على جزمة سعرها 59 يورو يجعل سعرها حوالي:", ["50 يورو (50.15)", "44 يورو", "59 يورو", "70 يورو"], 0, "59 × 0.85 = 50.15 فتصبح 50 يورو تقريبًا كما في الحوار."],
    ["جزمة بـ 50 يورو بعد الخصم وتيشيرت بـ 29 يورو، فالمجموع:", ["79 يورو", "89 يورو", "69 يورو", "59 يورو"], 0, "50 + 29 = 79 كما في الحوار (التيشيرتات بدون خصم)."],
    ["لماذا لم يخفض سعر التيشيرت (29 يورو)؟", ["لأن التيشيرتات ليس عليها خصم", "لأنه رخيص جدًا فقط", "لأن البائعة نسيت", "لأن الدفع كاش"], 0, "الحوار: Sì, le magliette non hanno lo sconto."],
    ["أكمل: Ieri Giorgia si ______ sentita male.", ["è", "ha", "sono", "hai"], 0, "الأفعال المنعكسة تأخذ essere: si è sentita."],
    ["أكمل: Tu ti ______ svegliata in ritardo?", ["sei", "è", "sono", "ha"], 0, "tu ⟵ essere: ti sei svegliata."],
    ["أكمل: Noi ci ______ conosciuti ieri.", ["siamo", "siete", "sono", "abbiamo"], 0, "noi ⟵ essere: ci siamo conosciuti/e."],
    ["أكمل: Voi vi ______ fermati a Piazza Navona?", ["siete", "siamo", "sono", "avete"], 0, "voi ⟵ essere: vi siete fermati/e."],
    ["حوّل إلى passato prossimo: «Ci vediamo molto spesso» (anche ieri)", ["Ci siamo visti anche ieri", "Ci abbiamo visti anche ieri", "Ci vedevamo anche ieri", "Si siamo visti anche ieri"], 0, "مثال النموذج في تدريب الكتاب ص42."],
    ["«Possiamo vederci stasera?» تساوي:", ["Ci possiamo vedere stasera?", "Possiamo ci vedere stasera?", "Vederci possiamo stasera?", "Ci vedere possiamo stasera?"], 0, "الضمير قبل modale أو بعد المصدر."],
    ["«Mi devo fermare per un attimo» تساوي:", ["Devo fermarmi per un attimo", "Devo mi fermare per un attimo", "Fermarmi devo per un attimo", "Mi fermarmi devo"], 0, "الضمير يلتصق بآخر المصدر: fermarmi."],
    ["«Ti sta proprio bene» تقال عندما:", ["الملابس مناسبة وتبدو جميلة عليك", "الملابس ضيقة جدًا", "الملابس غالية", "الملابس غير موجودة"], 0, "عبارة مجاملة من حوار الكتاب."],
    ["«saldi» تعني:", ["فترة التخفيضات", "المقاسات", "الألوان", "الأحذية"], 0, "من اختبار Che consumatore sei? (هل تنتظر بقلق فترة الـ saldi؟)."],
    ["«capi firmati» تعني:", ["ملابس ماركات كبرى", "ملابس رياضية", "ملابس مستعملة", "ملابس أطفال"], 0, "من نص Moda e giovani: لا يقدر الجميع على شراء capi firmati dei grandi stilisti."],
  ]),
};
