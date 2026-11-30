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

export const italianBookU12Dialogue: Lesson = {
  id: "italian-book-u1-2-dialogue",
  title: "الكتاب: Unità 1-2 — الحوارات والمفردات (المشاريع، المستقبل، الأبراج)",
  status: "مكتمل",
  review: [
    {
      heading: "Unità 1 — Vinceremo noi! (ص7-8): حوار المشاريع اللامنهجية",
      points: [
        "نتعلم في الوحدة: عمل مشاريع وتوقعات ووعود وافتراضات، والكلام عن الأبراج (segni zodiacali)، والمستقبل البسيط والمركب، ومعلومات عن المشاريع اللامنهجية في المدارس الإيطالية.",
        "المدرس في أول حصة يتكلم عن progetti extracurricolari (المشاريع اللامنهجية) التي ستنظمها المدرسة هذا العام: gemellaggio con una scuola straniera (توأمة مع مدرسة أجنبية)، educazione ambientale (تعليم بيئي مثل تنظيف غابة)، concorso musicale tra le scuole della città (مسابقة موسيقية بين مدارس المدينة).",
        "في المسابقة: ogni scuola sceglierà un gruppo musicale، وفي المباراة النهائية في مايو ogni gruppo canterà una canzone. = كل مدرسة تختار فرقة موسيقية، وفي النهائي كل فرقة تغني أغنية.",
        "Dino يقول إنه سيكون manager الفرقة، ويقول بثقة: «Vinceremo noi!» = سنفوز نحن! (مستقبل بسيط).",
        "عبارات من الحوار: Speriamo una di Parigi, ci vorrei tanto andare = نتمنى مدرسة من باريس، نفسي أروح. / Forte questo progetto! = المشروع ده جامد! / Mi piace! = عاجبني! / E come sarà? = وهيكون إزاي؟",
      ],
    },
    {
      heading: "Unità 1 — المستقبل: ماذا نقول به (Quando usiamo il futuro)",
      points: [
        "Fare progetti (خطط): Quest'anno parteciperemo a un concorso musicale. / Metterò dei soldi da parte per un nuovo cellulare.",
        "Fare previsioni (توقعات): Secondo me, stasera pioverà. / Diventerai un bravo avvocato!",
        "Fare ipotesi (افتراضات عن الحاضر): Che ore sono? — Saranno le 2. / È giovane, non avrà più di vent'anni.",
        "Fare promesse (وعود): Va bene, domani finirò tutto! / Hai ragione! Quest'anno studierò di più!",
        "Periodo ipotetico (جملة شرطية): Se domani farà bel tempo, andremo al mare. / Se la Roma continua così, vincerà il Campionato.",
        "الأفعال الشاذة: essere ⟵ sarò, sarai, sarà, saremo, sarete, saranno. avere ⟵ avrò, avrai, avrà, avremo, avrete, avranno. fare ⟵ farò, farai, farà, faremo, farete, faranno.",
      ],
    },
    {
      heading: "Unità 2 — Saremo tutti delle stelle! (ص13-14): الحوار والمستقبل المركب",
      points: [
        "الموضوع: الأصدقاء يقررون أي مشروع يختارون (ecologia, arte, gemellaggio o musica) ويفكرون في تكوين فرقة: Vogliamo formare questo gruppo musicale o no? Dai, sarà molto divertente!",
        "في الحوار يُقال إن Giulia brava con la chitarra وتُسأل Alessia عن la batteria. وفي الرد: So leggere le note e suonare un po' la chitarra, tutto qui. Ma il basso non è tanto difficile. = أعرف قراءة النوتة وأعزف جيتار شوية بس، لكن الباص مش صعب.",
        "Secondo me la cosa più difficile è cantare bene. Chi ci vuole provare? = أصعب حاجة الغناء الكويس، مين يحب يجرب؟",
        "Dino: «Quando il concorso sarà finito, saremo tutti delle stelle!» = لما المسابقة تخلص هنكون كلنا نجوم! وهذا مثال للمستقبل المركب (futuro composto).",
        "Dino يؤمن بالأبراج: Secondo l'oroscopo, questo è il mio anno fortunato! = حسب الأبراج دي سنتي المحظوظة!",
        "المستقبل المركب: avrò/avrai/avrà أو sarò/sarai/sarà + participio. الاستخدام: Dopo che avrò finito la scuola (1° فعل مستقبلي)، farò un viaggio (2° فعل مستقبلي). ويأتي بعد: dopo che، (non) appena، quando.",
        "مثال: Tornerò dopo che avrò finito.",
      ],
    },
    {
      heading: "الأبراج (L'oroscopo) والشخصية",
      points: [
        "الأبراج بالإيطالية: Ariete (الحمل)، Toro (الثور)، Gemelli (الجوزاء)، Cancro (السرطان)، Leone (الأسد)، Vergine (العذراء)، Bilancia (الميزان)، Scorpione (العقرب)، Sagittario (القوس)، Capricorno (الجدي)، Acquario (الدلو)، Pesci (الحوت).",
        "عبارات لطلب التأكيد: Ma veramente...? / Ma sul serio...? / È vero che...? / Davvero...? / Ma dai!",
        "عبارات للتأكيد: Ma certo che... / Scherzi? / Chiaro! / Ti giuro... / Dico sul serio...",
        "من نص الكتاب (L'astrologia): حوالي 40% من الإيطاليين يعطون الأبراج بعض الثقة، والكثير يقرأون الأبراج أحيانًا في المجلات والمواقع والمدونات. وتوقعات الأبراج ليس لها أساس علمي، والأبراج المذكورة قائمة على علم التنجيم عند البابليين، وهناك أيضًا الصيني والسلتي والمايا.",
        "المشاريع اللامنهجية (P.O.F.): مشاريع تقترحها كل مدرسة إيطالية كل عام ويختار منها الطلاب ما يفضلون، مثل: Il teatro a scuola، Pianoforte، Danza sportiva، Attività sportive، Educazione stradale، Laboratorio musicale.",
      ],
    },
  ],
  quiz: mk("itd12", [
    ["«progetti extracurricolari» تعني:", ["مشاريع لا منهجية (خارج المنهج)", "امتحانات نهائية", "رحلات سياحية", "واجبات منزلية"], 0, "المدرس يتكلم في أول حصة عن المشاريع اللامنهجية التي ستنظمها المدرسة."],
    ["«gemellaggio» تعني:", ["توأمة مع مدرسة أخرى", "مسابقة غناء", "تنظيف غابة", "مباراة كرة"], 0, "gemellaggio con una scuola straniera = توأمة مع مدرسة أجنبية."],
    ["«concorso musicale» تعني:", ["مسابقة موسيقية", "حفلة عائلية", "درس جيتار", "معرض فني"], 0, "ogni scuola sceglierà un gruppo musicale = كل مدرسة تختار فرقة."],
    ["في الحوار، ما دور Dino في الفرقة بحسب كلامه؟", ["المدير (manager) للفرقة", "عازف الباص", "المدرس", "المغني الوحيد"], 0, "Dino: «Io? Ma io sarò il manager del gruppo!»"],
    ["«Vinceremo noi!» تعني:", ["سنفوز نحن!", "فزنا أمس", "لن نفوز", "هل فزتم؟"], 0, "vinceremo = مستقبل بسيط من vincere."],
    ["أي استخدام للمستقبل يمثله «Secondo me, stasera pioverà»؟", ["توقع (previsione)", "وعد", "افتراض", "خطة"], 0, "الكتاب يضع هذا المثال تحت Fare previsioni."],
    ["الجملة «Va bene, domani finirò tutto!» تعبّر عن:", ["وعد (promessa)", "توقع", "افتراض", "شرط"], 0, "من أمثلة الكتاب لـ Fare promesse."],
    ["الجملة «Che ore sono? — Saranno le 2» تعبّر عن:", ["افتراض (ipotesi)", "وعد", "خطة", "أمر"], 0, "المستقبل لافتراض شيء في الحاضر: ربما الساعة 2."],
    ["«Se domani farà bel tempo, andremo al mare» مثال على:", ["periodo ipotetico", "وعد", "ماضٍ", "أمر"], 0, "جملة شرطية بالمستقبل في الجزأين."],
    ["صرف essere مع noi في المستقبل:", ["saremo", "saremmo", "siamo", "eravamo"], 0, "جدول الكتاب: sarò, sarai, sarà, saremo, sarete, saranno."],
    ["صرف avere مع voi في المستقبل:", ["avrete", "avremo", "avranno", "avrai"], 0, "avrò, avrai, avrà, avremo, avrete, avranno."],
    ["صرف fare مع loro في المستقبل:", ["faranno", "farete", "faremo", "fanno"], 0, "farò, farai, farà, faremo, farete, faranno."],
    ["«Saremo tutti delle stelle» مثال على:", ["futuro composto", "passato prossimo", "imperfetto", "condizionale"], 0, "الجملة الكاملة: quando il concorso sarà finito, saremo tutti delle stelle. والمستقبل المركب = avere/essere في المستقبل + participio."],
    ["أي جملة صحيحة بالمستقبل المركب؟", ["Dopo che avrò finito la scuola, farò un viaggio", "Dopo che finirò la scuola avrò farò un viaggio", "Dopo che ho avrò finito", "Dopo che finito avrò"], 0, "مثال الكتاب بالضبط: الفعل الأول (avrò finito) يسبق الثاني (farò)."],
    ["«Leone» هو برج:", ["الأسد", "الأسد البحري", "العذراء", "الجدي"], 0, "Leone = الأسد، Vergine = العذراء، Capricorno = الجدي."],
    ["«Pesci» هو برج:", ["الحوت", "الجوزاء", "العقرب", "الميزان"], 0, "Pesci = الحوت (سمكتان)."],
    ["«Bilancia» هو برج:", ["الميزان", "القوس", "الحمل", "الدلو"], 0, "Bilancia = الميزان، Acquario = الدلو."],
    ["أي عبارة تستخدم لطلب تأكيد؟", ["Ma sul serio...?", "Chiaro!", "Ti giuro...", "Ma certo che..."], 0, "طلب التأكيد: Ma veramente? / Ma sul serio? / È vero che? / Davvero? / Ma dai! والباقي للتأكيد."],
    ["أي عبارة تستخدم للتأكيد؟", ["Scherzi?", "Davvero...?", "È vero che...?", "Ma veramente...?"], 0, "عبارات التأكيد في الكتاب: Ma certo che / Scherzi? / Chiaro! / Ti giuro / Dico sul serio. (والباقي طلب تأكيد)."],
  ]),
};

export const italianBookU34Dialogue: Lesson = {
  id: "italian-book-u3-4-dialogue",
  title: "الكتاب: Unità 3-4 — الحوارات والمفردات (البيئة والمساعدة والمشاعر)",
  status: "مكتمل",
  review: [
    {
      heading: "Unità 3 — Le prove dove le facciamo? (ص21-22)",
      points: [
        "نتعلم في الوحدة: التعبير عن الفرح والأسف والضيق، وعرض المساعدة وقبولها ورفضها، والكلام عن مشاكل البيئة، والضمائر المباشرة والأداة ne.",
        "الأصدقاء قرروا المشاركة في المسابقة، والخطوة القادمة اختيار أغنية أو اثنتين ثم بدء البروفات (prove): Le prove dove le facciamo?",
        "Dino يقترح بيت أهله الريفي (casa di campagna) قرب Sesto Fiorentino: così non daremo fastidio a nessuno! = كده مش هنضايق حد!",
        "في البيت كيبورد قديم (tastiera) لوالد Dino، كان يعزف عليه في شبابه. Dino يقول: non sono molto portato (مش موهوب أوي)، ويرد عليه صديقه مازحًا: «per la tastiera... quella del computer!»",
        "Dino سيحاول إقناع والده: Lo devo ancora convincere. وهو واثق أنه لن يكون صعبًا. وطلب الوسيلة: Come ci andiamo?",
        "تعبيرات من الحوار: Mica possiamo farle a scuola = مش هينفع نعملها في المدرسة. / Potevamo contare su di te! = نقدر نعتمد عليك! / A volte hai delle illuminazioni = أحيانًا بتبقى عندك أفكار عبقرية. / in mezzo al verde = وسط الخضرة.",
      ],
    },
    {
      heading: "الضمائر المباشرة (pronomi diretti): الأمثلة",
      points: [
        "mi (me)، ti (te)، lo (him/it مذكر)، la (her/it مؤنث)، La (Lei)، ci (noi)، vi (voi)، li (loro مذكر)، le (loro مؤنث).",
        "Mi salutano sempre = يسلمون علي دائمًا. / Ti ascolto con attenzione. / Lo incontro ogni mattina (Marco). / La suonava da giovane (la tastiera). / La ringrazio, signore. / Ci conosce bene. / Vi prego di venire. / Li chiamo adesso. / Le leggo spesso (le riviste).",
        "Sai che abito in campagna? — Sì, lo so. / Per anni suonavo il pianoforte. — Davvero? Non lo sapevo. (lo so، lo sapevo، lo saprò).",
      ],
    },
    {
      heading: "B: Che bello! — الفرح والأسف",
      points: [
        "للتعبير عن الفرح (esprimere gioia): Che bella idea! / Che bella sorpresa! / Che fortuna!",
        "للتعبير عن الأسف والضيق (rammarico, disappunto): Peccato! / Che brutta notizia!",
        "أفكار تنفع للبيئة (من الكتاب): riciclaggio (إعادة التدوير)، lampadine led (لمبات ليد)، uso dei mezzi pubblici (المواصلات العامة)، risparmio di acqua (توفير المياه)، protezione delle foreste (حماية الغابات)، uso della bici (الدراجة)، energia eolica (طاقة الرياح)، energia solare (الطاقة الشمسية)، auto elettriche (سيارات كهربائية).",
      ],
    },
    {
      heading: "Unità 4 — L'ho sentita! (ص27-30)",
      points: [
        "الضمائر المباشرة في الأزمنة المركبة تتفق مع المفعول: quel ragazzo ⟵ l'ho conosciuto. quella ragazza ⟵ l'ho vista. quei ragazzi ⟵ li ho incontrati. quelle ragazze ⟵ le ho invitate.",
        "الأداة ne: Quanti sms ricevi al giorno? — Ne ricevo tanti. وفي الحوار: «Ma ne esiste una?» (أغنية عن البيئة) و«Io ne conosco una...».",
        "عرض المساعدة (Ti posso aiutare?): Ti posso aiutare? / La posso aiutare? / Vuoi una mano? / Posso fare qualcosa?",
        "قبول المساعدة: Volentieri! / Grazie, molto gentile. ورفضها: No, grazie! / Grazie, ma credo di poter fare da sola. ومن العبارات: Purtroppo non puoi aiutarmi.",
        "المساعدة مع modali: ضمير المفعول قبل الفعل أو يلتصق بالمصدر: Ti posso aiutare? = Posso aiutarti? / La posso aiutare? = Posso aiutarla?",
      ],
    },
    {
      heading: "C: La Terra è in pericolo! — معلومات بيئية",
      points: [
        "الاختبار (10 أسئلة) عن البيئة: إزالة الأشجار في الأمازون، إنتاج النفايات، إعادة تدوير علب الألومنيوم، لمبات الاستهلاك المنخفض، النفايات في البحر، الأنواع المنقرضة، تقليل استهلاك اللحوم، إعادة التدوير، تدوير الجرائد، ارتفاع مستوى البحار.",
        "بحسب سؤال الاختبار: نسبة من نفاياتنا قابلة لإعادة التدوير، لكننا نعيد تدوير 25% فقط منها.",
        "من نص Gli italiani e l'ambiente: Il Parco Nazionale dello Stelvio، على جبال الألب، هو أكبر حديقة وطنية في إيطاليا، والحدائق الوطنية تغطي اليوم أكثر من 10% من أراضي إيطاليا. Agriturismo = قضاء إجازة عند مزرعة، ويوجد أكثر من 10000 agriturismo في إيطاليا. من المنظمات البيئية: Legambiente وGreenpeace Italia وWWF Italia.",
      ],
    },
  ],
  quiz: mk("itd34", [
    ["«Le prove dove le facciamo?» تسأل عن:", ["مكان إجراء البروفات", "ثمن التذاكر", "موعد الامتحان", "اسم الأغنية"], 0, "prove = بروفات، والصحاب يفكرون أين يتمرنون."],
    ["لماذا يقترح Dino بيت أهله الريفي؟", ["حتى لا يزعجوا أحدًا", "لأنه قريب من المدرسة", "لأن فيه ملعب", "لأنه أرخص فندق"], 0, "Lì non daremo fastidio a nessuno!"],
    ["«la tastiera» هي:", ["الكيبورد (آلة موسيقية)", "الجيتار", "الطبلة", "الكمان"], 0, "tastiera = كيبورد، والمزحة: quella del computer."],
    ["«Peccato!» تعبّر عن:", ["الأسف", "الفرح", "الدهشة السعيدة", "الموافقة"], 0, "الأسف: Peccato! / Che brutta notizia!"],
    ["«Che fortuna!» تعبّر عن:", ["الفرح", "الأسف", "الضيق", "الرفض"], 0, "الفرح: Che bella idea! / Che bella sorpresa! / Che fortuna!"],
    ["«Che brutta notizia!» تعبّر عن:", ["الأسف أو الضيق", "الفرح", "الموافقة", "الاعتذار"], 0, "من قائمة rammarico/disappunto."],
    ["«Mi salutano sempre»: الضمير mi يحل محل:", ["أنا", "هو", "هم", "نحن"], 0, "جدول الضمائر: mi = (salutano me)."],
    ["«La suonava da giovane» (la tastiera): الضمير la يعود على:", ["الكيبورد", "Dino", "الأب", "المدرسة"], 0, "la = ضمير مفعول مؤنث، ويعود على la tastiera."],
    ["«Li chiamo adesso» = «chiamo ...»:", ["loro (مذكر)", "le ragazze", "me", "te"], 0, "li = loro مذكر، وle = loro مؤنث."],
    ["«Sai che abito in campagna?» — «Sì, ______.»", ["lo so", "lo sapevo", "lo saprò", "non lo sapevo"], 0, "لأنه الحاضر: lo so."],
    ["«Non ______ sapevo» (لم أكن أعرف).", ["lo", "la", "li", "ti"], 0, "Davvero? Non lo sapevo. (من الكتاب)"],
    ["حوّل: «quella ragazza» + vedere في passato prossimo:", ["L'ho vista", "L'ho visto", "La ho visto", "Le ho viste"], 0, "الضمير المفرد المؤنث يتحول إلى l' ويتفق participio: vista."],
    ["حوّل: «quei ragazzi» + incontrare في passato prossimo:", ["Li ho incontrati", "Lo ho incontrati", "Li ho incontrato", "Le ho incontrati"], 0, "الجمع المذكر: li + participio بصيغة الجمع المذكر."],
    ["حوّل: «quelle ragazze» + invitare في passato prossimo:", ["Le ho invitate", "Li ho invitate", "Le ho invitati", "La ho invitate"], 0, "جمع مؤنث: le ho invitate."],
    ["«Quanti sms ricevi al giorno?» — «______ ricevo tanti.»", ["Ne", "Lo", "La", "Li"], 0, "الأداة ne للدلالة على الكمية."],
    ["أي عبارة لعرض المساعدة؟", ["Vuoi una mano?", "Purtroppo non puoi aiutarmi", "Grazie, molto gentile", "Volentieri!"], 0, "العرض: Ti posso aiutare? / La posso aiutare? / Vuoi una mano? / Posso fare qualcosa?"],
    ["أي عبارة لقبول المساعدة؟", ["Volentieri!", "Vuoi una mano?", "La posso aiutare?", "Posso fare qualcosa?"], 0, "القبول: Volentieri! / Grazie, molto gentile."],
    ["«Ti posso aiutare?» تساوي:", ["Posso aiutarti?", "Posso ti aiutare?", "Aiutare ti posso?", "Ti aiutare posso?"], 0, "الضمير قبل modale أو بعد المصدر."],
    ["«energia solare» تعني:", ["الطاقة الشمسية", "طاقة الرياح", "السيارات الكهربائية", "إعادة التدوير"], 0, "eolica = رياح، solare = شمسية."],
    ["«riciclaggio» تعني:", ["إعادة التدوير", "التلوث", "المواصلات", "الغابة"], 0, "riciclaggio = إعادة التدوير."],
    ["«agriturismo» يعني:", ["قضاء إجازة في مزرعة", "رحلة بحرية", "مخيم جبلي", "معرض زراعي"], 0, "من نص Gli italiani e l'ambiente: passare una vacanza presso un'azienda agricola."],
  ]),
};
