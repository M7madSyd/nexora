// دروس الإيطالي من كتاب الوزارة 3ث ترم 1 (Progetto italiano Junior) - قسم Grammatica: Unità 1 e 2 (ص83-85 من الكتاب).
import type { Lesson } from "./types";

type Q = [string, string[], number, string]; // سؤال، اختيارات، رقم الصح، شرح
const mk = (prefix: string, qs: Q[]) =>
  qs.map(([question, options, correctIndex, explanation], i) => ({ id: `${prefix}-q${i + 1}`, question, options, correctIndex, explanation }));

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
