import Link from "@/components/HardLink";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { chaptersFor, displayTotalMarks, essayMarksCounted, essayMarksOf, PAPER_SPECS } from "@/lib/exam-specs";
import { drawPaper } from "@/lib/exam-draw";
import ComprehensiveExam from "@/components/ComprehensiveExam";
import ModelPaperExam from "@/components/ModelPaperExam";
import { modelPaperById } from "@/lib/content/model-papers";

export const dynamic = "force-dynamic";

type SubjectId = "chemistry" | "physics" | "arabic" | "english" | "mathpure" | "mathapplied";
const LABEL: Record<SubjectId, string> = {
  chemistry: "الكيمياء",
  physics: "الفيزياء",
  arabic: "اللغة العربية",
  english: "اللغة الإنجليزية",
  mathpure: "الرياضيات البحتة",
  mathapplied: "الرياضيات التطبيقية",
};
// الإنجليزي: مفيش بنك أسئلة وزارة على المنصة، فمسار الشامل بيعرض النموذج الوزاري الاسترشادي ٢٠٢٦
// كامل بنفس شكل الورقة (أقسام + درجات + وقت) بدل ما الصفحة ترجع ٤٠٤.
const SUBJECTS = ["chemistry", "physics", "arabic", "mathpure", "mathapplied"];

export async function generateMetadata({ params }: { params: Promise<{ subject: string }> }): Promise<Metadata> {
  const { subject } = await params;
  const label = LABEL[subject as SubjectId] ?? "";
  const practice = PAPER_SPECS[subject as SubjectId]?.paperKind === "practice_mcq";
  const desc = practice
    ? `امتحان شامل في ${label}: ورقة تدريب اختيار من متعدد على المنصة من أسئلة امتحانات الوزارة الحقيقية، بمراجعة كاملة بعد التسليم.`
    : `امتحان شامل في ${label} على مواصفات الوزارة: تختار الفصول، والورقة بتتسحب من أسئلة امتحانات الوزارة الحقيقية بمراجعة كاملة بعد التسليم.`;
  return {
    title: `امتحان شامل — ${label}`,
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
  // العربي: الورقة الأساسية هي ورقة المواصفة (v9)، وصفحة الشامل القديمة بتتحول عليها
  // بدل ما تفضل ورقة تالتة مربكة للطالب. الداتا نفسها متلمستش.
  if (rawSubject === "arabic") redirect("/exams/model/arabic-2026-model9");
  // الإنجليزي: الورقة الوحيدة هي النموذج الوزاري، فالمسار ده بيحوّل عليها بدل نسخة تانية.
  if (rawSubject === "english") redirect("/exams/model/english-2026-model1");
  // التطبيقية: بنك أسئلتها لسه مش موثق (مش من الاسترشادي ولا امتحانات سابقة)،
  // فمحمد طلب نقفل الشامل لحد ما يبقى فيه إجابات موثوقة. الرسالة بتقول كده صريح، مش خطأ.
  if (rawSubject === "mathapplied") {
    return (
      <div>
        <Link href="/exams" className="text-sm text-[var(--text-dim)]">→ الامتحانات</Link>
        <h1 className="text-xl font-black mt-2 mb-3">امتحان شامل — الرياضيات التطبيقية</h1>
        <div className="card p-5 text-sm leading-relaxed">
          <p className="font-black mb-2">الامتحان ده تحت البناء.</p>
          <p className="text-[var(--text-dim)]">
            بنعيد بناء بنك أسئلة الرياضيات التطبيقية من نماذج الوزارة الاسترشادية والامتحانات السابقة بمفاتيح إجاباتها،
            ولحد ما الأسئلة تبقى موثقة مش هنعرض امتحان بأسئلة مصدرها مش مكتوب. هيفتح أول ما يخلص.
          </p>
        </div>
      </div>
    );
  }
  if (!SUBJECTS.includes(rawSubject)) return notFound();
  const subject = rawSubject as SubjectId;
  const spec = PAPER_SPECS[subject];
  const chapters = chaptersFor(subject);
  const sp = await searchParams;
  const raw = sp.chapters;
  const wanted = Array.isArray(raw) ? raw : raw ? raw.split(",") : [];
  const selected = chapters.filter((c) => wanted.includes(c.id));

  if (!selected.length) {
    return (
      <div>
        <Link href={`/exams/${subject}`} className="text-sm text-[var(--text-dim)]">→ امتحان {spec.label}</Link>
        <h1 className="text-xl font-black mt-2 mb-1">امتحان شامل — {spec.label}</h1>
        <p className="text-sm text-[var(--text-dim)] mb-4">
          {spec.paperKind === "practice_mcq"
            ? "اختار الفصول اللي عايز تتمتحن فيها. الورقة بتتسحب من أسئلة الفصول دي بس، من غير تكرار سؤال."
            : "اختار الفصول اللي عايز تتمتحن فيها. الورقة بتتسحب من أسئلة امتحانات الوزارة الحقيقية في الفصول دي بس."}
        </p>
        <form method="get" className="card p-5 space-y-3">
          {chapters.map((c) => (
            <label key={c.id} className="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" name="chapters" value={c.id} defaultChecked className="mt-1 w-4 h-4 accent-[var(--accent-solid)]" />
              <span className="flex-1">
                <span className="font-bold block">{c.title}</span>
                <span className="text-xs text-[var(--text-dim)]">
                  {(() => {
                    const names = c.sections.map((s) =>
                      s.title
                        .replace(/\s*\(ص[^)]+\)\s*$/, "")
                        .replace(/^الكتاب\s*\([^)]*\)\s*:\s*/, "")
                        .trim()
                    );
                    const sameAsChapter = names.length === 1 && names[0] === c.title;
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
          <button type="submit" className="btn btn-primary w-full mt-2">ابدأ الامتحان الشامل</button>
        </form>
        <div className="card p-4 mt-4 text-xs text-[var(--text-dim)] space-y-2">
          <p className="font-black text-[var(--text)]">
            {spec.paperKind === "practice_mcq" ? "نوع الورقة" : "المواصفة اللي الورقة بتتمشي عليها"}
          </p>
          {spec.paperKind === "practice_mcq" ? (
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
            لو الفصول اللي اختارتها مش كفاية لتغطية عدد أسئلة المواصفة، هنقولك عدد الأسئلة المتاح فعلًا وتقدر تبدأ بيه — من غير
            تكرار سؤال.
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
        <h1 className="text-xl font-black">امتحان شامل — {spec.label}</h1>
        <a href={`${base}&r=${newSeed}`} className="chip text-xs whitespace-nowrap">أسئلة جديدة</a>
      </div>
      {spec.paperKind === "practice_mcq" ? (
        <div className="card p-3 mb-3 text-xs text-[var(--text-dim)]">
          <b className="text-[var(--text)]">نوع الورقة:</b> {spec.practiceNote}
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
