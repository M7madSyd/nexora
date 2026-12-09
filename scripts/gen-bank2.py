#!/usr/bin/env python3
"""يبني lib/content/bank.ts من البولين المرتبطين بالأبواب (فيزياء وكيمياء).

المصدر: physics_pool_chaptered.json و chemistry_pool_chaptered.json من حزمة
chapter_coverage. الصفوف القديمة اللي موجودة في البنك بتفضل زي ما هي (بمفتاح
إجابتها وصورها)، والصفوف الجديدة بتتضاف من البول.

قاعدة الأهلية للورقة: صف داخل ورقة لو كل صوره موجودة في public/qbank/figs.
الصف اللي شكله مش موجود بيتحط في البنك للتدريب بس (paperEligible=false) وملاحظة
بتقول إن الشكل الأصلي مش متاح — عشان مفيش سؤال يتحل من غير شكله.
"""
import json, os, glob, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
POOLS = {
    "physics": "/tmp/cc/chapter_coverage/physics_pool_chaptered.json",
    "chemistry": "/tmp/cc/chapter_coverage/chemistry_pool_chaptered.json",
}
MAPS = {
    subject: json.load(open(path, encoding="utf-8"))
    for subject, path in {
        "physics": "/tmp/cc/chapter_coverage/physics_chapter_map.json",
        "chemistry": "/tmp/cc/chapter_coverage/chemistry_chapter_map.json",
    }.items()
}
PREFIX = {"physics": "phys", "chemistry": "chem"}
EMOJI = {"physics": "⚡", "chemistry": "🔬"}
DIFF = {"easy": "سهل", "medium": "متوسط", "hard": "صعب"}
LETTERS = ["أ", "ب", "ج", "د"]
SUBJ_AR = {"physics": "فيزياء", "chemistry": "كيمياء"}

# تصحيح وسوم المصدر اللي تخالف الكتاب نفسه.
# إشعاع الجسم الأسود ومنحنى بلانك: الباب الخامس (ازدواجية الموجة والجسيم) ص١٠٨-١١٠،
# مش الباب السادس (الأطياف الذرية) اللي بيبدأ من ص١٢٢ بنموذج بور.
TAG_CHAPTER_FIX = {"إشعاع الجسم الأسود": "ch5"}

existing = json.load(open("/tmp/bank.json", encoding="utf-8"))
old_rows = {q["id"]: q for l in existing for q in l["quiz"]}
old_lesson_of = {q["id"]: l["id"] for l in existing for q in l["quiz"]}
figs_present = set(os.path.basename(p) for p in glob.glob(os.path.join(ROOT, "public/qbank/figs/*")))
keys_present = set(os.path.basename(p)[:-4] for p in glob.glob(os.path.join(ROOT, "public/qbank/keys/*")))
# صور شرح/حل لكل سؤال من وكيل المصدر: public/qbank/expl/<question_id>.png
# دي بتتقدم على صورة مفتاح الامتحان كله، وبتتحط بس لو الصورة موجودة فعلًا.
expl_present = set(os.path.basename(p)[:-4] for p in glob.glob(os.path.join(ROOT, "public/qbank/expl/*.png")))
# مش كل صورة فيها الإجابة: 37 صورة طلعت قصاصة نص السؤال من غير شريط «الإجابة (س)».
# القايمة دي بتتولد من فحص لون الشريط الأخضر، والصورة بتتحسب مفتاح إجابة بس لو الشريط موجود.
if os.path.exists("/tmp/expl_ok.json"):
    expl_present &= set(json.load(open("/tmp/expl_ok.json", encoding="utf-8")))

lessons = []          # list of dicts: id,title,group,quiz[]
by_lesson = {}
placed = set()

def lesson_for(subject, chapter_key, section_key, title):
    lid = f"{PREFIX[subject]}-{chapter_key}-{section_key}"
    if lid not in by_lesson:
        cmap = MAPS[subject]
        names = cmap["chapter_names"]
        cname = names.get(f"{subject}-{chapter_key}") or names.get(f"{PREFIX[subject]}-{chapter_key}") or chapter_key
        cname = re.sub(r"^الباب\s*[٠-٩0-9]+\s*:\s*", "", cname).strip()
        num_key = chapter_key.replace("ch", "")
        num = {"1": "الأول", "2": "الثاني", "3": "الثالث", "4": "الرابع", "5": "الخامس",
               "6": "السادس", "7": "السابع", "8": "الثامن"}.get(num_key, num_key)
        group = f"{EMOJI[subject]} الباب {num}: {cname}"
        les = {"id": lid, "title": title, "group": group, "quiz": []}
        by_lesson[lid] = les
        lessons.append(les)
    return by_lesson[lid]

stats = {}
for subject, path in POOLS.items():
    pool = json.load(open(path, encoding="utf-8"))
    # رتّب: الباب، وبعدين القسم، وبعدين رقم السؤال في الامتحان
    def sec_of(r):
        return r.get("section") or r.get("lesson_tag") or "s1"
    pool.sort(key=lambda r: (r["chapter"], sec_of(r), str(r.get("year")), str(r.get("number_in_exam"))))
    section_index = {}
    for r in pool:
        ch = r["chapter"].split("-")[-1]           # ch2
        ch = TAG_CHAPTER_FIX.get((r.get("lesson_tag") or "").strip(), ch)
        sec_raw = sec_of(r)
        key = (subject, ch, sec_raw)
        if key not in section_index:
            section_index[key] = f"s{len([k for k in section_index if k[0] == subject and k[1] == ch]) + 1}"
        sec = section_index[key]
        tag = r.get("lesson_tag") or sec_raw
        les = lesson_for(subject, ch, sec, tag)
        placed.add(r["id"])
        if r["id"] in old_rows:
            les["quiz"].append(old_rows[r["id"]])
            continue
        need = [os.path.basename(f) for f in r.get("figure_files") or []]
        missing = [n for n in need if n not in figs_present]
        opts = r.get("options") or {}
        options = [opts.get(L, "") for L in LETTERS] if isinstance(opts, dict) else list(opts)
        letter = (r.get("answer") or "").strip()
        ci = LETTERS.index(letter) if letter in LETTERS else 0
        src = r.get("source") or {}
        src_url = src.get("exam_page") or src.get("pdf") or ""
        kind = src.get("kind") or ""
        q = {
            "id": r["id"],
            "question": r.get("text") or "",
            "options": options,
            "correctIndex": ci,
            "explanation": "",
            "figures": [f"/qbank/figs/{n}" for n in need if n in figs_present],
            "source": f"وزارة التربية والتعليم — {SUBJ_AR[subject]} {r.get('year','')}، {r.get('session','')}، سؤال {r.get('number_in_exam','')}",
            "bookHeading": tag,
            "bookPage": "",
            "difficulty": DIFF.get(r.get("difficulty") or "", "متوسط"),
            "ministry": True,
            "paperEligible": not missing,
        }
        if src_url:
            q["sourceUrl"] = src_url
        if missing:
            q["note"] = "الشكل الأصلي للسؤال مش متاح على المنصة، فالسؤال للتدريب بس ومش بينزل في ورقة بتتصحح."
        elif r.get("syllabus_risk"):
            q["note"] = "موسوم باحتمال إنه خارج نطاق المنهج المقرر — محتاج مراجعة قبل ما يتحسب في ورقة."
        if r["id"] in expl_present:
            q["answerKey"] = f"/qbank/expl/{r['id']}.png"
            q["answerKeyLabel"] = f"شوف صورة حل السؤال ده في ملف الوزارة — سؤال {r.get('number_in_exam','')}"
        elif r["id"] in keys_present:
            q["answerKey"] = f"/qbank/keys/{r['id']}.jpg"
            q["answerKeyLabel"] = f"مفتاح إجابة الامتحان كله — دور على سؤال {r.get('number_in_exam','')}"
        les["quiz"].append(q)
        stats.setdefault(subject, {"new": 0, "no_key": 0, "missing_fig": 0})
        stats[subject]["new"] += 1
        if "answerKey" not in q:
            stats[subject]["no_key"] += 1
        if missing:
            stats[subject]["missing_fig"] += 1

# صفوف قديمة مش موجودة في البولين: نلحقها بأول قسم في بابها
orphans = [q for i, q in old_rows.items() if i not in placed]
for q in orphans:
    old_lid = old_lesson_of[q["id"]]
    m = re.match(r"^(chem|phys)-(ch\d+)-", old_lid)
    if not m:
        continue
    subject = "chemistry" if m.group(1) == "chem" else "physics"
    ch = m.group(2)[2:]
    target = next((l for l in lessons if l["id"].startswith(f"{PREFIX[subject]}-{ch}-")), None)
    if target:
        target["quiz"].append(q)

# اسم القسم اللي بيتكرر جوه نفس الباب بيتاخد رقمه عشان يبقى مميز في القائمة
AR = "٠١٢٣٤٥٦٧٨٩"
def arnum(n):
    return "".join(AR[int(c)] if c.isdigit() else c for c in str(n))
seen = {}
for l in lessons:
    key = (l["group"], l["title"])
    seen.setdefault(key, []).append(l)
for (group, title), group_lessons in seen.items():
    if len(group_lessons) > 1:
        for i, l in enumerate(group_lessons, 1):
            l["title"] = f"{title} ({arnum(i)})"

def js(v):
    return json.dumps(v, ensure_ascii=False)

out = ["// ملف مولَّد آليًا: أسئلة امتحانات الوزارة موزَّعة على أبواب الكتاب.",
       "// التوليد: scripts/gen-bank2.py من physics/chemistry_pool_chaptered.json (حزمة chapter_coverage).",
       "// لا تعدّله يدويًا. الصف اللي شكله مش متاح بيبقى paperEligible=false عشان ميدخلش ورقة بتتصحح.",
       'import type { Lesson } from "./types";',
       "",
       "export const bankLessons: Lesson[] = ["]
for l in lessons:
    out.append("  {")
    out.append(f"    id: {js(l['id'])},")
    out.append(f"    title: {js(l['title'])},")
    out.append(f"    group: {js(l['group'])},")
    out.append('    status: "مكتمل",')
    out.append("    review: [],")
    out.append("    quiz: [")
    for q in l["quiz"]:
        out.append("      " + js(q) + ",")
    out.append("    ],")
    out.append("  },")
out.append("];")
# تمريرة أخيرة: أي صف (حتى الصفوف القديمة الملحوقة) عنده صورة حل ومش متسجّل لها مفتاح،
# بنربطها هنا، عشان مفيش صف يفضل من غير مفتاح وهو موجود على المنصة.
for l in lessons:
    for q in l["quiz"]:
        if "answerKey" in q:
            continue
        if q["id"] in expl_present:
            q["answerKey"] = f"/qbank/expl/{q['id']}.png"
            q["answerKeyLabel"] = "شوف صورة حل السؤال ده في ملف الوزارة"

open(os.path.join(ROOT, "lib/content/bank.ts"), "w", encoding="utf-8").write("\n".join(out) + "\n")
print("lessons:", len(lessons), "questions:", sum(len(l['quiz']) for l in lessons), "orphans placed:", len(orphans))
print("stats:", stats)
