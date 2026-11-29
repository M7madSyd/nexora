// دروس الإيطالي من كتاب الوزارة 3ث ترم 1 (Progetto italiano Junior) - قسم Grammatica: Unità 1 e 2 (ص83-85 من الكتاب).
import type { Lesson } from "./types";

type Q = [string, string[], number, string]; // سؤال، اختيارات، رقم الصح، شرح
// يضع الإجابة الصحيحة في مكان مختلف لكل سؤال (ترتيب ثابت وليس عشوائياً).
const mk = (prefix: string, qs: Q[]) =>
  qs.map(([question, options, correctIndex, explanation], i) => {
    const n = options.length;
    const target = (i * 3 + 1) % n;
    const opts = options.slice();
    const [right] = opts.splice(correctIndex, 1);
    opts.splice(target, 0, right);
    return { id: `${prefix}-q${i + 1}`, question, options: opts, correctIndex: target, explanation };
  });

export const italianBookU12: Lesson = {
  id: "italian-book-u1-2",
  title: "الكتاب: Unità 1-2 — Futuro semplice e composto",
  status: "مكتمل",
  review: [
    {
      heading: "Futuro semplice: التصريف المنتظم (الكتاب ص83)",
      points: [
        "-are و -ere لهما نفس النهايات: -ò, -ai, -à, -emo, -ete, -anno.",
        "mandare = manderò, manderai, manderà, manderemo, manderete, manderanno.",
        "scegliere = sceglierò, sceglierai, sceglierà, sceglieremo, sceglierete, sceglieranno.",
        "pulire (-ire) = pulirò, pulirai, pulirà, puliremo, pulirete, puliranno.",
        "-care و -gare تأخذ h: cercare = cercherò، spiegare = spiegherò، pagare = pagherò، dimenticare = dimenticherò.",
        "-ciare و -giare تفقد i: cominciare = comincerò، mangiare = mangerò.",
      ],
    },
    {
      heading: "الأفعال الشاذة في المستقبل (جدول الكتاب ص83)",
      points: [
        "essere = sarò، avere = avrò، stare = starò، dare = darò، fare = farò، andare = andrò.",
        "cadere = cadrò، dovere = dovrò، potere = potrò، sapere = saprò، vedere = vedrò، vivere = vivrò، volere = vorrò.",
        "rimanere = rimarrò، bere = berrò، porre = porrò، venire = verrò، tradurre = tradurrò، tenere = terrò، trarre = trarrò.",
      ],
    },
    {
      heading: "استخدامات Futuro semplice (ص83-84)",
      points: [
        "مشروع مستقبلي: I miei andranno in vacanza a settembre.",
        "توقع: Domenica non pioverà.",
        "افتراض: Che ora è? Sarà già mezzogiorno?",
        "وعد: Oggi non mangerò neppure un gelato!",
        "شك: Non credo che tornerete per le 5.",
        "أمر: Quando entrerà il preside saluterete tutti!",
        "جملة شرطية: Se suonerai anche tu nel nostro gruppo, avremo certamente un successone.",
      ],
    },
    {
      heading: "Futuro composto (ص84)",
      points: [
        "التكوين: essere أو avere في Futuro semplice + اسم المفعول (participio passato).",
        "يعبّر عن فعل مستقبلي يحدث قبل فعل مستقبلي آخر، ويأتي بعد: quando، dopo che، appena، non appena. مثال: Uscirete solo dopo che avrete finito i compiti.",
        "في اللغة المحكية كثيراً ما يحل Futuro semplice محل Futuro composto: Uscirete solo dopo che finirete i compiti.",
        "يعبّر أيضاً عن شك أو افتراض: Perché non avranno risposto al nostro invito? / Avranno perso anche questa volta il treno?",
        "مثال الكتاب (Unità 2): Quando il concorso sarà finito, saremo tutti delle stelle.",
      ],
    },
  ],
  quiz: mk("itb12", [
    ["أكمل بالـ Futuro semplice: Noi ______ (mandare) una mail a Dino.", ["manderemo", "mandaremo", "mandiamo", "manderanno"], 0, "mandare من -are ⟵ manderemo (noi). تتحول a إلى e قبل النهاية."],
    ["أكمل: Tu ______ (scegliere) il regalo.", ["sceglierai", "scegliarai", "sceglierà", "sceglieri"], 0, "scegliere (-ere) ⟵ sceglierai مع tu."],
    ["أكمل: Voi ______ (pulire) la stanza.", ["pulirete", "pulite", "puliremo", "puliranno"], 0, "pulire ⟵ pulirete مع voi."],
    ["Futuro semplice للفعل cercare مع io:", ["cercherò", "cercerò", "cercarò", "cerchirò"], 0, "-care تأخذ h للحفاظ على صوت الكاف: cercherò."],
    ["Futuro semplice للفعل mangiare مع noi:", ["mangeremo", "mangieremo", "mangiaremo", "mangiamo"], 0, "-giare تفقد i: mangerò, mangerai ... mangeremo."],
    ["Futuro semplice للفعل cominciare مع loro:", ["cominceranno", "comincieranno", "cominciaranno", "comincheranno"], 0, "-ciare تفقد i ⟵ cominceranno."],
    ["Futuro semplice للفعل spiegare مع lui:", ["spiegherà", "spiegarà", "spiegerà", "spiegià"], 0, "-gare تأخذ h ⟵ spiegherà."],
    ["Futuro semplice للفعل essere مع io:", ["sarò", "essò", "serò", "sono"], 0, "essere فعل شاذ ⟵ sarò."],
    ["Futuro semplice للفعل avere مع tu:", ["avrai", "averai", "avarai", "avevi"], 0, "avere ⟵ avrò, avrai, avrà ..."],
    ["Futuro semplice للفعل andare مع noi:", ["andremo", "anderemo", "andaremo", "andiamo"], 0, "andare ⟵ andrò ⟵ andremo."],
    ["Futuro semplice للفعل venire مع io:", ["verrò", "venirò", "vengherò", "vieno"], 0, "venire ⟵ verrò (شاذ، ص83)."],
    ["Futuro semplice للفعل bere مع io:", ["berrò", "berò", "bevrò", "beverò"], 0, "bere ⟵ berrò (شاذ، ص83)."],
    ["Futuro semplice للفعل volere مع loro:", ["vorranno", "voleranno", "vogliono", "vorrano"], 0, "volere ⟵ vorrò ⟵ vorranno (rr مزدوجة)."],
    ["Futuro semplice للفعل rimanere مع io:", ["rimarrò", "rimanerò", "rimango", "rimarò"], 0, "rimanere ⟵ rimarrò (شاذ، ص83)."],
    ["الجملة «Domenica non pioverà» تعبّر في الكتاب عن:", ["توقع (previsione)", "وعد", "أمر", "شك"], 0, "الكتاب يعطيها كمثال لـ previsione."],
    ["الجملة «Oggi non mangerò neppure un gelato!» تعبّر عن:", ["وعد (promessa)", "توقع", "افتراض", "أمر"], 0, "الكتاب يعطيها كمثال لـ promessa."],
    ["الجملة «Che ora è? Sarà già mezzogiorno?» تعبّر عن:", ["افتراض (ipotesi)", "وعد", "أمر", "مشروع"], 0, "Sarà هنا تعني ربما/لعله ⟵ ipotesi."],
    ["الجملة «Quando entrerà il preside saluterete tutti!» تعبّر عن:", ["أمر (ordine)", "وعد", "توقع", "شك"], 0, "الكتاب يعطيها كمثال لـ ordine."],
    ["كيف يتكوّن Futuro composto؟", ["essere/avere في Futuro semplice + participio passato", "essere/avere في المضارع + participio passato", "avere في الماضي + مصدر", "Futuro semplice + gerundio"], 0, "القاعدة (ص84): الفعل المساعد في Futuro semplice + اسم المفعول."],
    ["Futuro composto للفعل finire مع io (avere):", ["avrò finito", "ho finito", "finirò", "avevo finito"], 0, "avere ⟵ avrò + finito."],
    ["أكمل: Uscirete solo dopo che ______ i compiti.", ["avrete finito", "finivate", "avete finito", "avreste finito"], 0, "بعد dopo che نستخدم Futuro composto للفعل الأسبق. (في المحكية يجوز finirete)"],
    ["أكمل: Appena ______ la partita, andremo a mangiare qualcosa.", ["sarà finita", "ha finito", "era finita", "finisse"], 0, "فعل أسبق مع appena ⟵ sarà finita (مثال الكتاب)."],
    ["Futuro composto للفعل tornare مع lei:", ["sarà tornata", "avrà tornata", "è tornata", "tornerà"], 0, "tornare يأخذ essere ⟵ sarà tornata، ويتفق participio مع الفاعل."],
    ["«Perché non avranno risposto al nostro invito?» يعبّر عن:", ["شك/افتراض", "وعد", "أمر", "توقع جوي"], 0, "الكتاب (ص84): Futuro composto للتعبير عن شك أو افتراض."],
    ["بعد أي كلمات يأتي Futuro composto عادة؟", ["quando، dopo che، appena، non appena", "ma، perché، anche", "se، però", "mai، sempre"], 0, "الروابط الزمنية في قاعدة الكتاب ص84."],
  ]),
};

export const italianBookU34: Lesson = {
  id: "italian-book-u3-4",
  title: "الكتاب: Unità 3-4 — Pronomi diretti e il pronome ne",
  status: "مكتمل",
  review: [
    {
      heading: "Pronomi diretti (الكتاب ص85)",
      points: [
        "الضمير المباشر يحل محل المفعول به المباشر (غير المسبوق بحرف جر): Leggo il giornale = Lo leggo.",
        "الشكل الخفيف (atona): mi, ti, lo, la, La, ci, vi, li, le. يأتي دائماً قبل الفعل: Carlo mi saluta.",
        "الشكل الثقيل (tonica): me, te, lui, lei, Lei, noi, voi. يأتي دائماً بعد الفعل: Carlo saluta me.",
        "في الصيغة المهذبة نستخدم دائماً الغائب المفرد La/Lei: Signora, La posso aiutare?",
        "للتأكيد نستخدم المفعول والضمير معاً: La canzone la canteremo benissimo!",
        "lo مع sapere قد يحل محل جملة كاملة: A che ora comincia la partita? — Non lo so.",
      ],
    },
    {
      heading: "Pronomi diretti nei tempi composti (ص86)",
      points: [
        "في passato prossimo وكل الأزمنة المركبة، الاتفاق مع participio passato إجباري مع lo, la, li, le: L'ho comprata. / Li abbiamo incontrati. / Le ho messe.",
        "الاتفاق اختياري مع mi, ti, ci, vi: Mi ha accompagnato/a mia madre.",
        "lo و la يأخذان apostrophe قبل avere وقبل الفعل الذي يبدأ بحرف علة: L'ho presa io.",
      ],
    },
    {
      heading: "Il pronome partitivo ne (ص86)",
      points: [
        "ne يعبّر عن جزء من كل: La bevi tutta l'aranciata? — No, ne bevo solo un bicchiere.",
        "lo, la, li, le تعبّر عن الكل: Sì, la bevo tutta.",
        "في الأزمنة المركبة اتفاق participio مع ne إجباري: ne ho già bevuti due. / ne ho mangiate due fette. / ne ho comprati due chili.",
      ],
    },
    {
      heading: "Pronomi diretti مع الأفعال المساعدة (modali) (ص86)",
      points: [
        "مع potere, volere, dovere وأفعال مثل cominciare a, finire di, sapere, stare per + مصدر: يأتي الضمير قبل الفعل أو بعد المصدر.",
        "Questa gonna è troppo cara, non la posso comprare. = non posso comprarla.",
      ],
    },
  ],
  quiz: mk("itb34", [
    ["أي ضمير مباشر يحل محل: «Leggo il giornale»؟", ["Lo leggo.", "La leggo.", "Li leggo.", "Gli leggo."], 0, "il giornale مذكر مفرد ⟵ lo."],
    ["استبدل الاسم بضمير: «Mangio la mela.»", ["La mangio.", "Lo mangio.", "Le mangio.", "Li mangio."], 0, "la mela مؤنث مفرد ⟵ la."],
    ["استبدل: «Vedo Paolo e Dino.»", ["Li vedo.", "Le vedo.", "Lo vedo.", "Gli vedo."], 0, "مذكر جمع ⟵ li."],
    ["استبدل: «Compro le scarpe.»", ["Le compro.", "Li compro.", "La compro.", "Lo compro."], 0, "مؤنث جمع ⟵ le."],
    ["الضمير المباشر الخفيف (atona) يأتي:", ["قبل الفعل", "بعد الفعل دائماً", "في نهاية الجملة", "بعد الفاعل فقط"], 0, "الكتاب ص85: الشكل الخفيف قبل الفعل."],
    ["أي جملة تستخدم الشكل الثقيل (tonica)؟", ["Carlo saluta me.", "Carlo mi saluta.", "Carlo lo saluta.", "Carlo ci saluta."], 0, "الشكل الثقيل يأتي بعد الفعل: saluta me."],
    ["أي ضمائر من الشكل الخفيف؟", ["mi, ti, lo, la, ci, vi, li, le", "me, te, lui, lei, noi, voi", "io, tu, lui, lei", "mio, tuo, suo"], 0, "جدول الكتاب ص85."],
    ["في الصيغة المهذبة نقول: «Signora, ______ posso aiutare?»", ["La", "Ti", "Le", "Lo"], 0, "الصيغة المهذبة تستخدم La/Lei (الغائب المفرد)."],
    ["— A che ora comincia la partita? — Non ______ so.", ["lo", "la", "li", "ne"], 0, "lo مع sapere يحل محل الجملة كلها."],
    ["— Hai visto l'ultimo film di Moretti? — Sì, ______ visto.", ["l'ho", "lo ha", "la ho", "li ho"], 0, "lo يأخذ apostrophe قبل ho ⟵ l'ho visto."],
    ["— Dove hai comprato questa camicetta? — ______ comprata a Roma.", ["L'ho", "Lo ho", "Le ho", "Li ho"], 0, "la + ho ⟵ l'ho comprata، والاتفاق إجباري."],
    ["— Avete visto Dino e Paolo? — Sì, ______ abbiamo incontrati.", ["li", "le", "lo", "gli"], 0, "مذكر جمع ⟵ li abbiamo incontrati."],
    ["— Hai visto le mie chiavi? — Sì, ______ ho messe nell'ingresso.", ["le", "li", "la", "lo"], 0, "chiavi مؤنث جمع ⟵ le ho messe."],
    ["الاتفاق مع participio إجباري مع أي ضمائر؟", ["lo, la, li, le", "mi, ti, ci, vi", "me, te", "لا يوجد اتفاق"], 0, "الكتاب ص86."],
    ["الاتفاق مع participio مع mi, ti, ci, vi هو:", ["اختياري", "إجباري", "ممنوع", "للمذكر فقط"], 0, "مثال: Mi ha accompagnato/a mia madre."],
    ["الضمير ne يعبّر عن:", ["جزء من كل", "الكل", "الفاعل", "المكان فقط"], 0, "ne = partitivo."],
    ["— La bevi tutta l'aranciata? — No, ______ bevo solo un bicchiere.", ["ne", "la", "lo", "li"], 0, "جزء (bicchiere) ⟵ ne."],
    ["— La bevi tutta l'aranciata? — Sì, ______ bevo tutta.", ["la", "ne", "le", "li"], 0, "الكل ⟵ la."],
    ["— Hai mangiato tu i cioccolatini? — Sì, ______ ho mangiati io.", ["li", "ne", "le", "lo"], 0, "كل الشوكولاتات ⟵ li ho mangiati."],
    ["— Vuoi un caffè? — No, grazie, ______ ho già bevuti due.", ["ne", "li", "lo", "le"], 0, "ne + participio متفق مع الكمية: bevuti."],
    ["أكمل: La torta era buonissima, ne ho mangiat___ due fette.", ["e", "o", "a", "i"], 0, "الاتفاق مع ne إجباري، fette مؤنث جمع ⟵ mangiate."],
    ["— Hai comprato le mele? — Sì, ne ho comprat___ due chili.", ["i", "e", "o", "a"], 0, "chili مذكر جمع ⟵ comprati."],
    ["أي جملة صحيحة مع verbo modale؟", ["Non la posso comprare. / Non posso comprarla.", "Non posso la comprare.", "La non posso comprare.", "Non posso comprare la."], 0, "الضمير قبل الفعل المساعد أو بعد المصدر (ص86)."],
    ["Queste scarpe sono troppo care, non ______ posso comprare.", ["le", "li", "la", "lo"], 0, "scarpe مؤنث جمع ⟵ le. (أو: non posso comprarle)"],
    ["أي من التالي يضع الضمير بعد المصدر؟", ["Non posso comprarla.", "Non la posso comprare.", "La non comprare posso.", "Non posso la comprare."], 0, "الصيغة الثانية المسموحة: بعد المصدر وملتصق به."],
  ]),
};

export const italianBookU56: Lesson = {
  id: "italian-book-u5-6",
  title: "الكتاب: Unità 5-6 — Verbi riflessivi e reciproci",
  status: "مكتمل",
  review: [
    {
      heading: "Verbi riflessivi al presente (الكتاب ص87)",
      points: [
        "الفعل المنعكس: الفاعل والمفعول نفس الشخص: Maria si lava = Maria lava se stessa.",
        "نصرّفه كباقي الأفعال ونضع الضمير المنعكس قبله: mi, ti, si, ci, vi, si.",
        "الضمير يأتي بعد الفعل فقط مع الأمر المباشر والمصدر والجيروند واسم المفعول.",
        "alzarsi: mi alzo, ti alzi, si alza, ci alziamo, vi alzate, si alzano.",
        "vedersi: mi vedo, ti vedi, si vede, ci vediamo, vi vedete, si vedono.",
        "divertirsi: mi diverto, ti diverti, si diverte, ci divertiamo, vi divertite, si divertono.",
      ],
    },
    {
      heading: "Verbi reciproci",
      points: [
        "تصف فعلاً متبادلاً بين شخصين أو أكثر: Andrea e Alessia si amano = Andrea ama Alessia e Alessia ama Andrea.",
      ],
    },
    {
      heading: "الأزمنة المركبة (ص87)",
      points: [
        "مع الأفعال المنعكسة نستخدم دائماً essere كفعل مساعد، ويكون الاتفاق مع participio دائماً.",
        "Ieri, Paolo si è alzato tardi. / Chiara si è alzata tardi. / Paolo e Chiara si sono alzati tardi. / Chiara e Giulia si sono alzate tardi.",
      ],
    },
    {
      heading: "المنعكسة مع الأفعال المساعدة (modali)",
      points: [
        "مع potere, volere, dovere وcominciare a, finire di, sapere, stare per: الضمير قبل الفعل أو بعد المصدر: Domani mi devo svegliare presto. = Domani devo svegliarmi presto.",
        "في الأزمنة المركبة: essere إذا سبق الضمير الفعل المساعد، و avere إذا لحق الضمير المصدر: Non mi sono potuto svegliare alle 8. / Non ho potuto svegliarmi alle 8.",
      ],
    },
  ],
  quiz: mk("itb56", [
    ["Maria si lava = ", ["Maria lava se stessa.", "Maria lava Paolo.", "Maria lava la macchina.", "Maria e Paolo si lavano a vicenda."], 0, "الفعل المنعكس: الفاعل هو المفعول."],
    ["أكمل: Io ______ alzo presto.", ["mi", "ti", "si", "ci"], 0, "alzarsi مع io ⟵ mi alzo."],
    ["أكمل: Tu ______ vedi con Paolo?", ["ti", "mi", "si", "vi"], 0, "vedersi مع tu ⟵ ti vedi."],
    ["أكمل: Lui ______ diverte.", ["si", "mi", "ti", "vi"], 0, "divertirsi مع lui ⟵ si diverte."],
    ["أكمل: Noi ______ alziamo alle sette.", ["ci", "mi", "si", "vi"], 0, "noi ⟵ ci alziamo."],
    ["أكمل: Voi ______ divertite.", ["vi", "ci", "si", "ti"], 0, "voi ⟵ vi divertite."],
    ["أكمل: Loro ______ vedono ogni giorno.", ["si", "ci", "vi", "ti"], 0, "loro ⟵ si vedono."],
    ["ما تصريف divertirsi مع io؟", ["mi diverto", "mi divertisco", "mi divertio", "io divertirsi"], 0, "جدول الكتاب: mi diverto."],
    ["ما تصريف alzarsi مع voi؟", ["vi alzate", "vi alziamo", "si alzano", "vi alzi"], 0, "voi ⟵ vi alzate."],
    ["الجملة «Andrea e Alessia si amano» تعبّر عن فعل:", ["متبادل (reciproco)", "منعكس فقط", "ماضٍ", "أمر"], 0, "Andrea يحب Alessia وAlessia تحب Andrea."],
    ["مع الأفعال المنعكسة في الأزمنة المركبة نستخدم دائماً:", ["essere", "avere", "stare", "andare"], 0, "الكتاب ص87."],
    ["أكمل: Ieri Paolo si ______ alzato tardi.", ["è", "ha", "sono", "era"], 0, "essere: si è alzato."],
    ["أكمل: Ieri Chiara si è alzat___ tardi.", ["a", "o", "i", "e"], 0, "Chiara مؤنث مفرد ⟵ alzata."],
    ["أكمل: Paolo e Chiara si sono alzat___ tardi.", ["i", "e", "o", "a"], 0, "مذكر ومؤنث معاً ⟵ مذكر جمع: alzati."],
    ["أكمل: Chiara e Giulia si sono alzat___ tardi.", ["e", "i", "a", "o"], 0, "مؤنث جمع ⟵ alzate."],
    ["الاتفاق مع participio في الأفعال المنعكسة:", ["دائماً موجود", "اختياري", "غير موجود", "للمفرد فقط"], 0, "لأن الفعل المساعد essere دائماً."],
    ["أي جملة صحيحة؟", ["Domani mi devo svegliare presto.", "Domani devo mi svegliare presto.", "Domani svegliare mi devo.", "Domani mi svegliare devo."], 0, "الضمير قبل الفعل المساعد."],
    ["«Domani mi devo svegliare presto» تساوي:", ["Domani devo svegliarmi presto.", "Domani devo svegliare mi presto.", "Domani svegliarmi devo.", "Domani mi svegliarmi devo."], 0, "الضمير يلتصق بالمصدر ويسقط حرف e الأخير."],
    ["أي جملة صحيحة في passato prossimo مع modale؟", ["Non mi sono potuto svegliare alle 8.", "Non mi ho potuto svegliare alle 8.", "Non ho potuto mi svegliare alle 8.", "Non sono potuto svegliarmi alle 8 ieri ho."], 0, "الضمير قبل المساعد ⟵ essere (ص87)."],
    ["أكمل: Non ______ potuto svegliarmi alle 8.", ["ho", "sono", "è", "ha"], 0, "الضمير بعد المصدر ⟵ avere: non ho potuto svegliarmi."],
    ["الضمير المنعكس يأتي بعد الفعل في:", ["الأمر المباشر والمصدر والجيروند واسم المفعول", "الماضي فقط", "المضارع", "كل الأزمنة"], 0, "الكتاب ص87."],
    ["الضمائر المنعكسة الستة هي:", ["mi, ti, si, ci, vi, si", "lo, la, li, le, ne, ci", "io, tu, lui, noi, voi, loro", "me, te, lui, noi, voi, loro"], 0, "قاعدة الكتاب ص87."],
  ]),
};
