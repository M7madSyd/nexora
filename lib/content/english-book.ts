// Lessons built ONLY from the Ministry of Education student book, Secondary 3, 2026/2027.
// Source: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/English_language_Sec3_tr1.pdf
// Vocabulary meanings, grammar boxes and passages are taken from the book's own pages.
import type { Lesson, QuizQuestion } from "./types";

const mk = (id: string, question: string, options: string[], correctIndex: number, explanation: string): QuizQuestion => ({ id, question, options, correctIndex, explanation });

// نفس mk بس مع نص القراءة اللي السؤال بيتسأل عليه. أي سؤال موسوم «reading»
// لازم يبقى معاه نصه، وإلا بيتسحب في ورقة الامتحان من غير حاجة يقراها الطالب.
const mkp = (
  id: string,
  passage: string,
  question: string,
  options: string[],
  correctIndex: number,
  explanation: string,
  bookPage: string,
): QuizQuestion => ({ id, passage, question, options, correctIndex, explanation, bookPage });

// نصوص القراءة من كتاب الوزارة نفسه (Student's Book, Sec 3, Term 1) — الفقرات اللي
// أسئلة القراءة بتسأل عليها بالنص، مش نص مكتوب من عندنا.
const PASSAGE_U3_SEA_LEVEL =
  "Scientific data indicate that global sea level in 2016 was approximately 82 mm higher than the 1983 average. Projections suggest a potential rise of 0.2 to 2 meters by 2100. This trend is accompanied by a documented increase in the frequency of coastal flooding in numerous regions compared to mid-20th-century levels.\n\n" +
  "The phenomenon is primarily driven by two connected mechanisms: (1) The accelerated melting of glaciers and ice sheets due to rising global temperatures, which has become the dominant contributor to sea level rise over the past decade. (2) Thermal expansion of seawater as ocean temperatures increase.";

const PASSAGE_U4_SHARKS =
  "Sharks have an unbelievable sense of smell and can detect a single drop of blood from miles away. Despite their reputation, most sharks are not dangerous to humans. In fact, many species are endangered because of overfishing and pollution.";

const PASSAGE_U5_2045 =
  "We are now in the year 2045, the world had changed in ways no one expected. Technology had advanced so far that it could do almost everything people once did. Yet in a quiet corner of Cairo, a small café remained a place of warmth and humanity. Every Friday afternoon, children gathered around an elderly woman named Amina, who told stories in a way no machine could match.\n\n" +
  "One rainy afternoon, Dr. Sami, a leading engineer, visited the café. His newest creation had just won a prize for storytelling, but many readers still said something was missing. Curious, he asked Amina, “Let my system analyze your storytelling. I want to understand what makes yours so special.”\n\n" +
  "Amina agreed. She told a story about a lonely moon and a brave firefly. The system collected everything — metaphors, plot twists, emotions — but it couldn’t capture the gasps, smiles, and wide eyes of the children. When she finished, Dr. Sami stared at his results. “We can copy the words,” he said softly, “but we can’t restore the passion.”";

const PASSAGE_U6_SOCIAL =
  "Have you ever wondered why spending time with friends feels so good? Scientists have discovered that socializing isn't just fun – it's actually essential for our mental and physical well-being.\n\n" +
  "When we hang out with friends, our brains release chemicals that make us feel happy and relaxed. Regular social interaction helps reduce stress, boost our immune system, and even helps us live longer. People who maintain strong friendships tend to be more confident and better at handling life challenges.";

export const bookUnit1: Lesson = {
  id: "book-unit1",
  title: "Unit 1: Inside the World of Care",
  status: "مكتمل",
  review: [
    { heading: "Vocabulary — Lesson 1 (My Day in the Hospital)", points: [
      "shift = a set period of time that a person works (especially in hospitals, factories) — فترة عمل",
      "buzz = the sound of many people talking or machines working — ضجيج/طنين",
      "administer = to give medicine or treatment to someone — يعطي الدواء/العلاج",
      "attention = care or notice given to someone or something — عناية/انتباه",
      "victim = a person who has been hurt, killed, or affected by something bad like an accident — ضحية",
      "chaos = a state of complete confusion and disorder — فوضى",
      "heartbreaking = very sad or upsetting — مفجع",
      "rewarding = giving a feeling of satisfaction because you helped someone or achieved something good — مُجزٍ",
      "rollercoaster = a situation with many ups and downs, often emotional — تجربة صعود وهبوط",
      "kick off = to start (e.g. a match) — يبدأ",
    ]},
    { heading: "Vocabulary — Lesson 2 (Emergency Call)", points: [
      "collapse = fall down suddenly, usually because of illness or weakness — ينهار/يسقط",
      "grab = take or hold something quickly and strongly — يمسك بقوة",
      "chest = the front part of the body between the neck and the stomach — الصدر",
      "pulse = the regular beating of the heart that you can feel on your wrist or neck — النبض",
      "CPR = an emergency procedure that uses chest compressions to help someone whose heart has stopped — الإنعاش القلبي الرئوي",
      "consciousness = the state of being awake and aware — الوعي",
      "paramedics = medical professionals who give emergency care and take people to hospital by ambulance — المسعفون",
    ]},
    { heading: "Idioms in the unit (with the book's meanings)", points: [
      "spring/jump into action = start doing something quickly and with energy",
      "Teamwork makes the dream work",
      "It rained cats and dogs = It rained very heavily",
      "Soaked to the skin = completely wet from head to toe",
      "Pale as a ghost = extremely pale, usually because of fear, shock or illness",
    ]},
    { heading: "Grammar: Present Perfect Simple (Active & Passive)", points: [
      "Active: have/has + past participle.",
      "Used for: completed actions with a present result — life experiences — how many times/how much — actions that started in the past and are still related to the present. e.g. She has visited Paris three times.",
      "Passive: object + have/has + been + past participle. (Active) They haven't finished their project yet. → (Passive) Their project hasn't been finished yet.",
    ]},
    { heading: "Grammar: Present Perfect Continuous", points: [
      "Form: have/has + been + present participle (-ing).",
      "Used for: actions that started in the past and are still continuing now — actions that have recently finished with a visible result in the present — emphasis on the duration of an action — temporary habits or situations.",
      "e.g. I'm tired because I have been studying all night.",
    ]},
  ],
  quiz: [
    mk("bu1-q1", "A set period of time that a person works, especially in hospitals, is called a ..........", ["shift", "chaos", "victim", "pulse"], 0, "shift = فترة العمل (مثل وردية الممرضة). المعنى حرفيًا من كتاب الوزارة: a set period of time that a person works."),
    mk("bu1-q2", "The nurse gave the patient the correct .......... to help relieve the pain.", ["medication", "chaos", "buzz", "victim"], 0, "medication = الدواء. الجملة من تمرين الكتاب (box: buzz - beep - victim - kick off - chaos - medication)."),
    mk("bu1-q3", "The football match will .......... at exactly 7 p.m.", ["kick off", "beep", "collapse", "administer"], 0, "kick off = يبدأ (المباراة). باقي الاختيارات لا تناسب المعنى."),
    mk("bu1-q4", "A sudden .......... broke out in the market when people started running randomly.", ["chaos", "medication", "pulse", "attention"], 0, "chaos = فوضى (a state of complete confusion and disorder)."),
    mk("bu1-q5", "The rescue team worked quickly to help the accident .......... before the ambulance arrived.", ["victim", "shift", "buzz", "rollercoaster"], 0, "victim = ضحية: a person who has been hurt by an accident."),
    mk("bu1-q6", "Which word means 'to give medicine or treatment to someone'?", ["administer", "grab", "collapse", "kick off"], 0, "administer = يعطي الدواء أو العلاج — كما في النص: Sarah's first task is administering medication."),
    mk("bu1-q7", "'A situation or experience with many ups and downs, often emotional' describes a ..........", ["rollercoaster", "shift", "paramedic", "chest"], 0, "rollercoaster. في النص: Nursing is a never-ending rollercoaster."),
    mk("bu1-q8", "The lifeguard tried to check the man's .......... before starting first aid.", ["pulse", "CPR", "paramedics", "consciousness"], 0, "pulse = النبض الذي نشعر به في المعصم أو الرقبة. الجملة من تمرين الكتاب."),
    mk("bu1-q9", "You must start .......... immediately if the person is not breathing.", ["CPR", "pulse", "chest", "grab"], 0, "CPR = emergency procedure that uses chest compressions to help someone whose heart has stopped."),
    mk("bu1-q10", "After running up the stairs, he felt dizzy and nearly ..........", ["collapsed", "grabbed", "administered", "kicked off"], 0, "collapse = يسقط فجأة بسبب المرض أو الضعف. الجملة ماضية ⇒ collapsed."),
    mk("bu1-q11", "The .......... arrived within minutes to give emergency first aid to the patient.", ["paramedics", "pulse", "chest", "victim"], 0, "paramedics = medical professionals who give emergency care and take people to hospital by ambulance."),
    mk("bu1-q12", "'It rained cats and dogs' means ..........", ["it rained very heavily", "it rained lightly", "animals fell from the sky", "it stopped raining"], 0, "كتاب الوزارة: It rained cats and dogs = It rained very heavily. تعبير اصطلاحي لا يُفهم من الكلمات منفردة."),
    mk("bu1-q13", "A person who is 'pale as a ghost' is ..........", ["extremely pale because of fear, shock or illness", "very tall", "very happy", "completely wet"], 0, "Pale as a ghost = extremely pale, usually because of fear, shock, or illness. 'Completely wet' هو soaked to the skin."),
    mk("bu1-q14", "Many doctors .......... long hours to care for patients over the years.", ["have worked", "has worked", "are working", "will work"], 0, "over the years + فاعل جمع (doctors) ⇒ Present Perfect بـ have + p.p. ⇒ have worked. (has للمفرد)."),
    mk("bu1-q15", "Some nurses .......... the same patients for weeks.", ["have been supporting", "support", "supported", "will support"], 0, "for weeks = مدة مستمرة حتى الآن ⇒ Present Perfect Continuous: have been + -ing."),
    mk("bu1-q16", "Choose the passive form of: 'Someone has stolen my bicycle.'", ["My bicycle has been stolen.", "My bicycle was steal.", "My bicycle has stolen.", "My bicycle is stealing."], 0, "Passive في Present Perfect: object + have/has + been + p.p. ⇒ My bicycle has been stolen."),
    mk("bu1-q17", "Choose the passive form of: 'The students haven't written their essays yet.'", ["Their essays haven't been written yet.", "Their essays haven't written yet.", "Their essays didn't been written yet.", "Their essays aren't writing yet."], 0, "المفعول (their essays) صار فاعلًا + haven't been + p.p. (written) — مثل مثال الكتاب: Their project hasn't been finished yet."),
    mk("bu1-q18", "I've been tired all day because I ______ all night for my exam.", ["have been studying", "studied", "has been studied", "will study"], 0, "السبب الظاهر الآن + التركيز على المدة ⇒ Present Perfect Continuous: have been studying. المثال في الكتاب: I'm tired because I have been studying all night."),
    mk("bu1-q19", "The patient has just .......... to the recovery room.", ["gone", "going", "goes", "went"], 0, "has just + past participle. past participle لـ go هو gone."),
    mk("bu1-q20", "He .......... medical English for three months.", ["has been studying", "had studied", "studies", "has been studied"], 0, "for three months = مدة حتى الآن ⇒ has been studying. has been studied مبني للمجهول ولا يناسب (هو الذي يدرس)."),
  ],
};

export const bookUnit2: Lesson = {
  id: "book-unit2",
  title: "Unit 2: The Power of Machines",
  status: "مكتمل",
  review: [
    { heading: "Vocabulary — Lesson 1 (Machines in Egypt: Past and Present)", points: [
      "dynasty = a ruling family that holds power for several generations — أسرة حاكمة",
      "sophisticated = complex or advanced in design, understanding, or technology — متطور/معقد",
      "cotton gin = a machine invented to quickly separate cotton fibers from seeds — محلج القطن",
      "adopt = to accept or support an idea, belief, or way of doing something — يتبنى",
      "initiative = an important first step or plan to achieve a goal — مبادرة",
      "infrastructure = the basic systems and structures a country or organization needs to operate — البنية التحتية",
      "Idiom: lay the groundwork = to make the preparations necessary for something to happen or succeed later",
      "Idiom: full steam ahead = to proceed with as much speed and energy as possible",
    ]},
    { heading: "Vocabulary — Lesson 2 (Technical Support Call)", points: [
      "drivers = software that helps devices work — برامج تشغيل الأجهزة",
      "version = one form of something that is slightly different to other forms of the same thing — إصدار",
      "right-click = press the right mouse button",
      "troubleshoot = fix problems step by step — يكتشف الأعطال ويصلحها",
      "urgency = importance requiring rapid action — صفة الاستعجال",
      "cables = wires used to connect devices — الكابلات",
      "offline = not connected to the network — غير متصل بالشبكة",
    ]},
    { heading: "Grammar: Reported Speech (Statements)", points: [
      "We use reported speech to tell someone what another person said. Pronouns often change (I → he/she, we → they). 'that' after said/told/explained is optional.",
      "Tense usually moves back: present → past; past → past / past perfect.",
      "Dr. Ali said, “Machines help people work faster.” → Dr. Ali said that machines helped people work faster.",
    ]},
    { heading: "Grammar: Reported Commands & Requests", points: [
      "Commands: subject + told/ordered/asked/warned + object + to / not to + infinitive.",
      "“Turn off the machine!” → The supervisor told me to turn off the machine.",
      "“Don't touch the controls!” → She warned us not to touch the controls.",
      "Requests: “Could you check the system?” → He asked me to check the system. Change pronouns and time words if needed.",
    ]},
  ],
  quiz: [
    mk("bu2-q1", "A ruling family that holds power for several generations is a ..........", ["dynasty", "initiative", "version", "driver"], 0, "dynasty = أسرة حاكمة (early dynasties في نص الوحدة)."),
    mk("bu2-q2", "A machine invented to quickly separate cotton fibers from seeds is a ..........", ["cotton gin", "driver", "cable", "version"], 0, "cotton gin = محلج القطن. ورد في النص: Cotton gins and steam engines revolutionized agriculture."),
    mk("bu2-q3", "The basic systems and structures a country needs to operate are called ..........", ["infrastructure", "initiative", "dynasty", "urgency"], 0, "infrastructure = البنية التحتية. في النص: smart infrastructure."),
    mk("bu2-q4", "'An important first step or plan to achieve a goal' is an ..........", ["initiative", "infrastructure", "adoption", "urgency"], 0, "initiative = مبادرة: Government initiatives في النص."),
    mk("bu2-q5", "'To make the preparations necessary for something to happen or succeed later' is the idiom ..........", ["lay the groundwork", "full steam ahead", "kick off", "right-click"], 0, "lay the groundwork = يمهّد الطريق. في النص: early innovations laid the groundwork for future engineering marvels."),
    mk("bu2-q6", "'Full steam ahead' means ..........", ["to proceed with as much speed and energy as possible", "to stop working", "to prepare slowly", "to make steam"], 0, "full steam ahead = بأقصى سرعة وطاقة. النص: the country charges full steam ahead into the digital age."),
    mk("bu2-q7", "The computer will not work if the correct .......... are not installed.", ["drivers", "cables", "versions", "urgency"], 0, "drivers = software that helps devices work. الجملة من تمرين الكتاب."),
    mk("bu2-q8", "The IT team is trying to .......... the network problem.", ["troubleshoot", "update", "offline", "urgency"], 0, "troubleshoot = fix problems step by step."),
    mk("bu2-q9", "The website was .......... yesterday for maintenance.", ["offline", "updated", "troubleshoot", "driver"], 0, "offline = not connected to the network. الموقع كان غير متاح للصيانة."),
    mk("bu2-q10", "The manager asked us to finish the report with .......... because the client was waiting.", ["urgency", "technician", "drivers", "offline"], 0, "urgency = importance requiring rapid action."),
    mk("bu2-q11", "We called a .......... to repair the broken printer.", ["technician", "urgency", "dynasty", "version"], 0, "technician = فني. الجملة من تمرين الكتاب."),
    mk("bu2-q12", "She said that they .......... a new machine.  (direct: “We have built a new machine.”)", ["had built", "builds", "build", "have built"], 0, "في الكلام المنقول نرجع خطوة للخلف: have built → had built. (أحد اختيارات تمرين الكتاب: d. had built)."),
    mk("bu2-q13", "The engineer said that machines .......... jobs easier.  (direct: “Machines are making jobs easier.”)", ["were making", "makes", "are making", "has made"], 0, "present continuous → past continuous: are making → were making. مثال: said that + past."),
    mk("bu2-q14", "“We use solar energy.” → The engineer said that they ..........", ["used solar energy", "use solar energy", "will use solar energy", "had been using solar energy"], 0, "present simple → past simple، وضمير we → they."),
    mk("bu2-q15", "“We will visit the museum tomorrow.” → He said that they ..........", ["would visit the museum the next day", "will visit the museum tomorrow", "visited the museum tomorrow", "visit the museum the next day"], 0, "will → would، وtomorrow → the next day. القاعدة: نغيّر الضمائر والزمن عند اللزوم."),
    mk("bu2-q16", "The police officer told us .......... without a seat belt.", ["not to drive", "not drive", "to not drive", "don't drive"], 0, "الأمر المنفي المنقول: told + object + not to + infinitive ⇒ not to drive (كتاب الوزارة)."),
    mk("bu2-q17", "He asked me .......... the report.", ["to write", "writing", "write", "wrote"], 0, "asked + object + to + infinitive ⇒ to write."),
    mk("bu2-q18", "The teacher told the students .......... their homework.", ["to do", "do", "did", "doing"], 0, "told + object + to + infinitive ⇒ to do."),
    mk("bu2-q19", "“Don't touch the ancient statue,” said the guide. → The guide told us ..........", ["not to touch the ancient statue", "to not touching the ancient statue", "don't touch the ancient statue", "that not touch the ancient statue"], 0, "النهي المنقول: told + object + not to + infinitive."),
    mk("bu2-q20", "“Could you check the system?” → He ..........", ["asked me to check the system", "said me check the system", "asked me checking the system", "told that I check the system"], 0, "Requests: asked + object + to + infinitive (مثال الكتاب: He asked me to check the system)."),
  ],
};

export const bookUnit3: Lesson = {
  id: "book-unit3",
  title: "Unit 3: Protect Nature, Protect Future",
  status: "مكتمل",
  review: [
    { heading: "Vocabulary — Climate Justice and Global Activism", points: [
      "bear the brunt = to suffer the worst part of something bad (formal) — يتحمل العبء الأكبر",
      "take the heat = to accept criticism or blame (informal)",
      "shoulder the burden = to take responsibility for something difficult or unpleasant (formal)",
      "face the music = to accept the unpleasant results of your actions (informal)",
      "greenhouse gas emissions = pollution that traps heat in the Earth's atmosphere",
      "marginalized communities = groups with little power or resources",
      "equity = fairness or equal treatment — العدالة",
      "Compound nouns (book's examples): climate change, greenhouse gas, carbon footprint, energy efficiency, rainfall pattern",
    ]},
    { heading: "Vocabulary — Weather & Meteorologist", points: [
      "meteorologist = someone who studies or predicts the weather — خبير الأرصاد",
      "forecast = the prediction of future weather conditions — التنبؤ بالطقس",
      "heat wave = a very long period of dangerously hot weather — موجة حر",
      "extreme weather = a weather condition that is unusually strong, dangerous, or destructive",
      "scorching = very hot — pessimistic = expecting a bad or negative outcome",
      "Weather words: boiling (extremely hot), baking (very sunny and hot), freezing cold, chilly (a little cold), pouring with rain, humid (hot and wet), stormy, foggy, overcast (cloudy and grey)",
    ]},
    { heading: "Vocabulary — Global Climate (sea level article)", points: [
      "كلمات تمرين الكتاب (المعنى قاموسي، الكتاب يعطي الكلمات في جمل فقط): accompanied = went with / happened together with — large-scale = on a big scale — phenomenon = a natural event or fact that can be seen",
      "(معنى قاموسي) migration = movement of people from one place to another — potential = ability to develop into something — expansion = growing bigger — indicates = shows",
      "Facts from the text: sea level in 2016 was about 82 mm higher than the 1983 average; projected rise of 0.2 to 2 metres by 2100; two mechanisms: melting of glaciers/ice sheets and thermal expansion of seawater; about 275 million people live in low-lying coastal zones.",
    ]},
    { heading: "Grammar: Modal verbs of deduction (book's tables)", points: [
      "Present: must + base verb = 95–100% sure it's true — may / could + base verb = 50% possibility — might + base verb = 30% possibility — can't + base verb = 95–100% sure it's NOT true.",
      "Past: must have + p.p. = we are nearly certain it happened — may have + p.p. = uncertain — might have + p.p. = very uncertain — can't have + p.p. = we are certain it did not happen.",
      "Blame or regret: should have + p.p. / shouldn't have + p.p. e.g. You should have finished this task 3 hours ago.",
      "should + base verb gives advice: Families should take precautions to stay safe during storms.",
    ]},
  ],
  quiz: [
    mk("bu3-q1", "'To suffer the worst part of something bad' is the idiom ..........", ["bear the brunt", "face the music", "take the heat", "shoulder the burden"], 0, "bear the brunt = يتحمل أسوأ جزء (formal). face the music = يقبل نتائج أفعاله، take the heat = يتقبل اللوم/النقد."),
    mk("bu3-q2", "Which idiom means 'to accept the unpleasant results of your actions'?", ["face the music", "bear the brunt", "shoulder the burden", "take the heat"], 0, "face the music (informal) كما في صندوق Idioms بالكتاب."),
    mk("bu3-q3", "'Fairness or equal treatment' is ..........", ["equity", "emission", "forecast", "phenomenon"], 0, "equity = عدالة/مساواة في المعاملة — At its core, climate justice is about equity."),
    mk("bu3-q4", "'Groups with little power or resources' are called .......... communities.", ["marginalized", "scorching", "large-scale", "overcast"], 0, "marginalized communities = الفئات المهمّشة."),
    mk("bu3-q5", "Someone who studies or predicts the weather is a ..........", ["meteorologist", "pessimist", "migrant", "activist"], 0, "meteorologist = خبير الأرصاد الجوية."),
    mk("bu3-q6", "According to the five-day .........., temperatures will remain high.", ["forecast", "heat wave", "phenomenon", "migration"], 0, "forecast = the prediction of future weather conditions."),
    mk("bu3-q7", "The country experienced a deadly .......... that lasted for two weeks.", ["heat wave", "forecast", "meteorologist", "equity"], 0, "heat wave = a very long period of dangerously hot weather."),
    mk("bu3-q8", "Floods, hurricanes, and sandstorms are all examples of ..........", ["extreme weather", "scorching", "equity", "a forecast"], 0, "extreme weather = unusually strong, dangerous or destructive weather."),
    mk("bu3-q9", "Some scientists feel .......... about the future of our climate.", ["pessimistic", "scorching", "overcast", "large-scale"], 0, "pessimistic = expecting a bad or negative outcome."),
    mk("bu3-q10", "Building the bridge was a .......... project that took five years to finish.", ["large-scale", "potential", "pessimistic", "scorching"], 0, "large-scale = على نطاق واسع. الجملة من تمرين الكتاب."),
    mk("bu3-q11", "The young athlete has the .......... to become a world champion.", ["potential", "phenomenon", "migration", "expansion"], 0, "potential = إمكانية/قدرة كامنة."),
    mk("bu3-q12", "The red light on the machine .......... that it is not working properly.", ["indicates", "accompanies", "expands", "migrates"], 0, "indicates = يدل على. فاعل مفرد ⇒ s في المضارع."),
    mkp("bu3-q13", PASSAGE_U3_SEA_LEVEL, "According to the article, global sea level in 2016 was about .......... higher than the 1983 average.", ["82 mm", "2 metres", "275 mm", "0.2 mm"], 0, "نص الكتاب: approximately 82 mm higher than the 1983 average. (0.2 إلى 2 متر هو التوقع لعام 2100).", "٤٤"),
    mkp("bu3-q14", PASSAGE_U3_SEA_LEVEL, "According to the article, the two connected mechanisms behind sea level rise are ..........", ["melting of glaciers and ice sheets, and thermal expansion of seawater", "wind and rainfall only", "dams and fishing", "thermal expansion only"], 0, "ذكر النص آليتين: (1) accelerated melting of glaciers and ice sheets (2) thermal expansion of seawater.", "٤٤"),
    mk("bu3-q15", "She .......... be at home; her lights are off.", ["can't", "must", "should have", "might have"], 0, "الأنوار مطفأة ⇒ شبه متأكدين أنها ليست في البيت ⇒ can't + base verb (95–100% it's NOT true)."),
    mk("bu3-q16", "It's very cold outside, but the windows are open. He .......... forgotten to close them.", ["must have", "can't have", "shouldn't", "should"], 0, "أدلة قوية على حدوث الشيء في الماضي ⇒ must have + p.p. (we are nearly certain it happened)."),
    mk("bu3-q17", "He .......... be at home now because his car is not in the driveway.", ["can't", "must", "should", "has to have"], 0, "السيارة غير موجودة ⇒ can't be (متأكدين أنه غير موجود). ( must be لو كانت موجودة)."),
    mk("bu3-q18", "They .......... left early because their bags are gone.", ["must have", "can't have", "should have", "might not"], 0, "الحقائب اختفت ⇒ متأكدين أنهم غادروا ⇒ must have left."),
    mk("bu3-q19", "It was raining. You .......... an umbrella.", ["should have taken", "should take", "must take", "can't have taken"], 0, "للوم أو الندم على الماضي: should have + p.p. ⇒ should have taken."),
    mk("bu3-q20", "You look tired. You .......... to bed earlier.", ["should have gone", "must have gone", "can't go", "might go"], 0, "should have + p.p. ⇒ كان ينبغي أن تنام أبكر (لوم/ندم). ملحوظة: عملي في الكتاب بصيغة should have gone."),
  ],
};

export const bookUnit4: Lesson = {
  id: "book-unit4",
  title: "Unit 4: Marine Life",
  status: "مكتمل",
  review: [
    { heading: "Vocabulary — A Colorful Underwater City", points: [
      "(معاني قاموسية لكلمات تمرين الكتاب) vivid = (colours) bright and strong — fragile = easily damaged — erosion = gradual wearing away of land by sea or wind — thrive = to grow and stay healthy and strong — bleached = made pale / lost its colour",
      "Idiom: a stitch in time saves nine = fixing a small problem early prevents it from becoming a much bigger problem later",
      "Idiom: a thing of the past = something that no longer exists or is no longer used",
      "Text facts: coral reefs grow slowly over thousands of years; threats: pollution, climate change, destructive fishing practices; corals bleach when conditions are poor; reefs protect coastal areas from storms and erosion.",
    ]},
    { heading: "Vocabulary — The Ocean's Gentle Giants (whales)", points: [
      "haunting = something that stays in your mind, often in a sad or memorable way",
      "struggle = to try very hard to do something difficult",
      "disrupt = to interrupt or break up something, causing disorder",
      "hazardous = dangerous or risky",
      "dedicated = giving a lot of time and effort to something because you care about it",
      "non-invasive = not entering the body; often used for medical procedures that don't involve cuts",
      "entangled = twisted or scrambled together in a complicated way",
      "magnificent = very impressive, beautiful, or splendid",
    ]},
    { heading: "Grammar: Adjectives & Compound Adjectives", points: [
      "A compound adjective is made of two or more words, often joined by a hyphen, working as one descriptive unit BEFORE a noun. Hyphens are usually not used after the noun / a linking verb: Mohamed Salah is a well-known footballer. → Mohamed Salah is well known.",
      "Number + singular noun: a three-hour meeting (NOT three-hours).",
      "Adjective + past participle: a well-dressed woman, a short-sighted man. Adjective + present participle: a good-looking person. Adverb + past participle: a highly-respected professional.",
      "Noun + present participle: a time-saving device. Noun + past participle: home-made cake. Noun + adjective: a world-famous landmark.",
      "More from the book: well-behaved, densely-populated, old-fashioned, time-consuming, brand-new, long-lasting.",
    ]},
    { heading: "Reading passage: Into the Depth of the Ocean (key facts)", points: [
      "Deep-sea animals live in complete darkness and use glow-producing organs to attract prey. Sharks can detect a single drop of blood from miles away. Many shark species are endangered because of overfishing and pollution.",
      "Coral reefs are built by tiny animals called coral polyps; they are called 'the rainforests of the sea'. Rising sea temperatures cause coral bleaching.",
      "Sea turtles make long-distance migrations; after hatching, baby turtles face a hard journey to the sea. 'In deep water — literally and figuratively' = in a difficult situation.",
    ]},
  ],
  quiz: [
    mk("bu4-q1", "Some marine ecosystems are extremely .......... and can be damaged easily.", ["fragile", "vivid", "bleached", "thrive"], 0, "fragile = سهل التلف/الكسر. الجملة من تمرين الكتاب (box: vivid - fragile - erosion - thrive - bleached)."),
    mk("bu4-q2", "Sea turtles can only .......... in clean waters with plenty of food sources.", ["thrive", "bleach", "erode", "disrupt"], 0, "thrive = يزدهر وينمو بصحة. بعد can نستخدم المصدر ⇒ thrive."),
    mk("bu4-q3", "Rising sea levels and strong waves can cause severe coastal .......... over time.", ["erosion", "vivid", "thrive", "magnificent"], 0, "erosion = التآكل التدريجي للسواحل. وفي نص الشعاب: reefs protect coastal areas from storms and erosion."),
    mk("bu4-q4", "Coral reefs are home to many fish whose .......... colours attract divers from around the world.", ["vivid", "fragile", "hazardous", "entangled"], 0, "vivid colours = ألوان زاهية قوية."),
    mk("bu4-q5", "'A stitch in time saves nine' means ..........", ["fixing a small problem early prevents a bigger one later", "sewing clothes is quick", "nine people can fix a problem", "time always runs out"], 0, "المعنى في الكتاب: Fixing a small problem early prevents it from becoming a much bigger problem later. وفي النص: acting early can prevent long-term damage."),
    mk("bu4-q6", "'A thing of the past' is something that ..........", ["no longer exists or is no longer used", "happened yesterday", "is very old but famous", "will come back soon"], 0, "a thing of the past = شيء لم يعد موجودًا أو مستخدمًا (before the reefs become a thing of the past)."),
    mk("bu4-q7", "Something that stays in your mind, often in a sad or memorable way, is ..........", ["haunting", "hazardous", "dedicated", "non-invasive"], 0, "haunting = مؤثر يبقى في الذاكرة (haunting songs of whales)."),
    mk("bu4-q8", "'Dangerous or risky' is ..........", ["hazardous", "magnificent", "dedicated", "haunting"], 0, "hazardous = خطر. magnificent = رائع ومبهر."),
    mk("bu4-q9", "Noisy ship traffic .......... whales' communication.", ["disrupts", "thrives", "magnifies", "dedicates"], 0, "disrupt = يعطّل ويقطع بشكل يسبب فوضى. الفاعل مفرد (traffic) ⇒ disrupts."),
    mk("bu4-q10", "Scientists use drones to study whales; drones are ..........", ["non-invasive", "entangled", "hazardous", "haunting"], 0, "non-invasive = لا يتدخل جسديًا/لا يدخل الجسم، فيدرس الحوت دون إزعاجه."),
    mk("bu4-q11", "'Twisted or scrambled together in a complicated way' describes something ..........", ["entangled", "magnificent", "dedicated", "fragile"], 0, "entangled = متشابك. (دلالة قوية على خطر شباك الصيد)."),
    mk("bu4-q12", "The journey took ten hours. It was a .......... journey.", ["ten-hour", "ten-hours", "tens-hour", "ten hours"], 0, "قاعدة Number + singular noun: ten-hour (NOT ten-hours)."),
    mk("bu4-q13", "He is known all over the world. He is a .......... scientist.", ["world-famous", "worlds-famous", "world famously", "famous-world"], 0, "Noun + adjective: world-famous. مثال الكتاب: a world-famous landmark."),
    mk("bu4-q14", "I took a photo of a .......... turtle.", ["slow-moving", "slowly-moving", "move-slowly", "slow-moved"], 0, "صفة مركبة: adjective + present participle: slow-moving (هذا اختيار تمرين الكتاب)."),
    mk("bu4-q15", "The city is so .......... that there's always traffic.", ["densely-populated", "well-behaved", "old-fashioned", "brand-new"], 0, "densely-populated = كثيف السكان. adverb + past participle."),
    mk("bu4-q16", "Writing a research paper is a .......... task that takes a lot of time and effort.", ["time-consuming", "long-lasting", "well-behaved", "brand-new"], 0, "time-consuming = يستغرق وقتًا طويلًا (noun + present participle)."),
    mk("bu4-q17", "Mohamed Salah is a well-known footballer. Which sentence is correct when the compound adjective comes AFTER the noun?", ["Mohamed Salah is well known.", "Mohamed Salah is a well known.", "Mohamed Salah is well-knowns.", "Mohamed Salah well-known is."], 0, "القاعدة في الكتاب: الشرطة (hyphen) تُستخدم قبل الاسم فقط، وبعد الاسم أو مع linking verb تُحذف عادةً."),
    mk("bu4-q18", "Coral reefs are often called 'the rainforests of the sea' because ..........", ["they support thousands of marine species", "they grow in forests", "they are green", "they are on land"], 0, "حسب النص: they support thousands of marine species and are often referred to as the 'rainforests of the sea'."),
    mkp("bu4-q19", PASSAGE_U4_SHARKS, "According to the reading passage, many shark species are endangered because of ..........", ["overfishing and pollution", "dolphins", "bleaching only", "lack of sunlight"], 0, "نص الكتاب: many species are endangered because of overfishing and pollution.", "٦٣"),
    mk("bu4-q20", "If we turn a blind eye to the damage, we might find ourselves in deep water — 'in deep water' here means ..........", ["in a difficult situation (literally and figuratively)", "swimming happily", "very rich", "in a safe place"], 0, "الكاتب لعب بالمعنى الحرفي والمجازي: literally and figuratively. in deep water = في موقف صعب."),
  ],
};

export const bookUnit5: Lesson = {
  id: "book-unit5",
  title: "Unit 5: From Muscles to Mindset",
  status: "مكتمل",
  review: [
    { heading: "Vocabulary — Discover Your Future!", points: [
      "repetitive = happening again and again in the same way",
      "human insight = knowledge or understanding that comes from human experience",
      "mindset = way of thinking or attitude about something",
      "collaboration = working together with other people to achieve a goal",
      "construction = building or creating structures",
      "digital literacy = ability to understand and use digital tools and technology",
      "Idiom: stay ahead of the curve = be more advanced or better prepared than others",
      "Idiom: think outside the box = think in a creative and different way",
      "Idiom: climb the career ladder = move up to higher positions in your job",
    ]},
    { heading: "Vocabulary — Skills for the Future", points: [
      "flexibility = being able to change and adapt easily",
      "emotional intelligence = the ability to manage your own and others' feelings",
      "Soft skills in the text: critical thinking, communication, emotional intelligence. These abilities cannot be replaced by machines.",
    ]},
    { heading: "Grammar: The Causative (have / get)", points: [
      "We use have/get when we arrange for someone else to do something for us. We cause the action but we don't do it ourselves.",
      "Active causative: have + person + infinitive (no to): I had a mechanic repair my car yesterday.",
      "get + person + TO + infinitive: I got a mechanic to repair my car yesterday.",
      "Passive causative: have/get + object + past participle: I had my car fixed yesterday. / She is getting her eyes checked now.",
      "make = someone or a situation forces someone to do something: My mother makes Sama tidy her room.",
      "let / allow = permission: Mr. Nasser lets Asmaa go for walks. / Mr. Nasser allows Asmaa to go for walks.",
    ]},
    { heading: "Reading story: 2045 (key facts)", points: [
      "The story is set in the year 2045. Governments introduced basic income and schools began teaching 'future-proof' skills.",
      "Amina tells stories in a café in Cairo that no machine can match. Dr. Sami's system could copy the words but not the passion: 'We can copy the words, but we can't restore the passion.'",
    ]},
  ],
  quiz: [
    mk("bu5-q1", "'Happening again and again in the same way' is ..........", ["repetitive", "digital", "flexible", "valuable"], 0, "repetitive = متكرر. في النص: advanced systems complete repetitive jobs."),
    mk("bu5-q2", "'Way of thinking or attitude about something' is a ..........", ["mindset", "construction", "collaboration", "literacy"], 0, "mindset = طريقة التفكير/العقلية (growth mindset)."),
    mk("bu5-q3", "'Working together with other people to achieve a goal' is ..........", ["collaboration", "construction", "insight", "flexibility"], 0, "collaboration = التعاون."),
    mk("bu5-q4", "'Ability to understand and use digital tools and technology' is ..........", ["digital literacy", "human insight", "emotional intelligence", "construction"], 0, "digital literacy = الإلمام بالأدوات الرقمية."),
    mk("bu5-q5", "'Knowledge or understanding that comes from human experience' is ..........", ["human insight", "digital literacy", "repetitive work", "construction"], 0, "human insight = بصيرة إنسانية — The focus is on mental flexibility and human insight."),
    mk("bu5-q6", "Workers who want to 'stay ahead of the curve' should ..........", ["learn continuously and follow new trends", "avoid using technology", "change careers completely", "depend only on experience"], 0, "stay ahead of the curve = تكون أكثر تقدمًا واستعدادًا من غيرك ⇒ تتعلم باستمرار وتتابع الجديد (إجابة تمرين الكتاب)."),
    mk("bu5-q7", "'Think outside the box' means ..........", ["think in a creative and different way", "move up to higher positions", "build a box", "avoid new ideas"], 0, "think outside the box = تفكير إبداعي مختلف. move up to higher positions = climb the career ladder."),
    mk("bu5-q8", "A person with a growth mindset is someone who ..........", ["welcomes learning and improvement", "fears change", "avoids responsibility", "relies only on physical skills"], 0, "growth mindset = عقلية النمو: يرحب بالتعلم والتحسن (إجابة تمرين الكتاب)."),
    mk("bu5-q9", "Being able to change and adapt easily is called ..........", ["flexibility", "emotional intelligence", "repetition", "construction"], 0, "flexibility = المرونة. emotional intelligence = إدارة مشاعرك ومشاعر الآخرين."),
    mk("bu5-q10", "Today, many companies .......... repetitive tasks .......... by machines.", ["get / done", "make / do", "get / doing", "have / do (with done)"], 0, "الـ passive causative: get + object + past participle ⇒ get ... done."),
    mk("bu5-q11", "I had the mechanic .......... my brakes yesterday.", ["fix", "fixed", "to fix", "fixing"], 0, "have + person + infinitive بدون to ⇒ had the mechanic fix."),
    mk("bu5-q12", "She got her brother .......... her with her project.", ["to help", "help", "helped", "helping"], 0, "get + person + TO + infinitive ⇒ got her brother to help."),
    mk("bu5-q13", "We get the carpets .......... every three months.", ["cleaned", "clean", "to clean", "cleaning"], 0, "الشيء (carpets) لا يقوم بالفعل ⇒ passive causative: get + object + p.p. ⇒ cleaned."),
    mk("bu5-q14", "They got the teacher .......... the instructions again.", ["to explain", "explain", "explained", "explains"], 0, "get + person + to + infinitive ⇒ to explain."),
    mk("bu5-q15", "He had his phone .......... at the service center.", ["repaired", "repair", "to repair", "repairing"], 0, "have + object + p.p. ⇒ had his phone repaired (هو لم يصلحه بنفسه)."),
    mk("bu5-q16", "Find the mistake: 'I had the electrician fixes the lights yesterday.' The correct form is ..........", ["I had the electrician fix the lights yesterday.", "I had the electrician to fix the lights yesterday.", "I had the electrician fixing the lights yesterday.", "I have the electrician fixes the lights yesterday."], 0, "have + person + infinitive بدون to وبدون s ⇒ fix."),
    mk("bu5-q17", "Find the mistake: 'We will have the gardener to water the plants tomorrow.' The correct form is ..........", ["We will have the gardener water the plants tomorrow.", "We will have the gardener watered the plants tomorrow.", "We will had the gardener water the plants tomorrow.", "We will have the gardener waters the plants tomorrow."], 0, "بعد have + person نستخدم infinitive بدون to ⇒ water. (to تُستخدم مع get)."),
    mk("bu5-q18", "Rewrite using the causative: 'A mechanic fixed my car.'", ["I had my car fixed.", "I fixed my car.", "I had my car fix.", "I have fixed my car by a mechanic."], 0, "المثال نفسه في كتاب الوزارة: I had my car fixed."),
    mk("bu5-q19", "'My mother .......... Sama tidy her room.' (her mother forces her)", ["makes", "lets", "allows", "gets to"], 0, "make = يجبر على فعل شيء (بدون to). let/allow = إذن وسماح."),
    mkp("bu5-q20", PASSAGE_U5_2045, "In the story set in the year 2045, Dr. Sami said: “We can copy the words, but we can’t ..........”", ["restore the passion", "write more stories", "pay Amina", "win the prize"], 0, "نص الكتاب: “We can copy the words,” he said softly, “but we can’t restore the passion.”", "٧٧"),
  ],
};

export const bookUnit6: Lesson = {
  id: "book-unit6",
  title: "Unit 6: Let's Hang Out!",
  status: "مكتمل",
  review: [
    { heading: "Vocabulary & Idioms — An Embarrassing Moment", points: [
      "Idiom: hit the town = go out and enjoy yourself in the city",
      "Idiom: pale as a ghost = extremely pale due to shock",
      "Idiom: stand by your side = to support someone, especially in difficult times",
      "promotion = advancement (synonym). dull = boring. disaster = catastrophe. unaware = ignorant (of). pale = bloodless.",
      "(معاني قاموسية لكلمات تمرين الكتاب) mortifying = extremely embarrassing — clumsy = careless in movement, tends to knock things over — glamorous = attractive in an exciting, fashionable way",
      "Invitations: Inviting: Would you like to...? / Do you want to join us...?  Accepting: Yes, I'd love to. / That sounds great.  Declining politely: I'm sorry, I can't. / Thanks, but maybe another time.",
    ]},
    { heading: "Vocabulary — The Power of Socializing", points: [
      "socializing = the action or practice of participating in social activities or mixing socially with others",
      "hormones = chemical messengers that regulate various bodily functions",
      "strengthen = to make something stronger — maintain = to keep something in good condition",
      "depression = a mood disorder characterized by sadness and loss of interest",
      "anxiety = a feeling of worry or unease about something with an uncertain outcome",
      "superficially = as to the outer appearance only",
      "well-being = the state of being comfortable, healthy, or happy",
      "Listening facts: when we socialize our bodies release hormones that reduce stress; people with friends tend to live longer; quality matters more than quantity in friendships.",
    ]},
    { heading: "Grammar: Reported Questions", points: [
      "Basic rules: 1) Change the word order — no inversion (subject comes before verb). 2) Change the tense — usually one step back. 3) Use if/whether for Yes/No questions and question words (what, where, when, why, how) for Wh-questions. 4) No question mark — reported questions are statements.",
      "Yes/No: Direct: Do you want to hang out? → She asked if/whether I wanted to hang out.",
      "Wh-: Direct: Where did you stay? → He asked where I had stayed.",
      "Reporting verbs: asked, wondered, inquired.",
      "Book examples: “Will you come to the party?” → She asked if I would come to the party.",
    ]},
    { heading: "Reading: Why Hanging Out Matters (key facts)", points: [
      "Socializing is essential for mental and physical well-being. Our brains release chemicals that make us feel happy and relaxed. Regular social interaction helps reduce stress, boost our immune system, and helps us live longer.",
      "Hanging out teaches social skills: we practice communication, learn to compromise and develop empathy.",
    ]},
  ],
  quiz: [
    mk("bu6-q1", "'Go out and enjoy yourself in the city' is the idiom ..........", ["hit the town", "stand by your side", "pale as a ghost", "thin and thick"], 0, "hit the town = يخرج ويستمتع في المدينة (We had decided to hit the town)."),
    mk("bu6-q2", "'To support someone especially in difficult times' is the idiom ..........", ["stand by your side", "hit the town", "pale as a ghost", "stay ahead of the curve"], 0, "stand by your side — النص: friends who stand by your side in thin and thick."),
    mk("bu6-q3", "The manager congratulated Yara on her well-deserved .......... to team leader.", ["promotion", "disaster", "ignorance", "glamour"], 0, "promotion = ترقية (advancement). الجملة من تمرين الكتاب."),
    mk("bu6-q4", "The lecture was so .......... that several students nearly fell asleep.", ["dull", "glamorous", "mortifying", "cruel"], 0, "dull = ممل (synonym: boring)."),
    mk("bu6-q5", "The flood was a terrible .......... for the small village.", ["disaster", "promotion", "confidence", "glamour"], 0, "disaster = كارثة (synonym: catastrophe)."),
    mk("bu6-q6", "He was completely .......... of the danger ahead and kept walking.", ["unaware", "glamorous", "helpless", "cruelty"], 0, "unaware of = غير مدرك لـ. (مثل: completely unaware of the disaster في النص)."),
    mk("bu6-q7", "The little boy dropped the plate because he was ..........", ["clumsy", "broadened", "relaxed", "glamorous"], 0, "clumsy = أخرق، يوقع الأشياء بسهولة — Owing to my clumsiness في القصة."),
    mk("bu6-q8", "The actress looked absolutely .......... in her red evening gown.", ["glamorous", "confidence", "affection", "unaware"], 0, "glamorous = جذابة وأنيقة. الاختيارات الأخرى أسماء أو لا تناسب الصفة."),
    mk("bu6-q9", "'Chemical messengers that regulate various bodily functions' are ..........", ["hormones", "anxiety", "depression", "well-being"], 0, "hormones = هرمونات."),
    mk("bu6-q10", "'A feeling of worry or unease about something with an uncertain outcome' is ..........", ["anxiety", "depression", "well-being", "socializing"], 0, "anxiety = قلق. depression = اضطراب مزاجي مميز بالحزن وفقدان الاهتمام."),
    mk("bu6-q11", "Doctors recommend regular exercise to help you .......... good health.", ["maintain", "detain", "trap", "accept"], 0, "maintain = يحافظ على (to keep something in good condition)."),
    mk("bu6-q12", "She seemed friendly, but I think she was only interested .......... in our problems.", ["superficially", "significantly", "socially", "mentally"], 0, "superficially = من الظاهر فقط."),
    mk("bu6-q13", "Meeting new people and making friends is an important part of .......... at university.", ["socializing", "personalizing", "maintaining", "releasing"], 0, "socializing = الاندماج الاجتماعي (تمرين الكتاب)."),
    mk("bu6-q14", "After losing his job, he experienced deep sadness and was diagnosed with ..........", ["depression", "strength", "connection", "harmony"], 0, "depression = a mood disorder characterized by sadness and loss of interest."),
    mk("bu6-q15", "“Do you want to hang out?” → She asked ..........", ["if I wanted to hang out", "do I want to hang out", "that did I want to hang out", "if did I want to hang out"], 0, "Yes/No: if/whether + ترتيب جملة خبرية (بدون inversion) + ترجيع الزمن خطوة: want → wanted."),
    mk("bu6-q16", "“Where did you stay?” → He asked ..........", ["where I had stayed", "where did I stay", "where I stayed did", "if where I had stayed"], 0, "Wh-: question word + subject + verb. past simple → past perfect: had stayed."),
    mk("bu6-q17", "“Will you come to the party?”, she asked. → She asked ..........", ["if I would come to the party", "will I come to the party", "if I will come to the party", "that I would come?"], 0, "will → would، والسؤال Yes/No يحتاج if. هذا نفس مثال الكتاب."),
    mk("bu6-q18", "Find the mistake: 'She asked do I want to go shopping.' The correct form is ..........", ["She asked if I wanted to go shopping.", "She asked did I want to go shopping.", "She asked if do I want to go shopping.", "She asked that I want to go shopping."], 0, "نلغي inversion، ونستخدم if، ونرجع الزمن: if I wanted."),
    mk("bu6-q19", "Find the mistake: 'He asked me where did I want to eat.' The correct form is ..........", ["He asked me where I wanted to eat.", "He asked me where do I want to eat.", "He asked me where I want to eat did.", "He asked me if where I wanted to eat."], 0, "Reported questions: no inversion ⇒ where I wanted to eat (بدون did)."),
    mkp("bu6-q20", PASSAGE_U6_SOCIAL, "According to the passage, regular social interaction helps to ..........", ["reduce stress, boost our immune system and help us live longer", "make us forget our friends", "replace sleep", "prevent all illnesses"], 0, "نص الكتاب: Regular social interaction helps reduce stress, boost our immune system, and even helps us live longer.", "٩٠"),
  ],
};

export const bookTerm1Units: Lesson[] = [bookUnit1, bookUnit2, bookUnit3, bookUnit4, bookUnit5, bookUnit6];
