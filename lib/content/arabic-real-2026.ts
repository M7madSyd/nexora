import type { ModelPaper } from "./model-paper-types";

// مولَّد بـ scripts/gen-ar26-paper.py — متعدّلش بالإيد.
// ورقة امتحان ٢٠٢٦ الحقيقي: مراجعة بلا تصحيح آلي.

export const arabicReal2026: ModelPaper = {
 "id": "arabic-2026-real",
 "subjectId": "arabic",
 "label": "اللغة العربية",
 "kind": "comprehensive",
 "title": "اللغة العربية — امتحان ٢٠٢٦ الحقيقي — مراجعة بلا تصحيح آلي",
 "durationMinutes": null,
 "durationNote": "٣ ساعات حسب مواصفة الوزارة — الوقت مش مطبوع في المسح",
 "marksTotal": 72,
 "specTotal": 80,
 "reviewOnly": true,
 "caveats": [
  "المعروض ٤٩ سؤالًا و٧٢ درجة مقروءة من ٨٠: ٤٥ موضوعي (٦٢ درجة) + ٤ مقالي (١٠ درجات)، و٦ أسئلة مش في المسح (٨ درجات) مطبوعة بأرقامها تحت.",
  "الورقة دي للمراجعة: مفيش تصحيح آلي خالص، وكل سؤال مكتوب جنبه حالة إجابته.",
  "الورقة الحقيقية ٥٥ سؤالًا على ٨٠ درجة. المعروض هنا ٤٩ سؤالًا؛ ٦ أسئلة (س١، س٢، س٣، س١٥، س١٦، س١٧) مش موجودة في المسح أصلًا = ٨ درجات مش مقروءة، فالصفحة مش بتدّعي ٨٠ كاملة.",
  "اللي اتقال عليه «مفتاح الوزارة» طلع ملحق تقدير درجات الأسئلة المقالية بس (س٥٢–س٥٥)، ونسخة مصورة متداولة مش منشورة على موقع الوزارة — فهو معروض كمعايير تقدير للمقالي، ومش مفتاح للموضوعي.",
  "المفتاح الموضوعي مصدره مفتاح معلمين منشور: ٣٧ سؤالًا إجابة من مصدر واحد، ٦ أسئلة مالهاش إجابة في المصدر (س٢٣، س٢٤، س٤١، س٤٦، س٤٧، س٤٨)، وسؤالان المصدر متردد فيهم (س٣٥، س٤٥). الخلاف الوحيد المتبقي (س٣) أصله مش في المسح، فمش معروض هنا.",
  "الحرف مش أساس لأي ربط: ترتيب البدائل بيختلف بين المصادر، فأي إجابة تتراجع بالنص أو بصورة الورقة."
 ],
 "sections": [
  {
   "key": "s1",
   "label": "أولًا: الأسئلة الموضوعية (٥١ سؤالًا — المعروض ٤٥)",
   "items": [
    {
     "id": "arabic-2026-real-q04",
     "number": 4,
     "marks": 1,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q04.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 4",
     "note": "إجابة من مصدر واحد (مفتاح معلمين منشور، مش مفتاح وزارة).",
     "keyStatus": "single"
    },
    {
     "id": "arabic-2026-real-q05",
     "number": 5,
     "marks": 2,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q05.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 5",
     "note": "إجابة من مصدر واحد (مفتاح معلمين منشور، مش مفتاح وزارة). المصدران بيختلفوا في ترتيب البدائل بس، والإجابة واحدة — فالمقارنة بالنص مش بالحرف.",
     "keyStatus": "single"
    },
    {
     "id": "arabic-2026-real-q06",
     "number": 6,
     "marks": 2,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q06.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 6",
     "note": "إجابة من مصدر واحد (مفتاح معلمين منشور، مش مفتاح وزارة). المصدران بيختلفوا في ترتيب البدائل بس، والإجابة واحدة — فالمقارنة بالنص مش بالحرف.",
     "keyStatus": "single"
    },
    {
     "id": "arabic-2026-real-q07",
     "number": 7,
     "marks": 1,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q07.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 7",
     "note": "إجابة من مصدر واحد (مفتاح معلمين منشور، مش مفتاح وزارة).",
     "keyStatus": "single"
    },
    {
     "id": "arabic-2026-real-q08",
     "number": 8,
     "marks": 2,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q08.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 8",
     "note": "إجابة من مصدر واحد (مفتاح معلمين منشور، مش مفتاح وزارة).",
     "keyStatus": "single"
    },
    {
     "id": "arabic-2026-real-q09",
     "number": 9,
     "marks": 1,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q09.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 9",
     "note": "إجابة من مصدر واحد (مفتاح معلمين منشور، مش مفتاح وزارة).",
     "keyStatus": "single"
    },
    {
     "id": "arabic-2026-real-q10",
     "number": 10,
     "marks": 1,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q10.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 10",
     "note": "إجابة من مصدر واحد (مفتاح معلمين منشور، مش مفتاح وزارة). المصدران بيختلفوا في ترتيب البدائل بس، والإجابة واحدة — فالمقارنة بالنص مش بالحرف.",
     "keyStatus": "single"
    },
    {
     "id": "arabic-2026-real-q11",
     "number": 11,
     "marks": 1,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q11.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 11",
     "note": "إجابة من مصدر واحد (مفتاح معلمين منشور، مش مفتاح وزارة).",
     "keyStatus": "single"
    },
    {
     "id": "arabic-2026-real-q12",
     "number": 12,
     "marks": 2,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q12.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 12",
     "note": "إجابة من مصدر واحد (مفتاح معلمين منشور، مش مفتاح وزارة).",
     "keyStatus": "single"
    },
    {
     "id": "arabic-2026-real-q13",
     "number": 13,
     "marks": 2,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q13.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 13",
     "note": "إجابة من مصدر واحد (مفتاح معلمين منشور، مش مفتاح وزارة).",
     "keyStatus": "single"
    },
    {
     "id": "arabic-2026-real-q14",
     "number": 14,
     "marks": 1,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q14.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 14",
     "note": "إجابة من مصدر واحد (مفتاح معلمين منشور، مش مفتاح وزارة).",
     "keyStatus": "single"
    },
    {
     "id": "arabic-2026-real-q18",
     "number": 18,
     "marks": 2,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q18.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 18",
     "note": "إجابة من مصدر واحد (مفتاح معلمين منشور، مش مفتاح وزارة).",
     "keyStatus": "single"
    },
    {
     "id": "arabic-2026-real-q19",
     "number": 19,
     "marks": 2,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q19.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 19",
     "note": "إجابة من مصدر واحد (مفتاح معلمين منشور، مش مفتاح وزارة).",
     "keyStatus": "single"
    },
    {
     "id": "arabic-2026-real-q20",
     "number": 20,
     "marks": 1,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q20.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 20",
     "note": "إجابة من مصدر واحد (مفتاح معلمين منشور، مش مفتاح وزارة).",
     "keyStatus": "single"
    },
    {
     "id": "arabic-2026-real-q21",
     "number": 21,
     "marks": 1,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q21.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 21",
     "note": "إجابة من مصدر واحد (مفتاح معلمين منشور، مش مفتاح وزارة).",
     "keyStatus": "single"
    },
    {
     "id": "arabic-2026-real-q22",
     "number": 22,
     "marks": 1,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q22.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 22",
     "note": "إجابة من مصدر واحد (مفتاح معلمين منشور، مش مفتاح وزارة).",
     "keyStatus": "single"
    },
    {
     "id": "arabic-2026-real-q23",
     "number": 23,
     "marks": 2,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q23.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 23",
     "note": "مفيش إجابة منشورة للسؤال ده في أي مصدر.",
     "keyStatus": "none"
    },
    {
     "id": "arabic-2026-real-q24",
     "number": 24,
     "marks": 1,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q24.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 24",
     "note": "مفيش إجابة منشورة للسؤال ده في أي مصدر.",
     "keyStatus": "none"
    },
    {
     "id": "arabic-2026-real-q25",
     "number": 25,
     "marks": 1,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q25.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 25",
     "note": "إجابة من مصدر واحد (مفتاح معلمين منشور، مش مفتاح وزارة).",
     "keyStatus": "single"
    },
    {
     "id": "arabic-2026-real-q26",
     "number": 26,
     "marks": 1,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q26.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 26",
     "note": "إجابة من مصدر واحد (مفتاح معلمين منشور، مش مفتاح وزارة).",
     "keyStatus": "single"
    },
    {
     "id": "arabic-2026-real-q27",
     "number": 27,
     "marks": 2,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q27.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 27",
     "note": "إجابة من مصدر واحد (مفتاح معلمين منشور، مش مفتاح وزارة).",
     "keyStatus": "single"
    },
    {
     "id": "arabic-2026-real-q28",
     "number": 28,
     "marks": 1,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q28.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 28",
     "note": "إجابة من مصدر واحد (مفتاح معلمين منشور، مش مفتاح وزارة).",
     "keyStatus": "single"
    },
    {
     "id": "arabic-2026-real-q29",
     "number": 29,
     "marks": 2,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q29.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 29",
     "note": "إجابة من مصدر واحد (مفتاح معلمين منشور، مش مفتاح وزارة).",
     "keyStatus": "single"
    },
    {
     "id": "arabic-2026-real-q30",
     "number": 30,
     "marks": 1,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q30.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 30",
     "note": "إجابة من مصدر واحد (مفتاح معلمين منشور، مش مفتاح وزارة).",
     "keyStatus": "single"
    },
    {
     "id": "arabic-2026-real-q31",
     "number": 31,
     "marks": 2,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q31.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 31",
     "note": "إجابة من مصدر واحد (مفتاح معلمين منشور، مش مفتاح وزارة).",
     "keyStatus": "single"
    },
    {
     "id": "arabic-2026-real-q32",
     "number": 32,
     "marks": 1,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q32.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 32",
     "note": "إجابة من مصدر واحد (مفتاح معلمين منشور، مش مفتاح وزارة).",
     "keyStatus": "single"
    },
    {
     "id": "arabic-2026-real-q33",
     "number": 33,
     "marks": 1,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q33.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 33",
     "note": "إجابة من مصدر واحد (مفتاح معلمين منشور، مش مفتاح وزارة).",
     "keyStatus": "single"
    },
    {
     "id": "arabic-2026-real-q34",
     "number": 34,
     "marks": 1,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q34.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 34",
     "note": "إجابة من مصدر واحد (مفتاح معلمين منشور، مش مفتاح وزارة).",
     "keyStatus": "single"
    },
    {
     "id": "arabic-2026-real-q35",
     "number": 35,
     "marks": 2,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q35.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 35",
     "note": "المصدر نفسه متردد في السؤال ده.",
     "keyStatus": "hedged"
    },
    {
     "id": "arabic-2026-real-q36",
     "number": 36,
     "marks": 2,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q36.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 36",
     "note": "إجابة من مصدر واحد (مفتاح معلمين منشور، مش مفتاح وزارة).",
     "keyStatus": "single"
    },
    {
     "id": "arabic-2026-real-q37",
     "number": 37,
     "marks": 2,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q37.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 37",
     "note": "إجابة من مصدر واحد (مفتاح معلمين منشور، مش مفتاح وزارة).",
     "keyStatus": "single"
    },
    {
     "id": "arabic-2026-real-q38",
     "number": 38,
     "marks": 2,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q38.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 38",
     "note": "إجابة من مصدر واحد (مفتاح معلمين منشور، مش مفتاح وزارة).",
     "keyStatus": "single"
    },
    {
     "id": "arabic-2026-real-q39",
     "number": 39,
     "marks": 1,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q39.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 39",
     "note": "إجابة من مصدر واحد (مفتاح معلمين منشور، مش مفتاح وزارة).",
     "keyStatus": "single"
    },
    {
     "id": "arabic-2026-real-q40",
     "number": 40,
     "marks": 1,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q40.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 40",
     "note": "إجابة من مصدر واحد (مفتاح معلمين منشور، مش مفتاح وزارة).",
     "keyStatus": "single"
    },
    {
     "id": "arabic-2026-real-q41",
     "number": 41,
     "marks": 1,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q41.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 41",
     "note": "مفيش إجابة منشورة للسؤال ده في أي مصدر.",
     "keyStatus": "none"
    },
    {
     "id": "arabic-2026-real-q42",
     "number": 42,
     "marks": 1,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q42.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 42",
     "note": "إجابة من مصدر واحد (مفتاح معلمين منشور، مش مفتاح وزارة).",
     "keyStatus": "single"
    },
    {
     "id": "arabic-2026-real-q43",
     "number": 43,
     "marks": 1,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q43.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 43",
     "note": "إجابة من مصدر واحد (مفتاح معلمين منشور، مش مفتاح وزارة).",
     "keyStatus": "single"
    },
    {
     "id": "arabic-2026-real-q44",
     "number": 44,
     "marks": 1,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q44.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 44",
     "note": "إجابة من مصدر واحد (مفتاح معلمين منشور، مش مفتاح وزارة).",
     "keyStatus": "single"
    },
    {
     "id": "arabic-2026-real-q45",
     "number": 45,
     "marks": 1,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q45.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 45",
     "note": "المصدر نفسه متردد في السؤال ده.",
     "keyStatus": "hedged"
    },
    {
     "id": "arabic-2026-real-q46",
     "number": 46,
     "marks": 1,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q46.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 46",
     "note": "مفيش إجابة منشورة للسؤال ده في أي مصدر.",
     "keyStatus": "none"
    },
    {
     "id": "arabic-2026-real-q47",
     "number": 47,
     "marks": 1,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q47.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 47",
     "note": "مفيش إجابة منشورة للسؤال ده في أي مصدر.",
     "keyStatus": "none"
    },
    {
     "id": "arabic-2026-real-q48",
     "number": 48,
     "marks": 1,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q48.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 48",
     "note": "مفيش إجابة منشورة للسؤال ده في أي مصدر.",
     "keyStatus": "none"
    },
    {
     "id": "arabic-2026-real-q49",
     "number": 49,
     "marks": 1,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q49.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 49",
     "note": "إجابة من مصدر واحد (مفتاح معلمين منشور، مش مفتاح وزارة).",
     "keyStatus": "single"
    },
    {
     "id": "arabic-2026-real-q50",
     "number": 50,
     "marks": 2,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q50.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 50",
     "note": "إجابة من مصدر واحد (مفتاح معلمين منشور، مش مفتاح وزارة).",
     "keyStatus": "single"
    },
    {
     "id": "arabic-2026-real-q51",
     "number": 51,
     "marks": 2,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q51.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 51",
     "note": "إجابة من مصدر واحد (مفتاح معلمين منشور، مش مفتاح وزارة).",
     "keyStatus": "single"
    }
   ],
   "marksStated": 62
  },
  {
   "key": "s2",
   "label": "ثانيًا: الأسئلة المقالية (٤ أسئلة — معايير التقدير مرفقة)",
   "items": [
    {
     "id": "arabic-2026-real-q52",
     "number": 52,
     "marks": 2,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q52.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 52",
     "answerKey": "/qbank/ar26/rubric-q52.png",
     "answerKeyLabel": "ملحق تقدير درجات الأسئلة المقالية — سؤال 52",
     "note": "سؤال مقالي: بيتصحح بمعايير التقدير اللي في الملحق، مش بمفتاح إجابة.",
     "keyStatus": "essay"
    },
    {
     "id": "arabic-2026-real-q53",
     "number": 53,
     "marks": 2,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q53.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 53",
     "answerKey": "/qbank/ar26/rubric-q53.png",
     "answerKeyLabel": "ملحق تقدير درجات الأسئلة المقالية — سؤال 53",
     "note": "سؤال مقالي: بيتصحح بمعايير التقدير اللي في الملحق، مش بمفتاح إجابة.",
     "keyStatus": "essay"
    },
    {
     "id": "arabic-2026-real-q54",
     "number": 54,
     "marks": 2,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q54.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 54",
     "answerKey": "/qbank/ar26/rubric-q54.png",
     "answerKeyLabel": "ملحق تقدير درجات الأسئلة المقالية — سؤال 54",
     "note": "سؤال مقالي: بيتصحح بمعايير التقدير اللي في الملحق، مش بمفتاح إجابة.",
     "keyStatus": "essay"
    },
    {
     "id": "arabic-2026-real-q55",
     "number": 55,
     "marks": 4,
     "question": "",
     "options": [],
     "correctIndex": -1,
     "figures": [
      "/qbank/ar26/ar26-q55.png"
     ],
     "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال 55",
     "answerKey": "/qbank/ar26/rubric-q55.png",
     "answerKeyLabel": "ملحق تقدير درجات الأسئلة المقالية — سؤال 55",
     "note": "سؤال مقالي: بيتصحح بمعايير التقدير اللي في الملحق، مش بمفتاح إجابة.",
     "keyStatus": "essay"
    }
   ],
   "marksStated": 10
  }
 ]
};
