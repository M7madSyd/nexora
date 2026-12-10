#!/usr/bin/env python3
"""مولّد ورقة امتحان اللغة العربية ٢٠٢٦ الحقيقي (مراجعة بلا تصحيح آلي).

المصادر:
  scripts/data/arabic2026_marks.csv            درجات كل سؤال من الورقة الممسوحة
  /downloads/ar2026_key_afaq-a4af80a8.csv      مفتاح معلمين منشور (مش وزارة) — بيحدد حالة الإجابة بس
  public/qbank/ar26/*.png                      صور الأسئلة من المسح + ملحق تقدير درجات المقالي

قاعدة المستر: الحرف ممنوع يبقى أساس أي ربط، ومفيش تصحيح آلي على الورقة دي.
"""
import csv, json

MARKS = "scripts/data/arabic2026_marks.csv"
KEY = "/downloads/ar2026_key_afaq-a4af80a8.csv"
OUT = "lib/content/arabic-real-2026.ts"

CONFLICT = {3}            # خلاف حقيقي بين مصدرين (س٣ وحده بعد تضييق المستر)
ORDER_DIFF = {5, 6, 10, 17}  # فرق ترتيب بدائل بين الدفاتر، مش خلاف في الإجابة
HEDGED = {35, 45}         # المصدر نفسه متردد
RUBRIC = {52: 4, 53: 2, 54: 3, 55: 1}  # رقم السؤال -> صفحة الملحق المصورة

marks = list(csv.DictReader(open(MARKS, encoding="utf-8-sig")))
key = {int(r["q"]): r for r in csv.DictReader(open(KEY, encoding="utf-8-sig"))}

obj, essay = [], []
for r in marks:
    if r["in_scan"] != "yes":
        continue
    q = int(r["q"]); m = int(r["marks"]) if r["marks"].strip() else 0
    k = key.get(q)
    item = {
        "id": "arabic-2026-real-q%02d" % q,
        "number": q,
        "marks": m,
        "question": "",
        "options": [],
        "correctIndex": -1,   # مفيش تصحيح آلي على الورقة كلها
        "figures": ["/qbank/ar26/ar26-q%02d.png" % q],
        "source": "امتحان ٢٠٢٦ — اللغة العربية — سؤال %d" % q,
    }
    if q >= 52:
        item["answerKey"] = "/qbank/ar26/rubric-q%d.png" % q
        item["answerKeyLabel"] = "ملحق تقدير درجات الأسئلة المقالية — سؤال %d" % q
        item["note"] = "سؤال مقالي: بيتصحح بمعايير التقدير اللي في الملحق، مش بمفتاح إجابة."
        item["keyStatus"] = "essay"
    elif k is None or k.get('status') != 'single_source':
        item["note"] = "مفيش إجابة منشورة للسؤال ده في أي مصدر."
        item["keyStatus"] = "none"
    elif q in CONFLICT:
        item["note"] = "المصدران المنشوران بيختلفوا في إجابة السؤال ده — معروض للمراجعة، مش محسوم."
        item["keyStatus"] = "conflict"
    elif q in HEDGED:
        item["note"] = "المصدر نفسه متردد في السؤال ده."
        item["keyStatus"] = "hedged"
    else:
        note = "إجابة من مصدر واحد (مفتاح معلمين منشور، مش مفتاح وزارة)."
        if q in ORDER_DIFF:
            note += " المصدران بيختلفوا في ترتيب البدائل بس، والإجابة واحدة — فالمقارنة بالنص مش بالحرف."
        item["note"] = note
        item["keyStatus"] = "single"
    (essay if q >= 52 else obj).append(item)

paper = {
    "id": "arabic-2026-real",
    "subjectId": "arabic",
    "label": "اللغة العربية",
    "kind": "comprehensive",
    "title": "اللغة العربية — امتحان ٢٠٢٦ الحقيقي — مراجعة بلا تصحيح آلي",
    "durationMinutes": None,
    "durationNote": "٣ ساعات حسب مواصفة الوزارة — الوقت مش مطبوع في المسح",
    "marksTotal": 72,
    "specTotal": 80,
    "reviewOnly": True,
    "caveats": [
        "المعروض ٤٩ سؤالًا و٧٢ درجة مقروءة من ٨٠: ٤٥ موضوعي (٦٢ درجة) + ٤ مقالي (١٠ درجات)، و٦ أسئلة مش في المسح (٨ درجات) مطبوعة بأرقامها تحت.",
        "الورقة دي للمراجعة: مفيش تصحيح آلي خالص، وكل سؤال مكتوب جنبه حالة إجابته.",
        "الورقة الحقيقية ٥٥ سؤالًا على ٨٠ درجة. المعروض هنا ٤٩ سؤالًا؛ ٦ أسئلة (س١، س٢، س٣، س١٥، س١٦، س١٧) مش موجودة في المسح أصلًا = ٨ درجات مش مقروءة، فالصفحة مش بتدّعي ٨٠ كاملة.",
        "اللي اتقال عليه «مفتاح الوزارة» طلع ملحق تقدير درجات الأسئلة المقالية بس (س٥٢–س٥٥)، ونسخة مصورة متداولة مش منشورة على موقع الوزارة — فهو معروض كمعايير تقدير للمقالي، ومش مفتاح للموضوعي.",
        "المفتاح الموضوعي مصدره مفتاح معلمين منشور: ٣٧ سؤالًا إجابة من مصدر واحد، ٦ أسئلة مالهاش إجابة في المصدر (س٢٣، س٢٤، س٤١، س٤٦، س٤٧، س٤٨)، وسؤالان المصدر متردد فيهم (س٣٥، س٤٥). الخلاف الوحيد المتبقي (س٣) أصله مش في المسح، فمش معروض هنا.",
        "الحرف مش أساس لأي ربط: ترتيب البدائل بيختلف بين المصادر، فأي إجابة تتراجع بالنص أو بصورة الورقة.",
    ],
    "sections": [
        {"key": "s1", "label": "أولًا: الأسئلة الموضوعية (٥١ سؤالًا — المعروض ٤٥)",
         "items": obj, "marksStated": sum(i["marks"] for i in obj)},
        {"key": "s2", "label": "ثانيًا: الأسئلة المقالية (٤ أسئلة — معايير التقدير مرفقة)",
         "items": essay, "marksStated": sum(i["marks"] for i in essay)},
    ],
}

ts = ('import type { ModelPaper } from "./model-paper-types";\n\n'
      "// مولَّد بـ scripts/gen-ar26-paper.py — متعدّلش بالإيد.\n"
      "// ورقة امتحان ٢٠٢٦ الحقيقي: مراجعة بلا تصحيح آلي.\n\n"
      "export const arabicReal2026: ModelPaper = %s;\n"
      % json.dumps(paper, ensure_ascii=False, indent=1))
open(OUT, "w", encoding="utf-8").write(ts)
print("objective", len(obj), sum(i["marks"] for i in obj),
      "| essay", len(essay), sum(i["marks"] for i in essay),
      "| statuses", {s: sum(1 for i in obj + essay if i.get("keyStatus") == s)
                     for s in ("single", "conflict", "hedged", "none", "essay")})
