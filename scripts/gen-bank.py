#!/usr/bin/env python3
"""يولّد lib/content/bank.ts من ملف المصدر questions_all_flagged.json (usable = true فقط).
الاستخدام: python3 scripts/gen-bank.py <questions_all_flagged.json> <section_map_ch4.json> <مجلدات مفاتيح الإجابة...>
"""
import json, os, re, sys, collections

src, secmap_path, *keydirs = sys.argv[1:4 + 20]
src, secmap_path, keydirs = sys.argv[1], sys.argv[2], sys.argv[3:]
fl = json.load(open(src))
sm = {x['id']: x for x in json.load(open(secmap_path))}
keys = {}
for d in keydirs:
    if not os.path.isdir(d):
        continue
    for f in os.listdir(d):
        stem, ext = os.path.splitext(f)
        if ext.lower() in ('.jpg', '.jpeg', '.png'):
            keys[stem] = f

def norm(s):
    return re.sub(r'[\u064B-\u0652]', '', s or '')
def H(t, *kw):
    t = norm(t)
    return any(norm(k) in t for k in kw)

DIFF = {'easy': 'سهل', 'medium': 'متوسط', 'hard': 'صعب'}
SUBJ_AR = {'chemistry': 'كيمياء', 'physics': 'فيزياء'}
G_C2 = '🔬 الباب الثاني: التحليل الكيميائي'
G_C4 = '🔋 الباب الرابع: الكيمياء الكهربية'
G_P1 = '⚡ الباب الأول: الكهربية التيارية'
G_P4 = '〰️ الباب الرابع: دوائر التيار المتردد'
SEC = [
    ('chem-ch2-s1', 'التحليل الكيميائي الكمي', G_C2, ''),
    ('chem-ch2-s2', 'الكشف عن الكاتيونات', G_C2, ''),
    ('chem-ch2-s3', 'الكشف عن الأنيونات', G_C2, ''),
    ('chem-ch4-s1', 'الخلايا الجلفانية', G_C4, 'ص73'),
    ('chem-ch4-s2', 'الخلايا الجلفانية وإنتاج الطاقة الكهربية', G_C4, 'ص78'),
    ('chem-ch4-s3', 'الخلايا الإلكتروليتية وقوانين فاراداي', G_C4, 'ص87-88'),
    ('chem-ch4-s4', 'تطبيقات على التحليل الكهربي', G_C4, 'ص92'),
    ('chem-ch4-s5', 'تآكل المعادن', G_C4, 'ص94'),
    ('phys-ch1-s1', 'التيار الكهربي وقانون أوم', G_P1, 'ص3-4'),
    ('phys-ch1-s2', 'توصيل المقاومات', G_P1, 'ص4-8'),
    ('phys-ch1-s3', 'قانون أوم للدائرة المغلقة', G_P1, 'ص8-9'),
    ('phys-ch1-s4', 'قانونا كيرتشوف', G_P1, 'ص13-18'),
    ('phys-ch4-s1', 'دوائر التيار المتردد في مقاومة أومية بحثة', G_P4, 'ص90'),
    ('phys-ch4-s2', 'التيار المتردد ودائرة الملف (المفاعلة الحثية)', G_P4, 'ص91-92'),
    ('phys-ch4-s3', 'المكثف والمفاعلة السعوية', G_P4, 'ص93-96'),
    ('phys-ch4-s4', 'المعاوقة (R+L، R+C، R+L+C)', G_P4, 'ص96-99'),
    ('phys-ch4-s5', 'الدائرة المهتزة ودائرة الرنين', G_P4, 'ص100-102'),
]
CHEM = {'C1': 'chem-ch4-s1', 'C1b': 'chem-ch4-s2', 'C2': 'chem-ch4-s3', 'C2f': 'chem-ch4-s3', 'C3': 'chem-ch4-s4'}
PHYS = {'P1': 'phys-ch4-s1', 'P2': 'phys-ch4-s2', 'P3': 'phys-ch4-s3', 'P4': 'phys-ch4-s4', 'P5': 'phys-ch4-s5'}
CH1 = {'s1': 'phys-ch1-s1', 's2': 'phys-ch1-s2', 's3': 'phys-ch1-s3', 's4': 'phys-ch1-s4'}
CH2 = {'s1': 'chem-ch2-s1', 's2': 'chem-ch2-s2', 's3': 'chem-ch2-s3'}

def chem_cls(r):
    tag, t = norm(r['archive_lesson_tag']), r['text']
    if 'corrosion' in str(r.get('section')) or 'تآكل' in tag:
        return 'chem-ch4-s5'
    if 'تطبيقات التحليل' in tag:
        return 'chem-ch4-s4'
    if 'الخلايا الإلكتروليتية' in tag:
        return 'chem-ch4-s3'
    if 'إنتاج الطاقة' in tag:
        return 'chem-ch4-s2'
    return 'chem-ch4-s1'

def phys_cls(r):
    t = r['text'] + ' ' + ' '.join((r.get('options') or {}).values())
    if H(t, 'رنين', 'مهتز', 'الاهتزاز', 'التردد الطبيعى', 'تساوى المفاعل'):
        return 'phys-ch4-s5'
    if H(t, 'عدد اللفات', 'مساحة المقطع', 'طول الملف', 'نصف قطر الملف', 'قص'):
        return 'phys-ch4-s2'
    if H(t, 'معاوقة', 'زاوية الطور', 'فرق الجهد الكلى', 'فرق الجهد الكلي', 'RLC', 'LCR') or (H(t, 'ملف') and H(t, 'مكثف')):
        return 'phys-ch4-s4'
    if H(t, 'مكثف', 'المكثفات', 'مفاعلة سعوية', 'السعة', 'ميكروفاراد'):
        return 'phys-ch4-s3'
    if H(t, 'ملف', 'الحث', 'مفاعلة حثية', 'معامل الحث', 'هنرى', 'mH'):
        return 'phys-ch4-s2'
    return 'phys-ch4-s1'

def lid_of(r):
    if r['id'] in sm:
        code = sm[r['id']]['section']
        return CHEM[code] if r['chapter'] == 'chem-ch4' else PHYS[code]
    if r['chapter'] == 'chem-ch4':
        return chem_cls(r)
    if r['chapter'] == 'physics-ch4':
        return phys_cls(r)
    if r['chapter'] == 'chem-ch2':
        return CH2[r['section']]
    return CH1[r['section']]

OUR = {'chem-ch2', 'chem-ch4', 'physics-ch1', 'physics-ch4'}

def qobj(r):
    opts = r['options']
    letters = ['أ', 'ب', 'ج', 'د', 'هـ']
    order = [k for k in letters if k in opts]
    options = [opts[k] for k in order]
    ci = order.index(r['answer']) if r['answer'] in order else 0
    x = sm.get(r['id'])
    head, page = (x['book_heading'], x['book_page']) if x else (r['archive_lesson_tag'], '')
    note = x.get('note', '') if x else ''
    figs = ['/qbank/figs/' + os.path.basename(f) for f in (r.get('figure_files') or [])]
    o = {
        'id': r['id'], 'question': r['text'], 'options': options, 'correctIndex': ci, 'explanation': '',
        'figures': figs, 'answerKey': '/qbank/keys/' + keys[r['id']],
        'source': f"وزارة التربية والتعليم — {SUBJ_AR[r['subject']]} {r['year']}، {r['exam']}، سؤال {r['number_in_exam']}",
        'sourceUrl': (r.get('source') or {}).get('exam_page', ''),
        'bookHeading': head, 'bookPage': page,
        'difficulty': DIFF.get(r.get('difficulty', ''), 'متوسط'),
        'ministry': True, 'paperEligible': r.get('comprehensive_eligible') is not False,
    }
    if note:
        o['note'] = note
    return o

use = [r for r in fl if r.get('usable') and r['chapter'] in OUR and r['id'] in keys]
g = collections.defaultdict(list)
for r in use:
    g[lid_of(r)].append(qobj(r))

def ts(v):
    return json.dumps(v, ensure_ascii=False)

out = ['// ملف مولَّد آليًا: أسئلة امتحانات الوزارة الحقيقية موزَّعة على أقسام الكتاب. المصدر محفوظ مع كل سؤال.',
       '// التوليد: scripts/gen-bank.py من questions_all_flagged.json (usable = true فقط). لا تعدّله يدويًا.',
       'import type { Lesson } from "./types";', '', 'export const bankLessons: Lesson[] = [']
for lid, title, group, page in SEC:
    qs = g.get(lid, [])
    if not qs:
        continue
    ttl = title + (f' ({page})' if page else '')
    out += ['  {', f'    id: {ts(lid)},', f'    title: {ts(ttl)},', f'    group: {ts(group)},', '    status: "مكتمل",', '    review: [],', '    quiz: [']
    out += ['      ' + ts(q) + ',' for q in qs]
    out += ['    ],', '  },']
out.append('];')
open(os.path.join(os.path.dirname(__file__), '..', 'lib', 'content', 'bank.ts'), 'w').write('\n'.join(out) + '\n')
print('sections', sum(1 for lid, *_ in SEC if g.get(lid)), 'questions', sum(len(v) for v in g.values()))
for lid, title, _, _ in SEC:
    print(' ', lid, len(g.get(lid, [])))
