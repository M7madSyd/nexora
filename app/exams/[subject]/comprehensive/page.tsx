import Link from "@/components/HardLink";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { chaptersFor, displayTotalMarks, essayMarksCounted, essayMarksOf, isTrainingPaper, PAPER_SPECS } from "@/lib/exam-specs";
import { drawPaper } from "@/lib/exam-draw";
import ComprehensiveExam from "@/components/ComprehensiveExam";
import ModelPaperExam from "@/components/ModelPaperExam";
import { modelPaperById } from "@/lib/content/model-papers";

export const dynamic = "force-dynamic";

type SubjectId = "chemistry" | "physics" | "arabic" | "english" | "mathpure" | "mathapplied" | "italian";
const LABEL: Record<SubjectId, string> = {
  chemistry: "الكيمياء",
  physics: "الفيزياء",
  arabic: "اللغة العربية",
  english: "اللغة الإنجليزية",
  mathpure: "الرياضيات البحتة",
  mathapplied: "الرياضيات التطبيقية",
  italian: "اللغة الإيطالية",
};
// الإنجليزي: مسار الشامل بيعرض فصول = وحدات الكتاب (١–١٢) + القصة + النموذجين
// الوزاريين. فصول الوحدات أسئلتها من كتاب الوزارة (تدريب على الوحدة)، وفصول
// النماذج أسئلة وزارة حقيقية.
const SUBJECTS = ["chemistry", "physics", "arabic", "english", "mathpure", "mathapplied", "italian"];

/**
 * اسم الورقة في العنوان والزرار بيتبع نوعها: ورقة التدريب (الرياضيات
 * والإيطالي) مش امتحان وزارة، فمينفعش تقول للطالب «امتحان شامل» فوق ورقة
 * مكتوب عليها «ورقة تدريب».
 */
const paperName = (training: boolean) => (training ? "ورقة تدريب" : "امتحان شامل");
const startLabel = (training: boolean) => (training ? "ابدأ ورقة التدريب" : "ابدأ الامتحان الشامل");

export async function generateMetadata({ params }: { params: Promise<{ subject: string }> }): Promise<Metadata> {
  const { subject } = await params;
  const label = LABEL[subject as SubjectId] ?? "";
  const practice = PAPER_SPECS[subject as SubjectId] ? isTrainingPaper(subject as SubjectId) : false;
  const desc = practice
    ? `ورقة تدريب في ${label}: اختيار من متعدد على المنصة، بمراجعة كاملة بعد التسليم. مش نسخة من ورقة الوزارة.`
    : `امتحان شامل في ${label} على مواصفات الوزارة: تختار الفصول، والورقة بتتسحب من أسئلة امتحانات الوزارة الحقيقية بمراجعة كاملة بعد التسليم.`;
  return {
    title: `${practice ? "ورقة تدريب" : "امتحان شامل"} — ${label}`,
    description: desc,
    alternates: { canonical: `/exams/${subject}/comprehensive` },
  };
}

export default async function ComprehensivePage({
  params,
  searchParams,
}: {
  params: Promise<{ subject: string }>;
  searchParams: Promise<{ chapters?: string | string[]; r?: string }>;
}) {
  const { subject: rawSubject } = await params;
  if (!SUBJECTS.includes(rawSubject)) return notFound();
  const subject = rawSubject as SubjectId;
  const spec = PAPER_SPECS[subject];
  const chapters = chaptersFor(subject);
  const training = chapters.some((c) => c.sections.some((s) => s.pool.some((q) => q.ministry === false)));
  // مادة متسجلة بس ورقتها لسه ما وصلتش: بنقولها بصراحة بدل اختيار فصول فاضي
  if (spec.pending || !chapters.length) {
    return (
      <div>
        <Link href={`/exams/${subject}`} className="text-sm text-[var(--text-dim)]">→ امتحان {spec.label}</Link>
        <h1 className="text-xl font-black mt-2 mb-2">{paperName(training)} — {spec.label}</h1>
        <div className="card p-6 text-center text-sm">
          <p className="font-bold mb-2">الورقة الشاملة لسه بتتجهز</p>
          <p className="text-[var(--text-dim)]">
            بنجهّز ورقة {spec.label} من امتحانات الوزارة بمفاتيحها. لحد ما تنزل، تقدر تتدرب على دروس المادة وامتحانها المؤقت.
          </p>
          <Link href={`/exams/${subject}`} className="btn btn-primary inline-block mt-4">امتحان {spec.label} المؤقت والتدريب</Link>
        </div>
      </div>
    );
  }
  const sp = await searchParams;
  const raw = sp.chapters;
  const wanted = Array.isArray(raw) ? raw : raw ? raw.split(",") : [];
  const selected = chapters.filter((c) => wanted.includes(c.id));

  if (!selected.length) {
    return (
      <div className="pb-20 sm:pb-0">
        <Link href={`/exams/${subject}`} className="text-sm text-[var(--text-dim)]">→ امتحان {spec.label}</Link>
        <h1 className="text-xl font-black mt-2 mb-1">{paperName(training)} — {spec.label}</h1>
        <p className="text-sm text-[var(--text-dim)] mb-4">
          {training
            ? "اختار الفصول اللي عايز تتدرب عليها. ورقة التدريب بتتسحب من أسئلة الفصول دي بس، من غير تكرار سؤال."
            : subject === "english"
              ? "اختار الفصول اللي عايز تتمتحن فيها: الوحدات والقصة أسئلتها من كتاب الوزارة، والنموذجين الوزاريين أسئلة وزارة حقيقية. الورقة بتتسحب من الفصول دي بس."
              : "اختار الفصول اللي عايز تتمتحن فيها. الورقة بتتسحب من أسئلة امتحانات الوزارة الحقيقية في الفصول دي بس."}
        </p>
        <p className="text-[11px] text-[var(--text-dim)] mb-4">
          «موثق» يعني سؤال من ورقة وزارة حقيقية وإجابته مؤكدة من المصدر — مش سؤال مكتوب على المنصة.
        </p>
        {/* الإنجليزي: جنب الورقتين الوزاريتين، تدريب مركّز على الوحدات ١–٦ لوحده (مش ورقة وزارة) */}
        {subject === "english" ? (
          <Link href="/exams/english/u1-6" className="card p-4 flex items-center gap-3 mb-4">
            <div className="flex-1 min-w-0">
              <p className="font-black text-sm">تدريب مركّز على الوحدات ١–٦ (١٤ سؤالًا)</p>
              <p className="text-xs text-[var(--text-dim)]">
                قواعد ومفردات وقطعة قراءة على الوحدات ١–٦ بس — ورقة تدريب، مش ورقة وزارة
              </p>
            </div>
            <span className="chip text-xs whitespace-nowrap">تدريب</span>
          </Link>
        ) : null}
        <form method="get" id="chapters-form" className="card p-5 space-y-3">
          {chapters.map((c) => (
            <label key={c.id} className="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" name="chapters" value={c.id} defaultChecked className="mt-1 w-4 h-4 accent-[var(--accent-solid)]" />
              <span className="flex-1">
                <span className="font-bold block">{c.title}</span>
                {c.sourceNote ? (
                  <span className="block text-[11px] text-[var(--text-dim)] mt-0.5">{c.sourceNote}</span>
                ) : null}
                <span className="text-xs text-[var(--text-dim)]">
                  {(() => {
                    const names = c.sections.map((s) =>
                      s.title
                        .replace(/\s*\(ص[^)]+\)\s*$/, "")
                        .replace(/^الكتاب\s*\([^)]*\)\s*:\s*/, "")
                        .trim()
                    );
                    // قسم واحد بس ⇒ العنوان نفسه هو اسم الورقة، فمش محتاج نكرره
                    const sameAsChapter = names.length === 1;
                    const head = `${c.total} ${spec.questionLabel ?? "سؤال وزارة"}`;
                    const body = sameAsChapter
                      ? head
                      : `${head} في ${c.sections.length} أقسام: ${names.join("، ")}`;
                    return c.eligible < c.total ? `${body} — القابل للتقييم ${c.eligible} سؤال` : body;
                  })()}
                </span>
              </span>
            </label>
          ))}
          <button type="submit" className="btn btn-primary w-full mt-2 hidden sm:block">{startLabel(training)}</button>
        </form>
        {/* على الموبايل: زرار البداية ثابت تحت الشاشة، عشان الطالب ميمشيش لآخر
            قائمة طويلة من الفصول كل مرة. فوق شريط التنقل السفلي (56px). */}
        <div
          className="sm:hidden fixed inset-x-0 bottom-14 z-40 px-4 pt-2 pb-3"
          style={{ background: "linear-gradient(to top, var(--bg) 72%, transparent)" }}
        >
          <button type="submit" form="chapters-form" className="btn btn-primary w-full shadow-lg">
            {startLabel(training)}
          </button>
        </div>
        <div className="card p-4 mt-4 text-xs text-[var(--text-dim)] space-y-2">
          <p className="font-black text-[var(--text)]">
            {training ? "ملاحظة على الورقة" : "المواصفة اللي الورقة بتتمشي عليها"}
          </p>
          {training ? (
            <p>{spec.practiceNote}</p>
          ) : (
            <p>
              {spec.mcqCount} اختيار من متعدد من {spec.mcqCount + spec.essayCount} سؤالًا، {displayTotalMarks(spec)} درجة.
              {essayMarksCounted(spec)
                ? ""
                : ` (المواصفة ${spec.totalMarks} درجة، بس ${essayMarksOf(spec)} درجات المقالي مش محسوبة في المجموع لحد ما تصحيحها يشتغل.)`}
            </p>
          )}
          {spec.specNote ? <p>{spec.specNote}</p> : null}
          <p>{spec.difficultyNote}</p>
          <p>
            {(spec.sections ?? []).some((s) => s.tag)
              ? "الورقة بتطلع كاملة على مواصفة الوزارة: لو الوحدات المختارة مفيهاش أسئلة كفاية في قسم، القسم ده بيتكمّل من بنك أوراق الوزارة، والورقة بتقولك فوق منها أنهي أقسام اتكمّلت — من غير تكرار سؤال."
              : "لو الفصول اللي اختارتها مش كفاية لتغطية عدد أسئلة المواصفة، هنقولك عدد الأسئلة المتاح فعلًا وتقدر تبدأ بيه — من غير تكرار سؤال."}
          </p>
        </div>
      </div>
    );
  }

  const seed = typeof sp.r === "string" && sp.r ? sp.r : Math.random().toString(36).slice(2, 8);
  const draw = drawPaper(subject, selected.map((c) => c.id), seed);
  const chaptersLabel = selected.map((c) => c.title).join(" + ");
  const base = `/exams/${subject}/comprehensive?chapters=${selected.map((c) => c.id).join(",")}`;
  const newSeed = Math.random().toString(36).slice(2, 8);

  if (!draw.questions.length) {
    return (
      <div>
        <Link href={base} className="text-sm text-[var(--text-dim)]">→ اختيار الفصول</Link>
        <div className="card p-6 mt-3 text-center">الفصول المختارة مفيهاش أسئلة وزارة لحد الآن.</div>
      </div>
    );
  }

  return (
    <div>
      <Link href={`/exams/${subject}/comprehensive`} className="text-sm text-[var(--text-dim)]">→ اختيار الفصول</Link>
      <div className="flex items-center justify-between gap-3 mt-2 mb-3">
        <h1 className="text-xl font-black">{paperName(training)} — {spec.label}</h1>
        <a href={`${base}&r=${newSeed}`} className="chip text-xs whitespace-nowrap">أسئلة جديدة</a>
      </div>
      {spec.practiceNote ? (
        <div className="card p-3 mb-3 text-xs text-[var(--text-dim)]">
          <b className="text-[var(--text)]">ملاحظة على الورقة:</b> {spec.practiceNote}
        </div>
      ) : null}
      <ComprehensiveExam
        key={seed}
        spec={spec}
        chaptersLabel={chaptersLabel}
        draw={draw}
        questions={draw.questions}
        quizId={`comp/${subject}/${seed}`}
        subjectId={subject}
        scoreId={`comp/${subject}`}
        retakeHref={`${base}&r=${seed}`}
        newDrawHref={`${base}&r=${newSeed}`}
      />
    </div>
  );
}
