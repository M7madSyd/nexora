#!/usr/bin/env python3
"""يبني lib/content/ar-bank.ts من ملف العربي المستورد (قصّات صور).

الاستخدام:
  python3 scripts/gen-ar-bank.py /tmp/ar/arabic_m9.json

- كل سؤال صورة (مفيش نص: طبقة نص الـ PDF مشوّهة)، فالـ question فاضي والصورة هي السؤال.
- صورة السياق (القطعة/القصيدة) بتتحط قبل صورة السؤال، لأن السؤال مش مفهوم من غيرها.
- الاختيارات مش نص (جوه الصورة)، فبنحط أربع خانات فاضية والواجهة بترسم الحروف.
- paperEligible = false للصفوف اللي مفتاحها مش مؤكد، فمتخرجش في ورقة بتتحسب.
"""
import glob, json, os, re, sys

src = sys.argv[1]
rows = json.load(open(src, encoding="utf-8"))
# أسئلة امتحان ٢٠٢٦ الحقيقي: بتتحط في البنك (بتنزل في سحب التدريب) ومش جزء من الورقة الشاملة.
extra_path = "/tmp/ar/arabic_real2026.json"
if os.path.exists(extra_path):
    rows = rows + json.load(open(extra_path, encoding="utf-8"))
LETTER = {"أ": 0, "ب": 1, "ج": 2, "د": 3}
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# صور مفتاح الإجابة المقصوصة من جدول الإجابات المطبوع في نسخة الناشر (ص ٢٦-٢٧)
keys_ar = set(os.path.basename(p)[:-4] for p in glob.glob(os.path.join(ROOT, "public/qbank/keys-ar/*.png")))

def web(p: str) -> str:
    return "/qbank/ar/" + os.path.basename(p)

qs = []
for r in rows:
    figs = [web(p) for p in r.get("context_images") or []] + [web(p) for p in r.get("question_images") or []]
    status = r.get("status") or "ok"
    note = None
    if status != "ok":
        note = "مفتاح الإجابة غير مؤكد في نسخة الناشر — للتدريب فقط، مش بيدخل ورقة بتتحسب"
    src_url = (r.get("source_file_url") or "").split(" (")[0] or None
    qs.append({
        "id": r["id"],
        "question": "",
        "options": ["", "", "", ""],
        "correctIndex": LETTER.get(r.get("correct_answer"), 0),
        "explanation": "",
        "figures": figs,
        "source": (
            f"امتحان ٢٠٢٦ الحقيقي — اللغة العربية — سؤال {r['number']}"
            if r.get("real2026")
            else f"نموذج وزارة ٩ — نسخة ناشر (إعادة صف)، سؤال {r['number']}، مفتاح إجابات مطبوع ص {r.get('answer_page')}"
        ),
        "sourceUrl": src_url,
        "bookPage": f"ص {r.get('question_page')}",
        "ministry": False,
        "paperEligible": status == "ok",
        **({"note": note} if note else {}),
        **(
            {
                "note": "إجابة باجتهاد وكيل المصدر، ثقة "
                + {"high": "عالية", "medium": "متوسطة", "low": "منخفضة"}.get(
                    str(r.get("confidence")).lower(), "غير محددة"
                )
                + "، والشرح معروض مع السؤال."
            }
            if r.get("real2026")
            else {}
        ),
        **(
            {
                "answerKey": f"/qbank/keys-ar/{r.get('key_card') or (r['id'] + '.png')}",
                "answerKeyLabel": (
                    f"كارت إجابة سؤال {r['number']} — من تصحيح وكيل المصدر"
                    if r.get("real2026")
                    else f"مفتاح إجابة السؤال من جدول الإجابات المطبوع — سؤال {r['number']}"
                ),
            }
            if (r["id"] in keys_ar or r.get("real2026"))
            else {}
        ),
    })

lesson = {
    "id": "ar-m9",
    "title": "نموذج وزارة ٩ — ٥١ سؤال اختيار من متعدد (ص ١-٢٦) + سؤالي امتحان ٢٠٢٦ الحقيقي",
    "group": "نموذج وزارة ٩",
    "review": [],
    "quiz": qs,
}

def dump(o):
    return json.dumps(o, ensure_ascii=False, indent=1)

out = ['import type { Lesson } from "./types";', "",
       "// مولَّد بـ scripts/gen-ar-bank.py — متعدّلش بالإيد.", "",
       f"export const arLessons: Lesson[] = {dump([lesson])};", ""]
open("lib/content/ar-bank.ts", "w", encoding="utf-8").write("\n".join(out))
print("questions:", len(qs), "eligible:", sum(1 for q in qs if q["paperEligible"]),
      "with context:", sum(1 for r in rows if r.get("context_images")))
