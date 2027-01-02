// Term 2 lessons built ONLY from the Ministry of Education student book, Secondary 3, 2026/2027 (second book in the same PDF).
// Source: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/English_language_Sec3_tr1.pdf
import type { Lesson, QuizQuestion } from "./types";

const mk = (id: string, question: string, options: string[], correctIndex: number, explanation: string): QuizQuestion => ({ id, question, options, correctIndex, explanation });

// نفس mk بس مع نص القراءة اللي السؤال بيتسأل عليه (زي english-book.ts).
const mkp = (
  id: string,
  passage: string,
  question: string,
  options: string[],
  correctIndex: number,
  explanation: string,
  bookPage: string,
): QuizQuestion => ({ id, passage, question, options, correctIndex, explanation, bookPage });

// نصوص القراءة من كتاب الوزارة (Term 2) — الفقرات اللي الأسئلة بتسأل عليها.
const PASSAGE_U7_AIRPORT =
  "Hazem Samir had been looking forward to his vacation in Barcelona for months. However, his trip began with what seemed like a complete disaster at Orly Airport in Paris.\n\n" +
  "It was 6:00 a.m, and the airport was already bustling with activity. Hazem arrived feeling confident – he had checked in online and printed his boarding pass the night before.\n\n" +
  "As he waited in line at a coffee shop, Hazem struck up a conversation with another traveler, Jack, who was heading to Madrid. “Flying can be stressful,” he said with a smile, “but I’ve learned that it’s better to go with the flow rather than fight against the unexpected situations.”\n\n" +
  "Jack’s advice proved valuable when they announced a two-hour delay for Hazem’s flight due to air traffic control issues. Instead of getting frustrated, Hazem used the time productively.";

const PASSAGE_U7_TOKYO =
  "Last winter, I traveled abroad for the first time. I had always dreamed of visiting Japan, and finally, the moment came.\n\n" +
  "When I arrived in Tokyo, I realized how different everything was. I had never seen such a busy airport before.\n\n" +
  "As I was walking through the streets of Tokyo, I noticed how clean and organized everything was. People had been moving quickly but politely, and even in the rush, no one pushed or shouted. I had read about this before, but experiencing it in person was completely different.";

const PASSAGE_U9_EVENT_HORIZON =
  "Imagine a place where time slows down, where light itself cannot escape. This is what happens at the edge of a black hole, a boundary called the “event horizon.” To cross it is like stepping into another world, one that no human has ever visited and perhaps never will.";

const PASSAGE_U9_TYPES =
  "Astronomers have discovered that there are different types of black holes. Stellar black holes, formed from collapsed stars, are the most common. However, there are also supermassive black holes that can be millions or billions of times heavier than our sun. These giants sit at the center of most galaxies, including our own Milky Way.\n\n" +
  "One of the most amazing things about black holes is that they can actually bend space and time around them. Einstein predicted this effect over 100 years ago, and modern technology has finally allowed us to observe it directly. In 2019, scientists captured the first photograph of a black hole’s shadow, proving many theories about these incredible objects.";

const PASSAGE_U10_HOSPITALITY =
  "Hospitality and kindness are values that are appreciated around the world, but the way they are expressed can be quite different. These differences are often linked to a country’s history, social customs, and even climate.\n\n" +
  "In many individualistic countries, like the United States, hospitality is often planned on a specific event, such as a dinner party. Kindness is often a one-on-one act shown to friends and family.\n\n" +
  "In contrast, in collectivist societies, such as those in parts of Africa, hospitality is a way of life. It’s a spontaneous, generous gesture that is extended to everyone, including strangers.";

const PASSAGE_U12_UNIVERSITY =
  "Choosing a university is one of the most important decisions that secondary students will ever make. It can influence their careers, friendships, and even the kind of lifestyle they will have in the future.\n\n" +
  "The first step is to think carefully about the subject they want to study. Choosing a subject that matches personal interests and strengths is essential, because studying something you dislike will make university life difficult.\n\n" +
  "Another important factor is location. Some students prefer to stay close to their families, while others want to experience living in a new city or even a new country. Studying abroad can give students valuable skills, such as independence and cultural awareness, but it also requires courage and financial planning.\n\n" +
  "In conclusion, there is no single “best” university for everyone. The right choice depends on personal interests, the university’s strengths, location, and the advice of trusted people.";

export const bookUnit7: Lesson = {
  id: "book-unit7",
  title: "Unit 7: At the Airport",
  status: "مكتمل",
  review: [
    { heading: "Vocabulary (from the book's Match exercise)", points: [
      "boarding pass = a document allowing you to enter the plane — بطاقة صعود الطائرة",
      "departure lounge = the waiting area before your flight — صالة المغادرة",
      "terminal = a building where passengers arrive, depart, or transfer flights — مبنى المطار",
      "security checkpoint = where your bags are examined for safety — نقطة التفتيش الأمني",
    ]},
    { heading: "Idioms in the unit", points: [
      "in hot water = in trouble or difficulty",
      "someone's heart sinks = feel disappointed or worried about something",
      "go with the flow = accept situations as they happen without trying to control them",
      "update someone on something = to provide someone with the latest news or information",
    ]},
    { heading: "Grammar: Past Perfect", points: [
      "Form: Subject + had + past participle.",
      "Shows that a completed action happened before another action or a specific point in the past. It puts past events in the correct order.",
      "e.g. When I got to the station, the train had already left. (Action 1 earlier: the train left. Action 2 later: I got to the station.)",
      "Common time words: before, after, by the time, already, just.",
    ]},
    { heading: "Grammar: Past Perfect Continuous", points: [
      "Form: Subject + had been + verb + -ing.",
      "Emphasizes the duration of an action in progress up to another point in the past.",
      "e.g. She was exhausted because she had been running for an hour.",
      "Time expressions: for two hours, all morning, since 9 a.m.",
    ]},
  ],
  quiz: [
    mk("bu7-q1", "In the book, 'boarding pass' is defined as ..........", ["a document allowing you to enter the plane", "a building where passengers arrive, depart, or transfer flights", "the waiting area before your flight", "where your bags are examined for safety"], 0, "تمرين Match في الكتاب: boarding pass = a document allowing you to enter the plane."),
    mk("bu7-q2", "A 'departure lounge' is ..........", ["the waiting area before your flight", "a document allowing you to enter the plane", "a place where your bags are examined", "a building for transferring flights"], 0, "من تمرين الكتاب: departure lounge = the waiting area before your flight."),
    mk("bu7-q3", "A 'terminal' is a building where passengers ..........", ["arrive, depart, or transfer flights", "wait for friends only", "buy souvenirs only", "park their cars only"], 0, "من تمرين الكتاب: terminal = a building where passengers arrive, depart, or transfer flights."),
    mk("bu7-q4", "The 'security checkpoint' is the place where ..........", ["your bags are examined for safety", "you collect your boarding pass", "you wait before your flight", "you buy your ticket"], 0, "من تمرين الكتاب: security checkpoint = where your bags are examined for safety."),
    mk("bu7-q5", "When I forgot my passport at home, I knew I was ..........", ["in hot water", "going with the flow", "heart sinking", "updating someone"], 0, "in hot water = in trouble or difficulty (تعبير من الكتاب). الجملة من تمرين الكتاب."),
    mk("bu7-q6", "The weather changed our picnic plans, but we decided to ..........", ["go with the flow", "be in hot water", "update them", "sink"], 0, "go with the flow = accept situations as they happen without trying to control them."),
    mk("bu7-q7", "Hazem felt his heart sink when the security officer told him to throw away the perfume. 'Someone's heart sinks' means ..........", ["they feel disappointed or worried about something", "they feel very happy", "they become tired", "they fall asleep"], 0, "من قائمة التعبيرات: someone's heart sinks = feel disappointed or worried about something."),
    mk("bu7-q8", "'Update someone on something' means ..........", ["to provide someone with the latest news or information", "to change someone's job", "to forget something", "to check in online"], 0, "من قائمة التعبيرات في الكتاب: Update someone on something = To provide someone with the latest news or information."),
    mkp("bu7-q9", PASSAGE_U7_AIRPORT, "In the story 'A Traveler's Airport Journey', Hazem arrived at the airport at ..........", ["6:00 a.m.", "4:00 a.m.", "8:00 a.m.", "10:00 a.m."], 0, "النص: It was 6:00 a.m, and the airport was already bustling with activity.", "١٤"),
    mk("bu7-q10", "What caused Hazem's problem at the security checkpoint?", ["He had a bottle of perfume in his carry-on bag.", "He forgot his passport.", "He was late.", "He didn't have a boarding pass."], 0, "النص: he had packed his favorite bottle of perfume in his carry-on bag, forgetting the liquid restrictions."),
    mk("bu7-q11", "How long was the delay of Hazem's flight?", ["Two hours", "One hour", "Three hours", "Four hours"], 0, "النص: they announced a two-hour delay for Hazem's flight due to air traffic control issues."),
    mkp("bu7-q12", PASSAGE_U7_AIRPORT, "Which statement is TRUE about Hazem and Jack?", ["Hazem talked to Jack, who was heading to Madrid.", "Jack was traveling to Barcelona with Hazem.", "Jack was a security officer.", "Hazem met Jack at the check-in counter."], 0, "النص: Hazem struck up a conversation with another traveler, Jack, who was heading to Madrid. وجهة Hazem برشلونة، فالثانية خطأ.", "١٥"),
    mkp("bu7-q13", PASSAGE_U7_AIRPORT, "According to Jack, it is better to ..........", ["go with the flow rather than fight against unexpected situations", "arrive after the gate closes", "avoid flying", "complain to the staff"], 0, "نصيحة Jack في النص: it's better to go with the flow rather than fight against the unexpected situations.", "١٥"),
    mk("bu7-q14", "Choose the correct form: The traveler realized that there .......... a problem with his flight.", ["had been", "were", "is", "has been"], 0, "realized في الماضي، والمشكلة حدثت قبله ⇒ Past Perfect: had been. (تمرين الكتاب)"),
    mk("bu7-q15", "Choose the correct form: After the traveler .......... his passport over, the attendant checked the system.", ["had handed", "has handed", "hand", "had been handed"], 0, "فعلان في الماضي: الأول (handed) قبل الثاني (checked) ⇒ had + p.p. وhad been handed مبني للمجهول لا يناسب (the traveler هو من سلّم)."),
    mk("bu7-q16", "They .......... video games for three hours when their mom called them for dinner.", ["had been playing", "played", "had played", "have been playing"], 0, "المدة (for three hours) حتى لحظة ماضية ⇒ Past Perfect Continuous: had been + -ing. (تمرين الكتاب)"),
    mk("bu7-q17", "She was exhausted because she .......... for an hour.", ["had been running", "has run", "was ran", "runs"], 0, "مثال الكتاب: She was exhausted because she had been running for an hour. التركيز على المدة ⇒ had been + -ing."),
    mk("bu7-q18", "Find the mistake: 'We had been finished our homework before our friends came over.'", ["had been finished → had finished", "before → after", "came → come", "homework → homeworks"], 0, "Past Perfect = had + p.p. (had finished). had been finished ليست صيغة صحيحة هنا. (تمرين Find and correct في الكتاب)"),
    mkp("bu7-q19", PASSAGE_U7_TOKYO, "In the Tokyo passage, the writer traveled abroad for the first time to ..........", ["Japan", "China", "South Korea", "Thailand"], 0, "النص: I had always dreamed of visiting Japan ... When I arrived in Tokyo.", "٢١"),
    mkp("bu7-q20", PASSAGE_U7_TOKYO, "The writer noticed that the streets of Tokyo were ..........", ["clean and organized", "noisy and crowded with shouting", "dirty but friendly", "empty and dark"], 0, "النص: I noticed how clean and organized everything was. (الإجابة في الكتاب: cleanliness and organization)", "٢١"),
  ],
};

export const bookUnit8: Lesson = {
  id: "book-unit8",
  title: "Unit 8: A Journey Through Time",
  status: "مكتمل",
  review: [
    { heading: "Vocabulary: Lesson 1 (The Crossroads of Civilizations)", points: [
      "geographical = related to the physical features of the earth's surface",
      "strategically = in a way that is important for planning and advantage in position",
      "peninsula = a piece of land almost surrounded by water but connected to the mainland",
      "maritime = related to the sea, shipping, or navigation",
      "confluence = coming together of two rivers or streams",
    ]},
    { heading: "Vocabulary: Lesson 2 (Hammurabi) and Lesson 4 (Ancient China)", points: [
      "fertile (soil) = land where crops grow easily; irrigation = bringing water from rivers to fields; scribe = a person who writes records; ziggurat = a temple that rises high into the sky; foundation = a strong base",
      "dynasty = a ruler's family line",
      "innovation = the act of creating something new",
      "Silk Road = a long-distance trade route connecting East and West",
      "terracotta = a type of baked clay used for sculptures",
      "porcelain = fine ceramic material used for art and dishes",
    ]},
    { heading: "Grammar: Active and Passive Voice", points: [
      "Active: Subject + verb + object. The subject performs the action. e.g. Engineers built the canal.",
      "Passive: Subject + be + past participle (+ by + agent). The subject receives the action. e.g. The canal was built by engineers.",
      "Use the passive when the agent is unknown (The pyramid was constructed thousands of years ago), unimportant (Cotton is grown in the Nile Delta), obvious (The criminal was arrested), or in formal/scientific writing.",
      "Use the active voice when the subject is important or performs the action.",
    ]},
    { heading: "Facts from the reading texts", points: [
      "Egypt connects three continents: Africa, Asia and Europe. The Sinai Peninsula is Egypt's only land bridge to Asia.",
      "The Suez Canal was completed in 1869 and created a direct water route between Europe and Asia.",
      "The Nile flows north for over 4,000 miles and created the fertile Nile Delta.",
      "Ancient China was called The Middle Kingdom. Paper, printing, gunpowder and the compass came from China. The Terracotta Army guards the tomb of China's first emperor, Qin Shi Huang.",
    ]},
  ],
  quiz: [
    mk("bu8-q1", "'A piece of land almost surrounded by water but connected to the mainland' is a ..........", ["peninsula", "confluence", "dynasty", "foundation"], 0, "من تمرين Match في الكتاب: peninsula = a piece of land almost surrounded by water but connected to the mainland (مثل شبه جزيرة سيناء)."),
    mk("bu8-q2", "'Maritime' means ..........", ["related to the sea, shipping, or navigation", "related to the physical features of the earth", "coming together of two rivers", "a ruler's family line"], 0, "من تمرين الكتاب: maritime = related to the sea, shipping, or navigation."),
    mk("bu8-q3", "The 'confluence' of two rivers is ..........", ["their coming together", "their length", "their flooding", "their delta"], 0, "confluence = coming together of two rivers or streams. (الكتاب)"),
    mk("bu8-q4", "'Strategically' means ..........", ["in a way that is important for planning and advantage in position", "in a way related to the sea", "in a very quick way", "in a way that is old"], 0, "من تمرين الكتاب: strategically = in a way that is important for planning and advantage in position."),
    mk("bu8-q5", "The Sinai Peninsula connects Egypt to ..........", ["Asia", "north Africa", "south Africa", "western Europe"], 0, "النص: The Sinai Peninsula is Egypt's only land bridge to Asia and beyond."),
    mk("bu8-q6", "The Suez Canal was completed in ..........", ["1869", "1769", "1969", "2009"], 0, "النص: The Suez Canal, completed in 1869, revolutionized global trade."),
    mk("bu8-q7", "The Nile River flows north for over .......... miles.", ["4,000", "2,000", "3,000", "5,000"], 0, "النص: flowing north for over 4,000 miles from East Africa."),
    mk("bu8-q8", "Ancient farmers used .......... systems to bring water from rivers to their fields.", ["irrigation", "ziggurat", "scribe", "foundation"], 0, "الجملة من تمرين الكتاب (fertile - foundation - scribe - ziggurat - irrigation): irrigation systems تنقل المياه من الأنهار للحقول."),
    mk("bu8-q9", "In Mesopotamia, a .......... was responsible for writing records on clay tablets.", ["scribe", "ziggurat", "foundation", "irrigation"], 0, "scribe = كاتب يسجل السجلات. الجملة من تمرين الكتاب."),
    mk("bu8-q10", "The new school was built on a strong stone ..........", ["foundation", "scribe", "ziggurat", "irrigation"], 0, "foundation = الأساس. الجملة من تمرين الكتاب."),
    mk("bu8-q11", "Choose the passive sentence.", ["The Suez Canal was opened in 1869.", "Egypt borders three countries.", "Tourists visit the Pyramids every year.", "Engineers built the canal."], 0, "Passive = be + past participle: was opened. باقي الجمل Active (تمرين Label في الكتاب)."),
    mk("bu8-q12", "The new library .......... last year.", ["was built", "was building", "built", "builds"], 0, "المكتبة لا تبني نفسها ⇒ مبني للمجهول في الماضي: was + built. (تمرين الكتاب)"),
    mk("bu8-q13", "The concert .......... by thousands of fans.", ["was enjoyed", "enjoyed", "is enjoying", "was enjoying"], 0, "وجود by + agent و the concert هو المفعول ⇒ was enjoyed. (تمرين الكتاب)"),
    mk("bu8-q14", "The packages .......... by the delivery service.", ["are being delivered", "delivered", "are delivering", "is delivered"], 0, "الفاعل جمع (packages) والفعل مستمر مبني للمجهول ⇒ are being delivered. (تمرين الكتاب)"),
    mk("bu8-q15", "Change into the passive: 'Ferdinand de Lesseps designed the Suez Canal.'", ["The Suez Canal was designed by Ferdinand de Lesseps.", "The Suez Canal designed by Ferdinand de Lesseps.", "The Suez Canal is designed by Ferdinand de Lesseps.", "Ferdinand de Lesseps was designed the Suez Canal."], 0, "Past Simple Active ⇒ Passive: was + p.p. + by + agent. (تمرين الكتاب)"),
    mk("bu8-q16", "Find the mistake: 'Many tourists are visited the Nile River every year.'", ["are visited → visit", "every → each", "Nile → Niles", "tourists → tourist"], 0, "الفاعل هنا السياح وهم يقومون بالزيارة، فالجملة Active: visit. (تمرين Find and correct في الكتاب)"),
    mk("bu8-q17", "The Great Wall of China was built mainly to ..........", ["protect China against invasions", "trade goods", "show wealth and power", "support agriculture"], 0, "النص: the Great Wall, built to protect its people from northern invasions."),
    mk("bu8-q18", "Which invention did NOT come from Ancient China?", ["Steam engine", "Compass", "Gunpowder", "Printing"], 0, "النص: Paper, printing, gunpowder, and the compass all originated here. المحرك البخاري ليس منها."),
    mk("bu8-q19", "The Terracotta Army was created to ..........", ["guard a tomb", "fight in battle", "protect the Great Wall", "teach soldiers"], 0, "النص: thousands of life-sized clay soldiers built to guard the tomb of China's first emperor, Qin Shi Huang."),
    mk("bu8-q20", "A 'dynasty' is ..........", ["a ruler's family line", "a long-distance trade route", "fine ceramic material", "a type of baked clay"], 0, "من تمرين الكتاب: dynasty = a ruler's family line (Shang, Zhou, Han)."),
  ],
};

export const bookUnit9: Lesson = {
  id: "book-unit9",
  title: "Unit 9: The Universe's Mysteries",
  status: "مكتمل",
  review: [
    { heading: "Vocabulary: Lesson 1 and Lesson 2", points: [
      "boundary = the edge or limit of an area",
      "dimension = a measurement or aspect of something",
      "opportunity = a chance to do something",
      "curiosity = a strong desire to know or learn something",
      "mystery = something that is difficult to explain or understand",
      "invisible = something that cannot be seen; trapdoor = a secret or hidden door; horizon = the line where the earth or the sky seem to meet",
    ]},
    { heading: "Vocabulary: Lesson 4 (The Mystery of Black Holes)", points: [
      "universe = everything that exists: space, time, matter, and energy",
      "cosmos = another word for the universe, often used in poetry or science",
      "gravity = the force that pulls objects toward each other, like Earth pulling us down",
      "galaxy = a huge system of stars, gas, and dust held together by gravity",
      "Milky Way = the galaxy that contains our Solar System",
      "singularity = the point in a black hole where matter is crushed to infinite density",
      "event horizon = the point of no return: nothing can escape once it passes this boundary",
    ]},
    { heading: "Grammar: to-infinitive vs. gerund", points: [
      "Verbs + infinitive (to + base verb): want, need, hope, plan, decide, agree, refuse, offer, promise, seem, appear, tend. e.g. Scientists want to discover more about black holes.",
      "Verbs + gerund (verb + -ing): enjoy, finish, avoid, suggest, practice, consider, imagine, mind, risk. e.g. I enjoy reading about space exploration.",
      "remember to + base = don't forget (future action); remember + -ing = recall a past action.",
      "stop to + base = pause in order to do something; stop + -ing = quit the activity.",
      "try to + base = make an effort; try + -ing = experiment with a method.",
      "begin, start, continue, like, love, hate, prefer + to + base or -ing with the same meaning.",
    ]},
    { heading: "Facts from the reading text", points: [
      "Most black holes form when massive stars, at least 20 times heavier than our sun, reach the end of their lives and collapse under their own gravity in less than a second.",
      "Stellar black holes (from collapsed stars) are the most common. Supermassive black holes can be millions or billions of times heavier than the sun and sit at the center of most galaxies, including the Milky Way.",
      "Black holes bend space and time. In 2019, scientists captured the first photograph of a black hole's shadow.",
      "Black holes help control how galaxies form and evolve.",
    ]},
  ],
  quiz: [
    mk("bu9-q1", "'A strong desire to know or learn something' is called ..........", ["curiosity", "boundary", "opportunity", "dimension"], 0, "من تمرين الكتاب: curiosity = a strong desire to know or learn something."),
    mk("bu9-q2", "'The edge or limit of an area' is a ..........", ["boundary", "mystery", "dimension", "curiosity"], 0, "من تمرين الكتاب: boundary = the edge or limit of an area."),
    mk("bu9-q3", "'Something that is difficult to explain or understand' is a ..........", ["mystery", "opportunity", "boundary", "dimension"], 0, "من تمرين الكتاب: mystery = something that is difficult to explain or understand."),
    mk("bu9-q4", "The word 'invisible' means ..........", ["something that cannot be seen", "a secret or hidden door", "the line where the earth and sky seem to meet", "a strong desire to learn"], 0, "من تمرين الكتاب (Lesson 2): invisible = something that cannot be seen."),
    mk("bu9-q5", "'Horizon' is ..........", ["the line where the earth or the sky seem to meet", "a secret or hidden door", "something that cannot be seen", "the edge of a galaxy"], 0, "من تمرين الكتاب: horizon = the line where the earth or the sky seem to meet."),
    mkp("bu9-q6", PASSAGE_U9_EVENT_HORIZON, "The 'event horizon' is described in the passage as ..........", ["the edge of a black hole", "the beginning of time", "a new galaxy", "a type of star"], 0, "إجابة الكتاب: the event horizon = the edge of a black hole (a point of no return).", "٣٨"),
    // سؤال استماع (حوار «Myth or Fact?») مش سؤال قراءة: مفيش نص مكتوب في كتاب الطالب،
    // فمش بيدخل ورقة امتحان (الورقة مفيهاش صوت). بيفضل في كويز الدرس.
    { ...mk("bu9-q7", "Which statement about black holes is a MYTH, according to the 'Myth or Fact?' dialogue?", ["Black holes swallow everything in space.", "Black holes only pull in things that get very close.", "If the Sun became a black hole, Earth would stay in orbit.", "The event horizon is the edge of a black hole."], 0, "الحوار في الكتاب: Student B says 'That's a myth! They only pull in things that get very close.'"), paperEligible: false },
    // سؤال استماع (بث إذاعي) — نفس السبب: مفيش نص مكتوب، فمش بيدخل ورقة امتحان.
    { ...mk("bu9-q8", "According to the broadcast, black holes are important because ..........", ["they keep galaxies together", "they destroy all light", "they create new planets", "they replace stars"], 0, "إجابة تمرين الاستماع في الكتاب: They keep galaxies together."), paperEligible: false },
    mk("bu9-q9", "Scientists refuse .......... without evidence.", ["to guess", "guessed", "to guessing", "guess"], 0, "refuse من أفعال الـ infinitive ⇒ to guess. (تمرين الكتاب)"),
    mk("bu9-q10", "Many people enjoy .......... black holes as portals.", ["imagining", "to imagine", "to imagining", "imagine"], 0, "enjoy من أفعال الـ gerund ⇒ imagining. (تمرين الكتاب)"),
    mk("bu9-q11", "Astronomers hope .......... new discoveries soon.", ["to reveal", "revealing", "to revealing", "reveal"], 0, "hope + to + base verb ⇒ to reveal. (تمرين الكتاب)"),
    mk("bu9-q12", "Experts avoid .......... unproven theories.", ["making", "to make", "to making", "make"], 0, "avoid من أفعال الـ gerund ⇒ making. (تمرين الكتاب)"),
    mk("bu9-q13", "Do you mind .......... this theory again?", ["explaining", "to explain", "to explaining", "explain"], 0, "mind + gerund ⇒ explaining. (تمرين الكتاب)"),
    mk("bu9-q14", "I can't imagine .......... on another planet.", ["living", "to live", "to living", "live"], 0, "imagine + gerund ⇒ living. (تمرين الكتاب)"),
    mk("bu9-q15", "'He stopped to observe the stars.' means he ..........", ["paused in order to observe the stars", "quit observing the stars", "forgot the stars", "tried to observe the stars"], 0, "قاعدة الكتاب: stop + to + verb = pause in order to do something. أما stop + -ing فتعني ترك النشاط."),
    mk("bu9-q16", "Most black holes are created when ..........", ["massive stars at least 20 times heavier than our sun reach the end of their lives", "two galaxies meet", "planets cool down", "a comet hits a star"], 0, "النص: Most black holes are created when massive stars, at least 20 times heavier than our sun, reach the end of their lives."),
    mkp("bu9-q17", PASSAGE_U9_TYPES, "Which is true about supermassive black holes?", ["They are typically found at the center of galaxies.", "They are formed from the collapse of a single star.", "They are the most common type.", "They are smaller than stellar black holes."], 0, "إجابة الكتاب: They are typically found at the center of galaxies (النص: sit at the center of most galaxies).", "٤٤"),
    mk("bu9-q18", "What is the 'singularity' of a black hole?", ["The point where a star's mass is compressed into an extremely small point", "A region where stars are formed", "A black hole with a mass greater than our sun", "The boundary that light cannot cross"], 0, "إجابة الكتاب والنص: all the star's mass is compressed into an extremely small point called a singularity. الحد الذي لا يخرج منه الضوء هو event horizon."),
    mkp("bu9-q19", PASSAGE_U9_TYPES, "What happened in 2019, according to the text?", ["Scientists captured the first photograph of a black hole's shadow.", "The first black hole was discovered.", "Einstein predicted black holes.", "A black hole was created in a laboratory."], 0, "النص: In 2019, scientists captured the first photograph of a black hole's shadow, proving many theories.", "٤٥"),
    mk("bu9-q20", "Our Solar System is part of a large spiral .......... of stars and planets, called the Milky Way.", ["galaxy", "singularity", "gravity", "event horizon"], 0, "galaxy = huge system of stars, gas, and dust held together by gravity. (تمرين الكتاب)"),
  ],
};

export const bookUnit10: Lesson = {
  id: "book-unit10",
  title: "Unit 10: Peoples' Hospitality and Kindness",
  status: "مكتمل",
  review: [
    { heading: "Vocabulary: Lesson 1 and Lesson 2", points: [
      "politeness = respectful and well-mannered behavior",
      "hospitality = friendly and welcoming treatment of guests",
      "gesture = a movement or action that expresses a feeling",
      "compliment = a positive remark about someone",
      "generosity = the quality of giving more than expected",
      "thoughtful = a kind and caring person, showing you are thinking about what someone else needs",
      "backpacking = traveling with your clothes and things in a large backpack, usually on a budget",
      "unhesitatingly = without stopping to think, doing something right away because you are happy to help",
    ]},
    { heading: "Grammar: Relative pronouns and relative clauses", points: [
      "who = people; whom = people (more formal, as an object); whose = possession; which = things or animals; that = people, things or animals; when = time; where = places.",
      "Defining clauses give essential information, with no commas: The students who study hard always get good marks.",
      "Non-defining clauses add extra information, with commas, and cannot use 'that': My brother, who studies hard, always gets high marks.",
      "The relative pronoun can be omitted when it is the object: The book (that) I bought is interesting.",
      "Past participle instead of a passive relative clause: The car stolen last night has been found. Present participle instead of an active one: The man talking to my father is my teacher.",
    ]},
    { heading: "Facts from the reading text 'Welcoming Strangers'", points: [
      "In individualistic countries like the United States, hospitality is often planned for a specific event, and kindness is often a one-on-one act shown to friends and family.",
      "In collectivist societies, such as parts of Africa, hospitality is a way of life: a spontaneous, generous gesture extended to everyone, including strangers.",
      "In Morocco, refusing a host's offer of mint tea is seen as rude. Finishing all the food on your plate shows that you enjoyed the meal in many cultures.",
      "Differences in hospitality are linked to a country's history, social customs, and climate.",
    ]},
    { heading: "Diary writing", points: [
      "A diary has: date and day, greeting (Dear diary), an introduction, a body with events and feelings, and a conclusion with a closing thought or wish.",
    ]},
  ],
  quiz: [
    mk("bu10-q1", "'Friendly and welcoming treatment of guests' is ..........", ["hospitality", "politeness", "generosity", "compliment"], 0, "من تمرين الكتاب: hospitality = friendly and welcoming treatment of guests."),
    mk("bu10-q2", "'Respectful and well-mannered behavior' is ..........", ["politeness", "generosity", "gesture", "compliment"], 0, "من تمرين الكتاب: politeness = respectful and well-mannered behavior."),
    mk("bu10-q3", "A 'gesture' is ..........", ["a movement or action that expresses a feeling", "a positive remark about someone", "the quality of giving more than expected", "a kind of food"], 0, "من تمرين الكتاب: gesture = a movement or action that expresses a feeling."),
    mk("bu10-q4", "'The quality of giving more than expected' is ..........", ["generosity", "politeness", "hospitality", "gesture"], 0, "من تمرين الكتاب: generosity = the quality of giving more than expected."),
    mk("bu10-q5", "A 'compliment' is ..........", ["a positive remark about someone", "a respectful behavior", "a welcoming treatment", "a movement that expresses a feeling"], 0, "من تمرين الكتاب: compliment = a positive remark about someone."),
    mk("bu10-q6", "A 'thoughtful' person is ..........", ["kind and caring, thinking about what someone else needs", "always in a hurry", "afraid of strangers", "very rich"], 0, "من تمرين الكتاب: thoughtful = a kind and caring person, showing you are thinking about what someone else needs."),
    mk("bu10-q7", "'Backpacking' means ..........", ["traveling with your things in a large backpack, usually on a budget", "carrying heavy books to school", "flying first class", "staying in luxury hotels"], 0, "من تمرين الكتاب: backpacking = traveling with your clothes and things in a large backpack, usually on a budget."),
    mk("bu10-q8", "'Unhesitatingly' means ..........", ["without stopping to think, doing something right away because you are happy to help", "very slowly and carefully", "angrily", "with fear"], 0, "من تمرين الكتاب: unhesitatingly = without stopping to think, doing something right away because you are happy to help."),
    mk("bu10-q9", "The family .......... invited me for dinner was incredibly kind.", ["who", "whose", "which", "where"], 0, "family هنا أشخاص ⇒ who. (تمرين الكتاب)"),
    mk("bu10-q10", "Istanbul, .......... is Turkey's largest city, is famous for its hospitality.", ["which", "who", "whose", "where"], 0, "Istanbul مدينة (شيء) وبين فاصلتين (non-defining) ⇒ which. ولا نستخدم that هنا. (تمرين الكتاب)"),
    mk("bu10-q11", "The guest house .......... we stayed had a very friendly owner.", ["where", "who", "whose", "whom"], 0, "guest house مكان ⇒ where (we stayed there). (تمرين الكتاب)"),
    mk("bu10-q12", "The woman .......... daughter speaks English helped translate for us.", ["whose", "who", "which", "where"], 0, "daughter تخص المرأة ⇒ whose (ملكية). (تمرين الكتاب)"),
    mk("bu10-q13", "The moment .......... I arrived, they offered me tea and food.", ["when", "where", "who", "whose"], 0, "moment وقت ⇒ when. (تمرين الكتاب)"),
    mk("bu10-q14", "Find the mistake: 'The man which helped me was very kind.'", ["which → who", "helped → help", "very → much", "kind → kindly"], 0, "man شخص ⇒ who (أو that). which للأشياء. (تمرين Find and correct في الكتاب)"),
    mk("bu10-q15", "Find the mistake: 'The woman whose her house we stayed in was like a mother to us.'", ["whose her → whose", "stayed → stay", "was → were", "like → as"], 0, "whose يغني عن her (ضمير الملكية مكرر). (تمرين الكتاب)"),
    mk("bu10-q16", "Which sentence uses a non-defining relative clause correctly?", ["My brother, who studies hard, always gets high marks.", "My brother, that studies hard, always gets high marks.", "My brother who studies hard, always gets high marks.", "My brother, whom studies hard, always gets high marks."], 0, "النوع non-defining بفاصلتين ولا نستخدم فيه that (مثال الكتاب: My brother, who studies hard, always gets high marks)."),
    mkp("bu10-q17", PASSAGE_U10_HOSPITALITY, "According to the passage 'Welcoming Strangers', hospitality in individualistic societies is ..........", ["often planned for a specific event", "a spontaneous way of life", "never shown to friends", "only for strangers"], 0, "النص: In many individualistic countries ... hospitality is often planned on a specific event, such as a dinner party. بينما في collectivist societies هي way of life.", "٦٤"),
    mk("bu10-q18", "In Morocco, refusing a host's offer of .......... is seen as rude.", ["mint tea", "coffee", "juice", "bread"], 0, "النص: In Morocco, for instance, refusing a host's offer of mint tea is seen as rude."),
    mkp("bu10-q19", PASSAGE_U10_HOSPITALITY, "According to the passage, the differences in how hospitality is expressed are linked to ..........", ["a country's history, social customs, and climate", "language only", "food habits only", "government rules"], 0, "النص: These differences are often linked to a country's history, social customs, and even climate.", "٦٤"),
  ],
};

export const bookUnit11: Lesson = {
  id: "book-unit11",
  title: "Unit 11: Literature",
  status: "مكتمل",
  review: [
    { heading: "Types of literature (Lesson 1 reading)", points: [
      "Novels are long, detailed works of fiction that explore characters' inner thoughts and personal struggles.",
      "Poetry uses rhythm, imagery, and carefully chosen words to capture emotions in a powerful and often musical way.",
      "Drama is written to be performed. Through dialog and action, plays bring stories to life on stage.",
      "Folktales are traditional stories passed from one generation to another. They carry lessons or morals, like honesty, kindness, or bravery, and connect us with our cultural roots.",
      "Essays are shorter works of non-fiction, usually written to explain an idea or argue a point.",
    ]},
    { heading: "Vocabulary: Lesson 2 (Voices in Literature)", points: [
      "escape = a way to get free from daily life or problems",
      "discipline = control and regular practice",
      "isolating = the act of being alone or cut off",
      "feedback = response or opinion given about your work",
      "rejection = the refusal or failure to accept something",
    ]},
    { heading: "Grammar: Comparative and superlative adjectives", points: [
      "Comparative (2 things): add -er to short adjectives (tall → taller) or use more before long ones (more beautiful); use than. e.g. Ali is taller than Omar.",
      "Superlative (3 or more): add -est (tallest) or use most (most beautiful), usually with the. e.g. This is the most interesting book.",
      "Irregular: good → better → best.",
      "Absolute adjectives (perfect, unique, dead, married, empty) don't usually take more/most.",
      "The + comparative ..., the + comparative: The sooner, the better.",
      "To intensify a comparative use much, a lot, far, a little, a bit, slightly: Gold is much more expensive than silver.",
    ]},
    { heading: "The poem 'I Wandered Lonely as a Cloud' (William Wordsworth)", points: [
      "The poet walks alone and suddenly sees a field of golden daffodils moving in the breeze. The scene fills him with joy.",
      "Later, whenever he feels lonely, he remembers the daffodils and feels peaceful again.",
      "The cheerful tone comes from bright images of flowers, light, and movement. Rhyme in the excerpt: cloud / crowd, hills / daffodils, trees / breeze.",
      "The main theme is the celebration of nature and the human spirit.",
    ]},
  ],
  quiz: [
    mk("bu11-q1", "Novels usually focus on ..........", ["detailed stories and characters", "songs and rhythm", "stage performance only", "short facts and opinions"], 0, "إجابة الكتاب: Novels usually focus on detailed stories and characters. (النص: long, detailed works of fiction)"),
    mk("bu11-q2", "Poetry expresses emotions mainly through ..........", ["rhythm and imagery", "action and dialog", "music and dance", "long descriptions"], 0, "إجابة الكتاب: rhythm and imagery. (النص: Poetry uses rhythm, imagery, and carefully chosen words)"),
    mk("bu11-q3", "Folktales are important because they ..........", ["teach morals and preserve culture", "are always funny", "are based only on facts", "are written by famous authors"], 0, "إجابة الكتاب. النص: Folktales ... carry lessons or morals and connect us with our cultural roots."),
    mk("bu11-q4", "Essays are usually written to ..........", ["argue an idea or explain something", "be performed on stage", "tell a love story", "show rhythm and rhyme"], 0, "إجابة الكتاب. النص: Essays ... usually written to explain an idea or argue a point."),
    mk("bu11-q5", "Drama is written to be ..........", ["performed", "sung", "memorized only", "translated"], 0, "النص: Drama is written to be performed. Through dialog and action, plays bring stories to life on stage."),
    mk("bu11-q6", "'Control and regular practice' is ..........", ["discipline", "feedback", "rejection", "escape"], 0, "من تمرين الكتاب: discipline = control and regular practice."),
    mk("bu11-q7", "'Response or opinion given about your work' is ..........", ["feedback", "rejection", "isolating", "discipline"], 0, "من تمرين الكتاب: feedback = response or opinion given about your work."),
    mk("bu11-q8", "'The refusal or failure to accept something' is ..........", ["rejection", "escape", "feedback", "discipline"], 0, "من تمرين الكتاب: rejection = the refusal or failure to accept something."),
    mk("bu11-q9", "'A way to get free from daily life or problems' is an ..........", ["escape", "isolation", "discipline", "feedback"], 0, "من تمرين الكتاب: escape = a way to get free from daily life or problems."),
    mk("bu11-q10", "This movie is .......... than the one we saw yesterday.", ["more exciting", "most exciting", "excitinger", "the more exciting"], 0, "مقارنة بين شيئين + than + صفة طويلة ⇒ more exciting. (تمرين الكتاب)"),
    mk("bu11-q11", "Ahmed is the .......... student in the class.", ["tallest", "tall", "taller", "most tall"], 0, "مقارنة بين 3 أو أكثر + the ⇒ superlative: tallest. (تمرين الكتاب)"),
    mk("bu11-q12", "This exam was .......... than the last one.", ["better", "best", "good", "more good"], 0, "good صفة شاذة: better (مقارنة) / best (تفضيل). وهنا than ⇒ better. (تمرين الكتاب)"),
    mk("bu11-q13", "Of all the shops, this one is the ..........", ["cheapest", "cheaper", "cheap", "most cheap"], 0, "of all + the ⇒ superlative: cheapest. (تمرين الكتاب)"),
    mk("bu11-q14", "Which adjective does NOT usually take more/most?", ["unique", "tall", "beautiful", "expensive"], 0, "قاعدة الكتاب: الصفات المطلقة (perfect, unique, dead, married, empty) لا تأخذ more/most."),
    mk("bu11-q15", "'The sooner, the better.' follows the structure ..........", ["the + comparative ..., the + comparative", "the + superlative ..., the + superlative", "more + base + than", "as + adjective + as"], 0, "قاعدة الكتاب: Structure: the + comparative ..., the + comparative (e.g. The more you study, the easier the test becomes)."),
    mk("bu11-q16", "Gold is .......... more expensive than silver.", ["much", "most", "very", "too"], 0, "لتقوية المقارنة نستخدم much / a lot / far قبل الـ comparative. المثال من الكتاب: Gold is much more expensive than silver."),
    mk("bu11-q17", "In 'I Wandered Lonely as a Cloud', the daffodils are moving in the ..........", ["breeze", "storm", "darkness", "silence"], 0, "النص: a field of golden daffodils moving in the breeze. (إجابة الكتاب: breeze, creating a lively, joyful scene)"),
    mk("bu11-q18", "When the poet feels lonely, he remembers the daffodils and feels ..........", ["peaceful", "angry", "confused", "sad"], 0, "النص: Later, whenever he feels lonely, he remembers the daffodils and feels peaceful again."),
    mk("bu11-q19", "The main theme of the poem is the celebration of nature and ..........", ["the human spirit's ability to find joy", "the need to travel far", "the dangers of living in the wild", "the importance of writing every day"], 0, "إجابة الكتاب والنص: The poem's main feature is its celebration of nature and the human spirit."),
    mk("bu11-q20", "Which pair rhymes in the excerpt from the poem?", ["cloud / crowd", "hills / lake", "trees / lonely", "golden / floats"], 0, "الكتاب: Wordsworth used rhyme: cloud / crowd, hills / daffodils, trees / breeze."),
  ],
};

export const bookUnit12: Lesson = {
  id: "book-unit12",
  title: "Unit 12: University Life",
  status: "مكتمل",
  review: [
    { heading: "Vocabulary: Lesson 1 (choosing a university)", points: [
      "reputation = the opinion people have about something or someone",
      "independence = freedom to make your own decisions",
      "cultural awareness = knowledge about different traditions and lifestyles",
      "career = a job or professional path in life",
      "counselor = a person who gives advice and guidance",
    ]},
    { heading: "Vocabulary: Lesson 2 (Apprenticeships)", points: [
      "apprenticeship = a period of training in a job",
      "terrified = very scared",
      "rehearsal = practice before the final performance",
      "inspiring = motivating and encouraging",
    ]},
    { heading: "Grammar: Question tags", points: [
      "A question tag is a short question added to the end of a sentence to check information (You're Egyptian, aren't you?) or ask for agreement (This movie is great, isn't it?).",
      "Positive sentence → negative tag: He can swim, can't he? Negative sentence → positive tag: She isn't here, is she?",
      "Use the same auxiliary verb as in the sentence. If there is no auxiliary, use do/does/did: You like football, don't you? He went to Cairo, didn't he?",
      "I am → aren't I?: I'm late, aren't I?",
      "Everyone/everybody → singular verb but plural pronoun: Everyone knows the answer, don't they?",
      "Let's → shall we?: Let's go out, shall we?",
      "Imperatives → will you / won't you?: Clean your room, will you?",
    ]},
    { heading: "Reading: choosing a university", points: [
      "Choosing a university can influence careers, friendships and lifestyle, so students should take their time.",
      "Steps: think about the subject first (match interests and strengths), then consider the university itself (reputation, libraries, sports facilities, international opportunities), then location, and finally ask for advice (teachers, parents, career counselors, older students).",
      "Studying abroad can give valuable skills such as independence and cultural awareness, but it requires courage and financial planning.",
      "There is no single 'best' university for everyone.",
    ]},
  ],
  quiz: [
    mk("bu12-q1", "'The opinion people have about something or someone' is ..........", ["reputation", "independence", "career", "counselor"], 0, "من تمرين الكتاب: reputation = the opinion people have about something or someone."),
    mk("bu12-q2", "'Freedom to make your own decisions' is ..........", ["independence", "cultural awareness", "reputation", "career"], 0, "من تمرين الكتاب: independence = freedom to make your own decisions."),
    mk("bu12-q3", "A 'counselor' is ..........", ["a person who gives advice and guidance", "a job or professional path", "knowledge about different traditions", "a period of training"], 0, "من تمرين الكتاب: counselor = a person who gives advice and guidance."),
    mk("bu12-q4", "'Cultural awareness' means ..........", ["knowledge about different traditions and lifestyles", "freedom to decide", "a period of training", "the opinion about a person"], 0, "من تمرين الكتاب: cultural awareness = knowledge about different traditions and lifestyles."),
    mk("bu12-q5", "Before becoming a skilled carpenter, Ahmed completed a two-year .......... with a master craftsman.", ["apprenticeship", "rehearsal", "applicants", "clothing"], 0, "apprenticeship = a period of training in a job. (تمرين الكتاب)"),
    mk("bu12-q6", "Mariam was .......... when she heard strange noises outside her window at midnight.", ["terrified", "inspiring", "clothing", "rehearsal"], 0, "terrified = very scared. (تمرين الكتاب)"),
    mk("bu12-q7", "The actors met every evening for .......... before the big performance.", ["rehearsal", "apprenticeship", "clothing", "applicants"], 0, "rehearsal = practice before the final performance. (تمرين الكتاب)"),
    mk("bu12-q8", "The teacher's speech about hard work and success was truly .......... to the students.", ["inspiring", "terrified", "clothing", "applicants"], 0, "inspiring = motivating and encouraging. (تمرين الكتاب)"),
    mkp("bu12-q9", PASSAGE_U12_UNIVERSITY, "According to the text, what should students consider FIRST when choosing a university?", ["the subject they want to study", "the location", "the ranking only", "their friends' choice"], 0, "النص: The first step is to think carefully about the subject they want to study.", "٨١"),
    mkp("bu12-q10", PASSAGE_U12_UNIVERSITY, "According to the text, studying abroad can give students skills such as ..........", ["independence and cultural awareness", "only language skills", "cooking and driving", "nothing important"], 0, "النص: Studying abroad can give students valuable skills, such as independence and cultural awareness.", "٨١"),
    mkp("bu12-q11", PASSAGE_U12_UNIVERSITY, "The text says that, regarding the 'best' university,", ["there is no single best university for everyone", "one university is best for all students", "rankings give the final answer", "the oldest university is best"], 0, "النص: In conclusion, there is no single 'best' university for everyone.", "٨٢"),
    mk("bu12-q12", "She's a doctor, ..........?", ["isn't she", "is she", "doesn't she", "wasn't she"], 0, "جملة موجبة بـ is ⇒ tag سالب بنفس المساعد: isn't she. (تمرين الكتاب)"),
    mk("bu12-q13", "You don't like coffee, ..........?", ["do you", "don't you", "aren't you", "did you"], 0, "جملة منفية ⇒ tag موجب بنفس المساعد (do): do you. (تمرين الكتاب)"),
    mk("bu12-q14", "They will come to the party, ..........?", ["won't they", "will they", "don't they", "didn't they"], 0, "جملة موجبة بـ will ⇒ tag سالب: won't they. (تمرين الكتاب)"),
    mk("bu12-q15", "He went to Luxor last summer, ..........?", ["didn't he", "doesn't he", "isn't he", "won't he"], 0, "لا يوجد مساعد والفعل ماضٍ ⇒ didn't he. (تمرين الكتاب)"),
    mk("bu12-q16", "I'm your best friend, ..........?", ["aren't I", "didn't I", "don't I", "isn't I"], 0, "قاعدة الكتاب: مع I am نستخدم aren't I."),
    mk("bu12-q17", "Let's play together, ..........?", ["shall we", "don't we", "will we", "won't we"], 0, "قاعدة الكتاب: مع Let's نستخدم shall we."),
    mk("bu12-q18", "Find the mistake: 'Everyone likes their parents, doesn't they?'", ["doesn't they → don't they", "likes → like", "their → his", "parents → parent"], 0, "قاعدة الكتاب: مع everyone الفعل مفرد لكن الضمير في الـ tag جمع: don't they. (تمرين الكتاب)"),
    mk("bu12-q19", "Hind says she is studying ..........", ["Red Sea Diving Science and Technology", "Digital and Social Media", "Ancient Egyptian history", "Marine psychology only"], 0, "النص (C): I'm studying Red Sea Diving Science and Technology. It's only a two-year course."),
  ],
};

export const bookTerm2Units: Lesson[] = [bookUnit7, bookUnit8, bookUnit9, bookUnit10, bookUnit11, bookUnit12];
