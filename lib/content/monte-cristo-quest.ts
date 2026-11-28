// Monte Cristo journey metadata. Chapter text stays in lib/content/stories.ts.
// Every place, character fact and puzzle below comes from those chapter texts only.

export interface MCPlace { id: string; name: string; nameEn: string; chapters: string[]; desc: string; descEn: string; x: number; y: number }

export const MC_PLACES: MCPlace[] = [
  { id: "marseille", name: "مرسيليا", nameEn: "Marseilles", chapters: ["intro", "ch1-3", "ch9-10"], x: 30, y: 62,
    desc: "ميناء عودة سفينة فرعون، وفيها رُشّح دانتيس قائدًا وكُتب الخطاب المجهول ودخل الجنود حفل خطوبته.",
    descEn: "The home port of the ship Pharaon. Dantès was chosen as captain here, the anonymous letter was written, and soldiers arrested him on his wedding day." },
  { id: "if", name: "قلعة إف", nameEn: "Château d'If", chapters: ["ch1-3", "ch4-6", "ch7-8"], x: 46, y: 78,
    desc: "سجن في جزيرة وسط البحر: صار فيه دانتيس السجين رقم 34، والتقى الأب فاريا، ومنها هرب في كيس الدفن.",
    descEn: "A fortress prison on an island in the sea. Dantès became prisoner 34 here, met Abbé Faria, and escaped from here in the burial sack." },
  { id: "sea", name: "البحر والمهربون", nameEn: "The sea and the smugglers", chapters: ["ch7-8"], x: 62, y: 52,
    desc: "سبح دانتيس في العاصفة حتى أنقذته سفينة مهربين، وعمل معهم شهورًا يستعيد قوته.",
    descEn: "Dantès swam through the storm until a smugglers' ship saved him, and he worked with them for months to get his strength back." },
  { id: "monte", name: "جزيرة مونتي كريستو", nameEn: "The island of Monte Cristo", chapters: ["ch4-6", "ch7-8"], x: 72, y: 30,
    desc: "فيها الكهف الذي وصفه فاريا، ووجد فيه دانتيس ذهبًا وجواهر لا تُحصى.",
    descEn: "The cave that Faria described is here. Dantès found gold and jewels without end." },
  { id: "france", name: "فرنسا الراقية", nameEn: "French high society", chapters: ["ch9-10", "ch11-12"], x: 22, y: 25,
    desc: "عاد إليها الكونت الغامض، وفيها ظهرت مأساة أحبته وبدأت العدالة بصبر الصياد.",
    descEn: "The mysterious Count returned here. He learned of his loved ones' tragedy, and justice began with a hunter's patience." },
];

export interface MCChar { name: string; nameEn: string; role: string; roleEn: string; rel: string; relEn: string; side: "hero" | "friend" | "enemy"; chapters: string[] }

export const MC_CHARS: MCChar[] = [
  { name: "إدموند دانتيس", nameEn: "Edmond Dantès", side: "hero", chapters: ["intro", "ch1-3"], role: "بحّار أمين صار قائد السفينة في التاسعة عشرة، ثم الكونت دي مونتي كريستو.", roleEn: "An honest sailor who became captain at nineteen, later the Count of Monte Cristo.", rel: "خطيب مرسيدس، وتلميذ الأب فاريا، وصديق موريل.", relEn: "Mercédès' fiancé, Abbé Faria's student, and M. Morrel's friend." },
  { name: "مرسيدس", nameEn: "Mercédès", side: "friend", chapters: ["intro", "ch9-10"], role: "أجمل فتيات مرسيليا وحبيبة دانتيس.", roleEn: "The most beautiful girl in Marseilles, and Dantès' fiancée.", rel: "انتظرته ثم تزوجت فرناند، وهجرته بعد كشف خيانته.", relEn: "She waited for him, then married Fernand, and left him after his betrayal was exposed." },
  { name: "السيد موريل", nameEn: "M. Morrel", side: "friend", chapters: ["intro", "ch9-10"], role: "صاحب السفينة وصديق دانتيس الوفي.", roleEn: "The ship owner and Dantès' loyal friend.", rel: "رشّح دانتيس قائدًا، وأنقذه دانتيس من الإفلاس بسفينة جديدة وثروة.", relEn: "He chose Dantès as captain, and Dantès saved him from bankruptcy with a new ship and a fortune." },
  { name: "الأب فاريا", nameEn: "Abbé Faria", side: "friend", chapters: ["intro", "ch4-6"], role: "قس عجوز عالم، كان يحفر نفقًا للهرب.", roleEn: "An old, learned priest who was digging a tunnel to escape.", rel: "صار أبًا ثانيًا ومعلمًا لدانتيس وأفضى إليه بسر الكنز.", relEn: "He became Dantès' second father and teacher and told him the secret of the treasure." },
  { name: "دانجلار", nameEn: "Danglars", side: "enemy", chapters: ["intro", "ch1-3"], role: "محاسب السفينة الحاسد.", roleEn: "The jealous accountant of the ship.", rel: "حسد دانتيس على الترقية وكتب مع فرناند الخطاب المجهول؛ وأفلس في النهاية.", relEn: "He envied Dantès' promotion and wrote the anonymous letter with Fernand. He was ruined in the end." },
  { name: "فرناند", nameEn: "Fernand", side: "enemy", chapters: ["intro", "ch1-3"], role: "الصياد الذي كان يحب مرسيدس.", roleEn: "The fisherman who loved Mercédès.", rel: "غار من دانتيس، وتزوج مرسيدس وصار «الكونت دي مورسير»؛ وكُشفت خيانته القديمة.", relEn: "He was jealous of Dantès, married Mercédès and became the Count de Morcerf. His old betrayal was exposed." },
  { name: "كاديروس", nameEn: "Caderousse", side: "enemy", chapters: ["intro", "ch1-3"], role: "جار دانتيس الجشع.", roleEn: "Dantès' greedy neighbour.", rel: "شهد المؤامرة ولم يمنعها، ولقي نهايته وهو يحاول استغلال الآخرين.", relEn: "He watched the plot and did nothing, and met his end while trying to exploit others." },
  { name: "فيلفورت", nameEn: "Villefort", side: "enemy", chapters: ["intro", "ch1-3"], role: "وكيل النيابة الطموح.", roleEn: "The ambitious prosecutor.", rel: "حقق مع دانتيس، ومزّق الرسالة الموجهة لأبيه نورتييه، وسجنه بلا محاكمة.", relEn: "He questioned Dantès, tore up the letter addressed to his father Noirtier, and jailed him without a trial." },
  { name: "هايديه", nameEn: "Haydée", side: "friend", chapters: ["ch11-12"], role: "من رحل معها الكونت في النهاية.", roleEn: "The one the Count sailed away with at the end.", rel: "علّمته الحب من جديد.", relEn: "She taught him to love again." },
];

export interface MCPuzzle { q: string; qEn: string; options: string[]; optionsEn: string[]; correct: number; why: string; whyEn: string }

// Two puzzles per entry, each answerable from the entry's own text.
export const MC_PUZZLES: Record<string, MCPuzzle[]> = {
  intro: [
    { q: "كم سنة غاب دانتيس في السجن بحسب المدخل؟", qEn: "How many years was Dantès lost in prison, according to the introduction?", options: ["سبع سنوات", "عشر سنوات", "أربع عشرة سنة", "عشرين سنة"], optionsEn: ["Seven years", "Ten years", "Fourteen years", "Twenty years"], correct: 2, why: "«ظُلم فغاب في السجن أربعة عشر عامًا».", whyEn: "\"A sailor who was wronged, lost fourteen years in prison.\"" },
    { q: "من هو بطل الحكاية الذي لن ينساه ما حيي، وكان صديقه ومعلمه في السجن؟", qEn: "Which hero will he never forget, his friend and teacher in prison?", options: ["موريل", "الأب فاريا", "كاديروس", "فيلفورت"], optionsEn: ["M. Morrel", "Abbé Faria", "Caderousse", "Villefort"], correct: 1, why: "«الأب فاريا صديقي ومعلمي في السجن».", whyEn: "\"Abbé Faria, my friend and teacher in prison.\"" },
  ],
  "ch1-3": [
    { q: "لماذا كُتب الخطاب المجهول ضد دانتيس؟", qEn: "Why was the anonymous letter written against Dantès?", options: ["بسبب الحسد على الترقية والغيرة على مرسيدس", "بسبب دين مالي", "بسبب سرقة", "بسبب خلاف سياسي قديم"], optionsEn: ["Because of envy over his promotion and jealousy over Mercédès", "Because of a money debt", "Because of a theft", "Because of an old political quarrel"], correct: 0, why: "دانجلار حسده على الترقية، وفرناند غار عليه من أجل مرسيدس.", whyEn: "Danglars envied his promotion, and Fernand was jealous because he loved Mercédès." },
    { q: "ماذا فعل فيلفورت بالرسالة حين عرف أنها موجهة إلى أبيه نورتييه؟", qEn: "What did Villefort do with the letter when he found it was addressed to his father, Noirtier?", options: ["سلّمها للملك", "مزّقها وسجن دانتيس بلا محاكمة", "أعادها لدانتيس", "أخفاها في مكتبه"], optionsEn: ["He gave it to the king", "He tore it up and jailed Dantès without a trial", "He gave it back to Dantès", "He hid it in his office"], correct: 1, why: "فعل ذلك ليحمي اسمه ومنصبه.", whyEn: "He did it to protect his name and his career." },
  ],
  "ch4-6": [
    { q: "ما رقم دانتيس في السجن؟", qEn: "What was Dantès' number in prison?", options: ["12", "34", "45", "100"], optionsEn: ["12", "34", "45", "100"], correct: 1, why: "«صرت مجرد رقم: السجين رقم 34».", whyEn: "\"I became just a number: prisoner 34.\"" },
    { q: "ما السر الذي أفضى به فاريا قبل موته؟", qEn: "What secret did Faria tell him before he died?", options: ["طريق للهرب من القلعة", "كنز من الذهب والجواهر في كهف بجزيرة مونتي كريستو", "اسم عدوه الأكبر", "مكان أبيه"], optionsEn: ["A road to escape from the fortress", "A treasure of gold and jewels in a cave on the island of Monte Cristo", "The name of his greatest enemy", "Where his father was"], correct: 1, why: "«كنز ضخم من الذهب والجواهر مخبأ في كهف بجزيرة مونتي كريستو».", whyEn: "\"A huge treasure of gold and jewels hidden in a cave on the island of Monte Cristo.\"" },
  ],
  "ch7-8": [
    { q: "كيف هرب دانتيس من قلعة إف؟", qEn: "How did Dantès escape from the Château d'If?", options: ["حفر نفقًا", "اختبأ في كيس الدفن مكان جثة فاريا", "خدع الحراس بثياب مهرب", "ركب سفينة"], optionsEn: ["He dug a tunnel", "He hid in the burial sack in place of Faria's body", "He tricked the guards with a smuggler's clothes", "He boarded a ship"], correct: 1, why: "ألقاه الحراس في البحر وهو في الكيس، فخرج وسبح.", whyEn: "The guards threw him into the sea in the sack, and he got out and swam." },
    { q: "ما الذي «اشتراه» دانتيس بالذهب بحسب الفصل؟", qEn: "What did Dantès \"buy\" with the gold, according to the chapter?", options: ["السعادة", "العدالة", "القصور", "السفن"], optionsEn: ["Happiness", "Justice", "Palaces", "Ships"], correct: 1, why: "«لم أشترِ السعادة بالذهب.. اشتريت به العدالة».", whyEn: "\"I did not buy happiness with the gold. I bought justice.\"" },
  ],
  "ch9-10": [
    { q: "لماذا لم يعرف أعداؤه دانتيس حين عاد؟", qEn: "Why did his enemies not recognise Dantès when he returned?", options: ["لبس قناعًا", "أربعة عشر عامًا غيّرت ملامحه تمامًا", "سافر باسم مستعار فقط", "كانوا يرونه ميتًا"], optionsEn: ["He wore a mask", "Fourteen years had changed his face completely", "He only used a false name", "They thought he was dead"], correct: 1, why: "«أربعة عشر عامًا غيّرت ملامحي تمامًا».", whyEn: "\"Fourteen years had changed me completely.\"" },
    { q: "ما أول حساب بدأ به دانتيس؟", qEn: "What was the first account Dantès settled?", options: ["الانتقام من فرناند", "الوفاء للسيد موريل", "مواجهة فيلفورت", "البحث عن مرسيدس"], optionsEn: ["Revenge on Fernand", "Loyalty to M. Morrel", "Facing Villefort", "Looking for Mercédès"], correct: 1, why: "«أول حساباتي كان مع الوفاء لا مع الانتقام»، فأنقذ موريل بسفينة جديدة وثروة.", whyEn: "\"My first account was with loyalty, not revenge.\" He saved Morrel with a new ship and a fortune." },
  ],
  "ch11-12": [
    { q: "ماذا تعلّم دانتيس عن الرحمة والانتقام؟", qEn: "What did Dantès learn about mercy and revenge?", options: ["أن الانتقام أعظم", "أن الرحمة أعظم من القسوة وأن الانتقام لا يعيد الماضي", "أن العدالة لا تنتهي", "أن الذهب أقوى من الرحمة"], optionsEn: ["That revenge is greater", "That mercy is greater than cruelty, and revenge cannot bring back the past", "That justice never ends", "That gold is stronger than mercy"], correct: 1, why: "«الرحمة أعظم من القسوة، والانتقام لا يعيد الماضي».", whyEn: "\"Mercy is greater than cruelty, and revenge cannot bring back the past.\"" },
    { q: "ما الرسالة الخالدة التي تركها للعالم؟", qEn: "What timeless message did he leave the world?", options: ["Seek and find", "Wait and hope", "Live and let live", "Think and act"], optionsEn: ["Seek and find", "Wait and hope", "Live and let live", "Think and act"], correct: 1, why: "«Wait and hope — انتظر وتفاءل».", whyEn: "\"Wait and hope.\"" },
  ],
};
