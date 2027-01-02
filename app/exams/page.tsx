import Link from "@/components/HardLink";
import Icon, { SUBJECT_ICONS } from "@/components/Icon";
import { subjects, totalQuestions } from "@/lib/content";
import { modelPapers } from "@/lib/content/model-papers";
import { arabicReal2026 } from "@/lib/content/arabic-real-2026";
import { PAPER_SPECS, chaptersFor, displayTotalMarks, essayMarksOf, essayMarksCounted, type ExamSubjectId } from "@/lib/exam-specs";
import { drawPaper } from "@/lib/exam-draw";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "الامتحانات | هذاكر معاك hazakerm3ak" },
  description: "امتحانات تدريبية بأسلوب الوزارة لكل مواد تالتة ثانوي، بأسئلة عشوائية من بنك أكبر في كل محاولة.",
  alternates: { canonical: "/exams" },
  openGraph: { title: "الامتحانات | هذاكر معاك hazakerm3ak", description: "امتحانات تدريبية بأسلوب الوزارة لكل مواد تالتة ثانوي، بأسئلة عشوائية من بنك أكبر في كل محاولة.", url: "/exams", siteName: "هذاكر معاك", locale: "ar_EG", type: "website" },
};


type PaperRow = { href: string; title: string; meta: string; tag?: string; note?: string };
type PaperGroup = { subjectId: string; subjectLabel: string; papers: PaperRow[] };

function modelRow(p: (typeof modelPapers)[number]): PaperRow {
  const items = p.sections.reduce((n, s) => n + s.items.length, 0);
  const auto = p.sections.reduce(
    (n, s) => n + s.items.filter((it) => it.correctIndex >= 0).reduce((m, it) => m + it.marks, 0),
    0,
  );
  const autoQs = p.sections.reduce((n, s) => n + s.items.filter((it) => it.correctIndex >= 0).length, 0);
  return {
    href: `/exams/model/${p.id}`,
    title: p.title,
    meta: `${items} سؤال • ${p.marksTotal} درجة • الآلي ${autoQs} سؤال (${auto} درجة)${p.reviewOnly ? " • مراجعة بلا تصحيح آلي" : ""}`,
    tag: p.reviewOnly ? "مراجعة" : p.kind === "practice" ? "تدريب" : "افتح",
  };
}

function drawRow(
  subjectId: ExamSubjectId,
  title: string,
  opts?: { chapterIds?: string[]; href?: string; note?: string },
): PaperRow {
  const spec = PAPER_SPECS[subjectId];
  // الأرقام المعروضة هي اللي الطالب بيشوفها فعلًا من البنك، مش أرقام المواصفة.
  const chapters = opts?.chapterIds ?? chaptersFor(subjectId).map((c) => c.id);
  const draw = drawPaper(subjectId, chapters, "exams-index");
  const items = draw.sections.reduce((n, sec) => n + sec.questions.length, 0);
  const autoItems = draw.sections.reduce((n, sec) => n + sec.questions.filter((it) => it.correctIndex >= 0).length, 0);
  const autoMarks = draw.sections.reduce(
    (n, sec) => n + sec.marksPerQuestion * sec.questions.filter((it) => it.correctIndex >= 0).length,
    0,
  );
  const specQs = spec.sections ? spec.sections.reduce((n, sec) => n + sec.count, 0) : spec.mcqCount + spec.essayCount;
  return {
    href: opts?.href ?? `/exams/${subjectId}/comprehensive`,
    title,
    meta: `${items} سؤال • ${displayTotalMarks(spec)} درجة${
      essayMarksCounted(spec) ? "" : ` (المقالي ${essayMarksOf(spec)} مش محسوبة)`
    } • الآلي ${autoItems} سؤال (${autoMarks} درجة)`,
    note:
      opts?.note ??
      (items < specQs
        ? `على المواصفة ${specQs} سؤالًا • ${displayTotalMarks(spec)} درجة — الناقص مطبوع على الورقة نفسها`
        : undefined),
    tag: "سحب",
  };
}

const byId = (id: string) => modelPapers.find((p) => p.id === id);

/**
 * زراير «امتحان شامل» في كروت المواد. عربي/إنجليزي/إيطالي مستنيين أوراقهم
 * اللي بتتبني من امتحانات الوزارة: أول ما توصل، كل مادة بتتضاف هنا بسطر واحد
 * { href: `/exams/<id>/comprehensive`, label: "📝 امتحان شامل" } من غير أي
 * تغيير في شكل الصفحة.
 */
const COMPREHENSIVE_LINKS: Record<string, { href: string; label: string }[]> = {
  chemistry: [{ href: "/exams/chemistry/comprehensive", label: "📝 امتحان شامل" }],
  physics: [{ href: "/exams/physics/comprehensive", label: "📝 امتحان شامل" }],
  english: [{ href: "/exams/english/comprehensive", label: "📝 امتحان شامل" }],
  arabic: [{ href: "/exams/arabic/comprehensive", label: "📝 امتحان شامل" }],
  italian: [{ href: "/exams/italian/comprehensive", label: "📝 ورقة تدريب (٢٨ سؤال)" }],
  math: [
    { href: "/exams/mathpure/comprehensive", label: "📝 امتحان شامل — بحتة" },
    { href: "/exams/mathapplied/comprehensive", label: "📝 امتحان شامل — تطبيقية" },
  ],
};

const PAPER_GROUPS: PaperGroup[] = [
  {
    subjectId: "arabic",
    subjectLabel: "اللغة العربية",
    // ورقة «نموذج وزارة ٩ + النموذج الاسترشادي» اتشالت من القايمة ٣٠ ديسمبر
    // بطلب محمد: العربي يبقى فيه الامتحان الشامل والامتحان الحقيقي بس. الداتا
    // والصفحة لسه موجودين في model-papers.ts والرابط المباشر شغال — بترجع هنا
    // بسطر واحد وقت ما نحتاج، من غير ما نمسح أي سؤال.
    papers: [modelRow(arabicReal2026)],
  },
  {
    subjectId: "english",
    subjectLabel: "اللغة الإنجليزية",
    papers: [
      // تدريب محمد على الوحدات ١–٦ قبل امتحان ٤ يناير — ورقة تدريب مش ورقة وزارة
      {
        href: "/exams/english/u1-6",
        title: "تدريب مركّز على الوحدات ١–٦ (١٤ سؤالًا)",
        meta: "١٤ سؤال اختيار من متعدد • قواعد ومفردات وقطعة قراءة • تصحيح فوري وشرح بعد كل إجابة",
        note: "ورقة تدريب على الوحدات ١–٦ بس — مش ورقة وزارة، ومفيش أي سؤال من الوحدات ٧–١٢",
        tag: "تدريب",
      },
      // الورقة اللي بتتسحب فعليًا من فصول الإنجليزي (الوحدات ١–١٢ + القصة + النموذجين)
      drawRow("english", "الإنجليزي — امتحان شامل على مواصفة ٢٠٢٦"),
      byId("english-2026-model1") ? modelRow(byId("english-2026-model1")!) : null,
      // النموذج التاني مكانش مذكور في «أوراق كل مادة» مع إنه موجود في اختيار فصول الشامل.
      drawRow("english", "إنجليزي — النموذج الوزاري الإرشادي ٢٠٢٦ (نموذج ٢)", {
        chapterIds: ["eng-model-2026-2"],
        href: "/exams/english/comprehensive?chapters=eng-model-2026-2",
        note: "نموذج الوزارة التاني: ٣٦ سؤال اختيار من متعدد (النموذج الأول فيه ٣٨). المقالي التلاتة من النموذج الأول.",
      }),
      // امتحان الدور الأول ٢٠٢٦ الحقيقي — الدفعة ١ من بنك الأوراق.
      // اتشال من القايمة ساعات في ٢ يناير لأن أسئلة القراءة الـ١٦ كانت من غير قطع،
      // وسؤالين كان نصهم بايظ ("$65" و"$6d")؛ قطعتي القراءة اتوصلوا من ورقة
      // الامتحان نفسها والسؤالين اتصلحوا، فبقى معروض تاني.
      drawRow("english", "إنجليزي — امتحان الدور الأول ٢٠٢٦ (ورقة حقيقية)", {
        chapterIds: ["eng-2026-first"],
        href: "/exams/english/comprehensive?chapters=eng-2026-first",
        note: "٣٩ سؤال اختيار من متعدد + مقاليين على الرواية، وقطعتَي القراءة معروضين مع أسئلتهم.",
      }),
    ].filter((r): r is PaperRow => Boolean(r)),
  },
  {
    subjectId: "italian",
    subjectLabel: "اللغة الإيطالية",
    // الورقتين القديمتين (italian-2026-shape و italian-booklet-practice) اتشالوا
    // من القائمة ٢٨ ديسمبر: فيهم أسئلة قراءة من غير نص القطعة، يعني مش قابلة
    // للحل. الداتا لسه موجودة في model-papers.ts زي ما هي، وبترجع هنا أول ما
    // نصوص القطع توصل من مصدر الوزارة — مفيش نص اتألف مكانها.
    papers: [],
  },
  {
    subjectId: "physics",
    subjectLabel: "الفيزياء",
    papers: [drawRow("physics", "الفيزياء — امتحان شامل على مواصفة ٢٠٢٦")],
  },
  {
    subjectId: "chemistry",
    subjectLabel: "الكيمياء",
    papers: [drawRow("chemistry", "الكيمياء — امتحان شامل على مواصفة ٢٠٢٦")],
  },
  {
    subjectId: "mathpure",
    subjectLabel: "الرياضيات البحتة",
    papers: [drawRow("mathpure", "الرياضيات البحتة — امتحان شامل على مواصفة ٢٠٢٦")],
  },
  {
    subjectId: "mathapplied",
    subjectLabel: "الرياضيات التطبيقية",
    papers: [
      drawRow("mathapplied", "الرياضيات التطبيقية — امتحان شامل على مواصفة ٢٠٢٦"),
      byId("applied-maths-2026-model1") ? modelRow(byId("applied-maths-2026-model1")!) : null,
    ].filter((r): r is PaperRow => Boolean(r)),
  },
];

export default function ExamsPage() {
  return (
    <div>
      <h1 className="text-2xl font-black mb-1"><Icon name="exams" size={22} className="inline-block ml-1" /> الامتحانات والأسئلة</h1>
      <p className="text-[var(--text-dim)] text-sm mb-5">
        15 سؤالًا عشوائيًا من كل دروس المادة — اختار: تدريب بتصحيح فوري وشرح بعد كل سؤال، أو امتحان مؤقت (20 دقيقة) من غير إجابات لحد التسليم
      </p>
      <div className="space-y-3">
        {subjects.map((s) => (
          <div key={s.id} className="card p-4 flex items-center gap-4">
            <span className="text-[var(--accent)]"><Icon name={SUBJECT_ICONS[s.id] ?? "book"} size={30} strokeWidth={1.6} /></span>
            <div className="flex-1 min-w-0">
              <h2 className="font-black">{s.title}</h2>
              <p className="text-xs text-[var(--text-dim)] truncate">{s.description}</p>
              <p className="text-xs text-[var(--text-dim)] mt-1">{totalQuestions(s)} سؤال</p>
            </div>
            <div className="flex flex-col gap-2 shrink-0">
              {(COMPREHENSIVE_LINKS[s.id] ?? []).map((l) => (
                <Link key={l.href} href={l.href} className="btn btn-primary text-xs px-3 py-2 text-center">{l.label}</Link>
              ))}
              <Link href={`/exams/${s.id}?mode=timed`} className={`btn text-xs px-3 py-2 text-center ${["chemistry", "physics", "arabic"].includes(s.id) ? "btn-ghost" : "btn-primary"}`}>⏱ امتحان مؤقت</Link>
              <Link href={`/exams/${s.id}`} className="btn btn-ghost text-xs px-3 py-2 text-center">تدريب</Link>
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-lg font-black mt-8 mb-1">أوراق كل مادة</h2>
      <p className="text-xs text-[var(--text-dim)] mb-3">
        كل مادة وورقتها/ورقهاها: عدد الأسئلة، والدرجة، والدرجة اللي بتتصحح آلي.
      </p>
      <div className="space-y-5">
        {PAPER_GROUPS.filter((g) => g.papers.length > 0).map((g) => (
          <div key={g.subjectId}>
            <h3 className="font-black text-sm mb-2">{g.subjectLabel}</h3>
            <div className="space-y-2">
              {g.papers.map((row) => (
                <Link key={row.href} href={row.href} className="card p-4 flex items-center gap-3">
                  <div className="flex-1 min-w-0">
                    <p className="font-black text-sm">{row.title}</p>
                    <p className="text-xs text-[var(--text-dim)]">{row.meta}</p>
                    {row.note ? <p className="text-[11px] text-[var(--text-dim)] mt-1">{row.note}</p> : null}
                  </div>
                  <span className="chip text-xs whitespace-nowrap">{row.tag ?? "افتح"}</span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
