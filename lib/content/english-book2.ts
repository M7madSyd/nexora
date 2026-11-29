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

export const bookTerm2Units: Lesson[] = [bookUnit7];
