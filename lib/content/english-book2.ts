// Term 2 lessons built ONLY from the Ministry of Education student book, Secondary 3, 2026/2027 (second book in the same PDF).
// Source: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/English_language_Sec3_tr1.pdf
import type { Lesson, QuizQuestion } from "./types";

const mk = (id: string, question: string, options: string[], correctIndex: number, explanation: string): QuizQuestion => ({ id, question, options, correctIndex, explanation });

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
    mk("bu7-q9", "In the story 'A Traveler's Airport Journey', Hazem arrived at the airport at ..........", ["6:00 a.m.", "4:00 a.m.", "8:00 a.m.", "10:00 a.m."], 0, "النص: It was 6:00 a.m, and the airport was already bustling with activity."),
    mk("bu7-q10", "What caused Hazem's problem at the security checkpoint?", ["He had a bottle of perfume in his carry-on bag.", "He forgot his passport.", "He was late.", "He didn't have a boarding pass."], 0, "النص: he had packed his favorite bottle of perfume in his carry-on bag, forgetting the liquid restrictions."),
    mk("bu7-q11", "How long was the delay of Hazem's flight?", ["Two hours", "One hour", "Three hours", "Four hours"], 0, "النص: they announced a two-hour delay for Hazem's flight due to air traffic control issues."),
    mk("bu7-q12", "Which statement is TRUE about Hazem and Jack?", ["Hazem talked to Jack, who was heading to Madrid.", "Jack was traveling to Barcelona with Hazem.", "Jack was a security officer.", "Hazem met Jack at the check-in counter."], 0, "النص: Hazem struck up a conversation with another traveler, Jack, who was heading to Madrid. وجهة Hazem برشلونة، فالثانية خطأ."),
    mk("bu7-q13", "According to Jack, it is better to ..........", ["go with the flow rather than fight against unexpected situations", "arrive after the gate closes", "avoid flying", "complain to the staff"], 0, "نصيحة Jack في النص: it's better to go with the flow rather than fight against the unexpected situations."),
    mk("bu7-q14", "Choose the correct form: The traveler realized that there .......... a problem with his flight.", ["had been", "were", "is", "has been"], 0, "realized في الماضي، والمشكلة حدثت قبله ⇒ Past Perfect: had been. (تمرين الكتاب)"),
    mk("bu7-q15", "Choose the correct form: After the traveler .......... his passport over, the attendant checked the system.", ["had handed", "has handed", "hand", "had been handed"], 0, "فعلان في الماضي: الأول (handed) قبل الثاني (checked) ⇒ had + p.p. وhad been handed مبني للمجهول لا يناسب (the traveler هو من سلّم)."),
    mk("bu7-q16", "They .......... video games for three hours when their mom called them for dinner.", ["had been playing", "played", "had played", "have been playing"], 0, "المدة (for three hours) حتى لحظة ماضية ⇒ Past Perfect Continuous: had been + -ing. (تمرين الكتاب)"),
    mk("bu7-q17", "She was exhausted because she .......... for an hour.", ["had been running", "has run", "was ran", "runs"], 0, "مثال الكتاب: She was exhausted because she had been running for an hour. التركيز على المدة ⇒ had been + -ing."),
    mk("bu7-q18", "Find the mistake: 'We had been finished our homework before our friends came over.'", ["had been finished → had finished", "before → after", "came → come", "homework → homeworks"], 0, "Past Perfect = had + p.p. (had finished). had been finished ليست صيغة صحيحة هنا. (تمرين Find and correct في الكتاب)"),
    mk("bu7-q19", "In the Tokyo passage, the writer traveled abroad for the first time to ..........", ["Japan", "China", "South Korea", "Thailand"], 0, "النص: I had always dreamed of visiting Japan ... When I arrived in Tokyo."),
    mk("bu7-q20", "The writer noticed that the streets of Tokyo were ..........", ["clean and organized", "noisy and crowded with shouting", "dirty but friendly", "empty and dark"], 0, "النص: I noticed how clean and organized everything was. (الإجابة في الكتاب: cleanliness and organization)"),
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

export const bookTerm2Units: Lesson[] = [bookUnit7, bookUnit8];
