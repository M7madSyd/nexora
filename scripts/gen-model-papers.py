#!/usr/bin/env python3
"""يبني lib/content/model-papers.ts من حزم النماذج الوزارية.

كل ورقة هنا ثابتة (أسئلة محددة بترتيب الأقسام)، مش سحب عشوائي.
بيتنسخ صور الأسئلة والمفاتيح لـ public/qbank/<dir>/ وبيتحفظ المسار في الورقة.
"""
import glob
import csv
import json
import os
import re
import shutil

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# جدول درجات امتحان ٢٠٢٦ الحقيقي (مقروء سؤالًا سؤالًا من مسح ٢٣ صفحة)
def _load_real_marks():
    rows = list(csv.DictReader(open(os.path.join(ROOT, "scripts/data/arabic2026_marks.csv"), encoding="utf-8-sig")))
    out = []
    for r in rows:
        out.append({
            "q": int(r["q"]),
            "marks": int(r["marks"]) if r["marks"].strip() else None,
            "inScan": r["in_scan"].strip() == "yes",
            "note": r["content_note_ar"].strip(),
        })
    missing = [o["q"] for o in out if not o["inScan"]]
    readable = sum(o["marks"] or 0 for o in out)
    return {
        "source": "مسح ٢٣ صفحة لورقة امتحان ٢٠٢٦ الحقيقية (ar2026.pdf) — الدرجات مقروءة بالعين سؤالًا سؤالًا من الصفحات، مش OCR.",
        "marksTotal": 80,
        "marksReadable": readable,
        "missingQuestions": missing,
        "missingMarks": 80 - readable,
        "rows": out,
    }

REAL_MARKS = _load_real_marks()

PUB = os.path.join(ROOT, "public/qbank")
LETTERS = {"أ": 0, "ب": 1, "ج": 2, "د": 3, "a": 0, "b": 1, "c": 2, "d": 3}


def find_in(pkg, name):
    """يدور على الصورة جوه الحزمة بأي عمق (المسارات في الـJSON مش دايمًا من الجذر)."""
    direct = os.path.join(pkg, name)
    if os.path.exists(direct):
        return direct
    hits = glob.glob(os.path.join(pkg, "**", os.path.basename(name)), recursive=True)
    return hits[0] if hits else None


def cp(src, sub):
    """ينسخ صورة لـ public/qbank/<sub>/ ويرجّع المسار على الموقع."""
    if not src:
        return None
    if not os.path.exists(src):
        print("  ! missing image:", src)
        return None
    os.makedirs(os.path.join(PUB, sub), exist_ok=True)
    name = os.path.basename(src)
    dst = os.path.join(PUB, sub, name)
    if not os.path.exists(dst):
        shutil.copy(src, dst)
    return f"/qbank/{sub}/{name}"


def markers(raw):
    if not raw:
        return None
    toks = [t for t in re.split(r"[\s،,()]+", str(raw)) if t and t not in ("كما", "في", "الأصل", "المطبوع")]
    toks = [t for t in toks if len(t) == 1][:4]
    return " ".join(toks) if len(toks) == 4 else None


papers = []

# ---------------------------------------------------------------- English
try:
    en = json.load(open("/tmp/en/english_spec_paper.json", encoding="utf-8"))
    sol_url = "https://www.mediafire.com/file/vobwrebk1o3deso"
    sections = []
    for s in en["sections"]:
        items = []
        for q in s["questions"]:
            figs = [cp(find_in("/tmp/en", p), "en-q") for p in (q.get("question_images") or [])]
            key = cp(find_in("/tmp/en", q["key_image"]), "keys-en") if q.get("key_image") else None
            opt = q.get("options") or {}
            opts = [opt.get(k, "") for k in ("a", "b", "c", "d")] if opt else []
            ci = LETTERS.get(str(q.get("correct_answer") or "").lower(), -1)
            is_essay = s["section"] in ("C", "D")
            note = None
            if is_essay:
                note = (
                    "سؤال مقالي: الوزارة مش بتطبع له إجابة. اللي بتشوفه إجابة نموذجية من حل مدرس مرافق للنموذج "
                    f"({sol_url})، مش من الوزارة، ومش بيتصحح آليًا."
                )
            elif ci < 0:
                note = "مفيش إجابة متأكدة للسؤال ده، فهو معروض للتدريب ومش داخل الدرجة."
            items.append(
                {
                    "id": q["id"],
                    "number": q.get("number") or 0,
                    "marks": q.get("marks") or 1,
                    "question": q.get("question_text") or q.get("prompt_en") or "",
                    "options": opts,
                    "correctIndex": -1 if is_essay else ci,
                    "figures": [f for f in figs if f] or None,
                    "answerKey": key,
                    "answerKeyLabel": (
                        f"الإجابة النموذجية من حل المدرس — سؤال {q.get('number')}"
                        if is_essay
                        else f"شوف الإجابة الصح في حل المدرس — سؤال {q.get('number')}"
                    )
                    if key
                    else None,
                    "source": f"نموذج الوزارة الإرشادي ٢٠٢٦ — إنجليزي — سؤال {q.get('number')}",
                    "note": note,
                    "bookHeading": q.get("unit_name") or None,
                }
            )
        label = {
            "A": "Section A — اختيار من متعدد (درجة لكل سؤال)",
            "B": "Section B — اختيار من متعدد (درجتان لكل سؤال)",
            "C": "Section C — سؤالان مقاليان (درجتان لكل سؤال)",
            "D": "Section D — سؤال مقالي (٥ درجات)",
        }.get(s["section"], s.get("name") or s["section"])
        sections.append({"key": s["section"], "label": label, "items": items})
    papers.append(
        {
            "id": "english-2026-model1",
            "subjectId": "english",
            "label": "اللغة الإنجليزية",
            "kind": "comprehensive",
            "title": "إنجليزي — النموذج الوزاري الإرشادي ٢٠٢٦ (بالمواصفة الكاملة)",
            "durationMinutes": en.get("duration_minutes"),
            "marksTotal": en["totals"]["marks_target"],
            "caveats": [
                "المفاتيح وإجابات المقالي من حل مدرس مرافق للنموذج، مش من الوزارة — النموذج الوزاري نفسه مش بيطبع إجابات.",
                "٤٢ سؤالًا / ٦٠ درجة: ٢٧ بدرجة + ١٢ بدرجتين + سؤالان مقاليان بدرجتين + مقالي بـ٥ درجات.",
                "الأسئلة ٣٦-٣٩ معروضة كصور من الصفحة المطبوعة لأن نصها العربي بيتقلب في طبقة النص.",
            ],
            "sections": sections,
        }
    )
    print("english:", sum(len(s["items"]) for s in sections), "items")
except Exception as e:  # noqa: BLE001
    print("english FAILED:", e)

# ---------------------------------------------------------------- Applied maths
try:
    am = json.load(open("/tmp/am2/applied_maths_spec_paper.json", encoding="utf-8"))
    sheet = cp(find_in("/tmp/am2", "key-1.png"), "keys-am")
    s1, s2, s3 = [], [], []
    for q in am["items"]:
        figs = [cp(find_in("/tmp/am2", p), "am-q") for p in (q.get("question_images") or [])]
        ci = LETTERS.get(str(q.get("correct_answer") or ""), -1)
        is_essay = q.get("kind") == "essay"
        note = None
        if is_essay:
            note = "سؤال مقالي: الإجابة النهائية المرجعية موجودة، لكن التصحيح يدوي على الخطوات، فالسؤال مش داخل الدرجة الآلية."
        elif ci < 0:
            note = q.get("key_note") or "مفيش إجابة متأكدة للسؤال ده، فهو معروض ومش داخل الدرجة."
        item = {
            "id": q["id"],
            "number": q.get("number") or 0,
            "marks": q.get("marks") or 1,
            "question": "",
            "optionMarkers": "أ ب ج د",
            "options": ["", "", "", ""],
            "correctIndex": -1 if is_essay else ci,
            "figures": [f for f in figs if f] or None,
            "answerKey": sheet,
            "answerKeyLabel": f"مفتاح الإجابة — دور على سؤال {q.get('number')} في الصفحة",
            "explanation": q.get("explanation_ar") or None,
            "source": f"النموذج الاسترشادي الوزاري (١) — رياضيات تطبيقية — سؤال {q.get('number')}",
            "note": note,
        }
        if q.get("marks") == 1:
            s1.append(item)
        elif is_essay:
            s3.append(item)
        else:
            s2.append(item)
    papers.append(
        {
            "id": "applied-maths-2026-model1",
            "subjectId": "mathapplied",
            "label": "الرياضيات التطبيقية",
            "kind": "comprehensive",
            "title": "رياضيات تطبيقية — النموذج الاسترشادي الوزاري (١) بترتيب المواصفة",
            "durationMinutes": am.get("duration_minutes") or 120,
            "marksTotal": am["totals"]["marks_target"],
            "caveats": [
                "٢٠ سؤالًا / ٣٠ درجة: ١٠ أسئلة بدرجة + ٨ أسئلة بدرجتين + سؤالان مقاليان بدرجتين، ساعتان.",
                "المفتاح صفحة واحدة من حل مدرس، فاللينك بيقولك دور على رقم السؤال. الوزارة مش بتطبع إجابات للنموذج.",
                "السؤال ١٤ مش داخل الدرجة: إجابة المدرس فيها خطأ حسابي والإجابة الصح شكلها (ب) — مستني حسم.",
                "الورقة دي فرع الاستاتيكا، ودرجات المادة الكلية ٦٠ بتغطي الفرعين.",
            ],
            "sections": [
                {"key": "s1", "label": "أولًا: أسئلة موضوعية (درجة لكل سؤال)", "items": s1},
                {"key": "s2", "label": "ثانيًا: أسئلة موضوعية (درجتان لكل سؤال)", "items": s2},
                {"key": "s3", "label": "ثالثًا: أسئلة مقالية (درجتان لكل سؤال)", "items": s3},
            ],
        }
    )
    print("applied maths:", len(s1), len(s2), len(s3))
except Exception as e:  # noqa: BLE001
    print("applied maths FAILED:", e)

# صفحات ملحق تقدير درجات الأسئلة المقالية: rub-1=ص١١(س٥٥)، rub-2=ص٩(س٥٣)، rub-3=ص١٠(س٥٤)، rub-4=ص٨(س٥٢)
RUBRIC_BY_Q = {52: "essay_rubric/rub-4.png", 53: "essay_rubric/rub-2.png",
               54: "essay_rubric/rub-3.png", 55: "essay_rubric/rub-1.png"}

# ---------------------------------------------------------------- Arabic v2
try:
    ar = json.load(open("/tmp/ar7/arabic_spec_paper_v9.json", encoding="utf-8"))
    sections = []
    for s in ar["sections"]:
        items = []
        for q in s["questions"]:
            figs = []
            for p in (q.get("context_images") or []) + (q.get("question_images") or []):
                base = os.path.basename(p)
                found = find_in("/tmp/ar7", base)
                figs.append(cp(found, "ar") if found else f"/qbank/ar/{base}")
            key = None
            if q.get("key_image"):
                kf = find_in("/tmp/ar7", q["key_image"])
                key = cp(kf, "keys-ar") if kf else None
                key = key or f"/qbank/keys-ar/{q['id']}.png"
            ci = LETTERS.get(str(q.get("correct_answer") or ""), -1)
            if q.get("gradeable") is False:
                ci = -1
            conf = str(q.get("answer_confidence") or "").lower()
            note = None
            if q.get("answer_source") == "verified_by_agent":
                note = "الإجابة باجتهاد وكيل المصدر مش من جدول إجابات مطبوع."
            if conf in ("medium", "low"):
                note = ((note + " ") if note else "") + (
                    "ثقة الإجابة متوسطة" if conf == "medium" else "ثقة الإجابة منخفضة"
                ) + "، وفيه اختيار قريب، والشرح تحت بيقول ليه."
            if ci < 0:
                note = ((q.get("gradeable_note") or q.get("answer_source_note") or "سؤال مش داخل الدرجة الآلية.") + (" — " + note if note else ""))
            items.append(
                {
                    "id": q["id"],
                    "number": q.get("number") or 0,
                    "marks": q.get("marks") or 1,
                    "question": "",
                    "optionMarkers": markers(q.get("options_marker")) or "١ ٢ ٣ ٤",
                    "options": ["", "", "", ""],
                    "correctIndex": ci,
                    "figures": figs or None,
                    "answerKey": key,
                    "answerKeyLabel": (
                        f"مفتاح الإجابة (كارت النصوص) — سؤال {q.get('number')}"
                        if "nassus-cards" in str(q.get("key_image") or "")
                        else f"مفتاح الإجابة من جدول الإجابات المطبوع — سؤال {q.get('number')}"
                    )
                    if key
                    else None,
                    "explanation": q.get("explanation_ar") or None,
                    "source": (
                        f"امتحان ٢٠٢٦ الحقيقي — اللغة العربية — سؤال {q.get('number')}"
                        if "real-exam" in q["id"]
                        else f"اللغة العربية — النموذج الوزاري (٩) نسخة ناشر — سؤال {q.get('number')}"
                    ),
                    "note": note,
                }
            )
        for n in ar.get("nassus_items") or []:
            if n.get("topic") != s.get("topic_name_ar"):
                continue
            figs = [cp(find_in("/tmp/ar7", p), "ar") for p in (n.get("question_images") or [])]
            items.append(
                {
                    "id": n["id"],
                    "number": n.get("number") or 0,
                    "marks": n.get("marks") or 2,
                    "question": "",
                    "optionMarkers": "١ ٢ ٣ ٤",
                    "options": ["", "", "", ""],
                    "correctIndex": -1,
                    "figures": [f for f in figs if f] or None,
                    "source": f"اللغة العربية — النموذج الوزاري (١) — سؤال {n.get('number')}",
                    "note": (n.get("note") or "") + " — النموذج الوزاري مش بيطبع إجابة، فالسؤال معروض ومش داخل الدرجة.",
                }
            )
        short = s.get("shortfall")
        # المجموع المعروض لازم يساوي مجموع درجات البنود فعلًا، مش رقم المواصفة
        item_marks = sum((i.get("marks") or 0) for i in items)
        tgt = s.get("marks_target")
        if item_marks == tgt:
            label = f"{s.get('topic_name_ar')} — {item_marks} درجة"
        elif item_marks > tgt:
            label = f"{s.get('topic_name_ar')} — {item_marks} درجة مطبوعة (المواصفة {tgt})"
        else:
            label = f"{s.get('topic_name_ar')} — {item_marks} من {tgt} درجة"
        sections.append(
            {
                "key": s["topic"],
                "label": label,
                "marksStated": item_marks,
                "items": items,
                "shortfall": (short or {}).get("reason") if isinstance(short, dict) else None,
            }
        )
    # الأسئلة التحريرية (بدون مفتاح مطبوع)
    written = []
    for w in ar.get("written_items") or []:
        figs = [cp(find_in("/tmp/ar7", p), "ar") for p in (w.get("images") or [])]
        rp = RUBRIC_BY_Q.get(w.get("number"))
        rimg = cp(find_in("/tmp/ar7", rp), "keys-ar") if rp else None
        written.append(
            {
                "id": w["id"],
                "number": w.get("number") or 0,
                "marks": w.get("marks") or 2,
                "question": "",
                "optionMarkers": None,
                "options": [],
                "correctIndex": -1,
                "figures": [f for f in figs if f] or None,
                "answerKey": rimg,
                "answerKeyLabel": f"معايير تقدير الوزارة للسؤال المقالي — سؤال {w.get('number')}" if rimg else None,
                "source": f"النموذج الوزاري — سؤال {w.get('number')}",
                "note": "سؤال تحريري: بيتصحح بمعايير التقدير (الصورة المرفقة)، مش بمفتاح إجابة، فمش داخل الدرجة الآلية.",
            }
        )
    if written:
        sections.append(
            {
                "key": "written",
                "label": "الأسئلة التحريرية من النموذج الوزاري (بدون مفتاح مطبوع)",
                "marksStated": 0,
                "items": written,
            }
        )
    papers.append(
        {
            "id": "arabic-2026-model9",
            "subjectId": "arabic",
            "label": "اللغة العربية",
            "kind": "comprehensive",
            "title": "اللغة العربية — ورقة على مواصفة ٢٠٢٦ (نموذج وزارة ٩ + النموذج الاسترشادي)",
            "durationMinutes": ar.get("duration_minutes") or 180,
            "marksTotal": ar["totals"].get("marks_filled") or ar["spec"]["total_marks"],
            "specTotal": ar["spec"]["total_marks"],
            "caveats": [
                f"الورقة {ar['totals']['questions_filled']} بندًا: {ar['totals'].get('auto_gradeable')} قابل للتصحيح الآلي والباقي لأ، والمجموع المطبوع على البنود {ar['totals']['marks_filled']} مقابل {ar['spec']['total_marks']} في المواصفة.",
                f"فرق الـ{ar['totals']['marks_filled'] - ar['spec']['total_marks']} درجات سببه سؤالا التعبير الوزاريان: كل واحد مطبوع عليه ٨ درجات، فصار التعبير ١٦ بدل ٨ في المواصفة. مفيش درجة مطبوعة اتغيّرت.",
                "النصوص ٢٠ درجة من ٢٤ (نقص ٤)، والقصة ٤ من ٥ (نقص درجة) — النقص مطبوع على القسم الناقص، مش متغطي بأسئلة مولّفة.",
                "الأسئلة المقالية معروضة على معايير تقدير الوزارة من نسخة مصورة متداولة من نموذج إجابة الدور الأول ٢٠٢٦ (الصفحات ٨–١١ من ١١)، مش منشورة على موقع الوزارة، والصفحات ١–٧ (الموضوعية) مش في النسخة.",
                "إجابات أسئلة النصوص والقصة باجتهاد وكيل المصدر مع تحقق بالعين، وكارت الإجابة بيطبع مستوى الثقة.",
            ],
            "realMarks": REAL_MARKS,
            "sectionsNote": (
                "توزيع المواضيع اللي فوق تصنيف لأسئلة الورقة، مش جدول درجات من الوزارة (مصدره تغطية صحافية، والقراءة اتخفضت درجة واحدة "
                "عشان المجموع يطابق ٨٠). درجات امتحان ٢٠٢٦ الحقيقي سؤالًا سؤالًا موجودة في الجدول اللي تحت."
            ),
            "sections": sections,
        }
    )
    print("arabic:", sum(len(s["items"]) for s in sections), "items")
except Exception as e:  # noqa: BLE001
    print("arabic FAILED:", e)

# ---------------------------------------------------------------- Italian 2026 shape
try:
    it = json.load(open("/tmp/it2/italian_2026_shape_paper.json", encoding="utf-8"))
    items = []
    for q in it["items"]:
        ci = q.get("correct_option_index")
        ci = (ci - 1) if isinstance(ci, int) and ci >= 1 else LETTERS.get(str(q.get("correct_option_letter") or "").lower(), -1)
        items.append(
            {
                "id": q["id"],
                "number": q.get("number") or 0,
                "marks": 1,
                "question": q.get("text") or "",
                "options": q.get("options") or [],
                "correctIndex": ci,
                "explanation": q.get("explanation_ar") or None,
                "source": f"إيطالي — {q.get('source_exam') or q.get('source_note') or 'ورقة ٢٠٢٦'} — سؤال {q.get('original_number') or q.get('number')}",
                "note": "الإجابة باجتهاد وكيل المصدر وشرحها موجود تحت؛ مفيش مفتاح منشور.",
            }
        )
    papers.append(
        {
            "id": "italian-2026-shape",
            "subjectId": "italian",
            "label": "اللغة الإيطالية",
            "kind": "comprehensive",
            "title": "إيطالي — ورقة على شكل ٢٠٢٦ (٢٥ سؤالًا / ٢٥ درجة)",
            "durationMinutes": None,
            "marksTotal": it["totals"]["marks"],
            "caveats": [
                "مفيش وقت مطبوع للورقة، لأن مفيش مصدر بيذكر مدة لشكل ٢٠٢٦.",
                "ترتيب الأقسام ترتيب وكيل المصدر، مش نسخة من ترتيب الورقة الحقيقية.",
                "تلات كلمات في قطعة ٢٠٢٦ اتكمّلوا من السياق لأن صورة الصحافة بتقص الهامش الشمال.",
                "مفيش مفتاح منشور: كل إجابة حللها وكيل المصدر وشرحها، والشرح معروض مع كل سؤال.",
                "١٢ سؤالًا من الجلسة الحقيقية ٢٠٢٦ و١٣ من كراسة منشورة ٢٠١٩.",
            ],
            "sections": [{"key": "all", "label": "الأسئلة (درجة لكل سؤال)", "items": items}],
        }
    )
    print("italian 2026:", len(items))
except Exception as e:  # noqa: BLE001
    print("italian 2026 FAILED:", e)

# ---------------------------------------------------------------- Italian booklet (practice)
try:
    itb = json.load(open("/tmp/it/italian_past_model_paper.json", encoding="utf-8"))
    groups = []
    for q in itb["items"]:
        g = q.get("chapter") or q.get("section") or "all"
        if not any(x["key"] == g for x in groups):
            groups.append({"key": g, "label": g, "items": []})
        ci = q.get("correct_option_index")
        ci = (ci - 1) if isinstance(ci, int) and ci >= 1 else LETTERS.get(str(q.get("correct_option_letter") or "").lower(), -1)
        groups[[x["key"] for x in groups].index(g)]["items"].append(
            {
                "id": q["id"],
                "number": q.get("number") or 0,
                "marks": 1,
                "question": q.get("text") or "",
                "options": q.get("options") or [],
                "correctIndex": ci if q.get("gradeable") is not False else -1,
                "explanation": q.get("explanation_ar") or None,
                "source": f"إيطالي — كراسة منشورة — سؤال {q.get('number')}",
                "note": "الدرجات لكل سؤال مش مطبوعة على الكراسة؛ المجموع المطبوع ٤٠ درجة." if False else None,
            }
        )
    papers.append(
        {
            "id": "italian-booklet-practice",
            "subjectId": "italian",
            "label": "اللغة الإيطالية",
            "kind": "practice",
            "title": "إيطالي — كراسة امتحان منشورة (٣٦ سؤالًا / ٤٠ درجة) — تدريب إضافي",
            "durationMinutes": itb.get("duration_minutes"),
            "marksTotal": itb["totals"]["marks_target_printed"],
            "caveats": [
                "دي ورقة تدريب إضافية، مش ورقة إيطالي الشاملة على شكل ٢٠٢٦.",
                "الكراسة بشكلها القديم، والسنة مش متأكدة، وتوزيع الدرجات لكل سؤال مش مطبوع.",
                "مدى توافقها مع المنهج مش معروف.",
                "الإجابات باجتهاد وكيل المصدر مع سبب لكل إجابة، والمقاليان بإجابات مرجعية من كتابته.",
            ],
            "sections": groups,
        }
    )
    print("italian booklet:", sum(len(g["items"]) for g in groups))
except Exception as e:  # noqa: BLE001
    print("italian booklet FAILED:", e)

def clean(o):
    """يشيل المفاتيح اللي قيمتها None عشان تبقى optional في TypeScript."""
    if isinstance(o, dict):
        return {k: clean(v) for k, v in o.items() if v is not None}
    if isinstance(o, list):
        return [clean(v) for v in o]
    return o


# منع تكرار نفس السؤال في أكتر من قسم (حصل في ورقة العربي: بندان مكتوبان ظهروا مرتين)
for _p in papers:
    _seen = set()
    for _sec in _p["sections"]:
        _keep = []
        for _it in _sec["items"]:
            if _it["id"] in _seen:
                continue
            _seen.add(_it["id"])
            _keep.append(_it)
        _sec["items"] = _keep

out = [
    'import type { ModelPaper } from "./model-paper-types";',
    "",
    "// مولَّد بـ scripts/gen-model-papers.py — متعدّلش بالإيد.",
    "",
    "export const modelPapers: ModelPaper[] = [",
]
for p in papers:
    out.append(json.dumps(clean(p), ensure_ascii=False, indent=1) + ",")
out.append("];")
out.append("")
out.append("export const modelPaperById = (id: string) => modelPapers.find((p) => p.id === id) ?? null;")
out.append("export const modelPapersForSubject = (subjectId: string) => modelPapers.filter((p) => p.subjectId === subjectId);")
out.append("")
open(os.path.join(ROOT, "lib/content/model-papers.ts"), "w", encoding="utf-8").write("\n".join(out))
print("papers written:", [p["id"] for p in papers])
print()
print("== إحصائية كل ورقة: عدد الأسئلة / اللي لها حرف إجابة / اللي لها صورة مفتاح ==")
for p in papers:
    items = [it for sec in p["sections"] for it in sec["items"]]
    letter = sum(1 for it in items if it.get("correctIndex", -1) >= 0)
    keyed = sum(1 for it in items if it.get("answerKey"))
    print(f"  {p['id']:28s} items={len(items):3d} letter={letter:3d} key_image={keyed:3d}")
