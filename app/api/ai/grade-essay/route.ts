import { NextResponse } from "next/server";
import { essayPool } from "@/lib/content/essays";
import { getSubject } from "@/lib/content";
import { getServerSupabase, getServerUser } from "@/lib/supabase/server";
import { aiMode, gradeEssay } from "@/lib/ai/provider";
import { CAPS, refundSlot, takeSlot } from "@/lib/ai/limits";

export const dynamic = "force-dynamic";

const ANSWER_MIN = 20;
const ANSWER_MAX = 4000;

function essayById(id: string) {
  for (const list of Object.values(essayPool)) {
    const hit = list.find((q) => q.id === id);
    if (hit) return hit;
  }
  return null;
}

/**
 * AI grading of one essay answer. The reply is a preliminary estimate only: it
 * is never stored here and never changes a mark by itself. Only a student's own
 * appeal (with their text) is written down, and only a human sets a final mark.
 */
export async function POST(req: Request) {
  let body: {
    subjectId?: unknown;
    quizId?: unknown;
    questionId?: unknown;
    questionText?: unknown;
    answer?: unknown;
    maxMarks?: unknown;
  };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json({ ok: false, reason: "bad_request" }, { status: 400 });
  }

  const answer = typeof body.answer === "string" ? body.answer.trim() : "";
  const questionId = typeof body.questionId === "string" ? body.questionId : "";
  const maxMarks = Number(body.maxMarks);
  if (answer.length < ANSWER_MIN) {
    return NextResponse.json({ ok: false, reason: "short" }, { status: 400 });
  }
  if (answer.length > ANSWER_MAX) {
    return NextResponse.json({ ok: false, reason: "long" }, { status: 400 });
  }
  // 100 is the percentage scale used where the book prints no mark for the question
  if (!Number.isFinite(maxMarks) || maxMarks <= 0 || maxMarks > 100) {
    return NextResponse.json({ ok: false, reason: "bad_request" }, { status: 400 });
  }

  // Prefer the question text we already hold; fall back to the client's copy for
  // papers that are not in the essay pool (it is only used to grade, never stored).
  // للسؤال المقالي النص الحقيقي هو essayText، والـ question عنوان بس.
  const known = essayById(questionId);
  const fromClient = typeof body.questionText === "string" ? body.questionText.trim().slice(0, 700) : "";
  const questionText = known?.essayText ?? known?.question ?? fromClient;
  if (!questionText) {
    return NextResponse.json({ ok: false, reason: "bad_request" }, { status: 400 });
  }

  // التصحيح لازم يمشي على نموذج إجابة وبنود معتمدة للسؤال نفسه. لو لسه مفيش،
  // السؤال بيتحول لمراجعة المستر بدل ما الموديل يخترع بنود من عنده (ومن غير ما
  // ناخد سْلوت تصحيح من حد).
  const modelAnswer = known?.modelAnswer ?? "";
  const approved = (known?.rubric ?? []).filter((r) => r && r.label && Number(r.max) > 0);
  if (!modelAnswer.trim() || !approved.length) {
    return NextResponse.json({
      ok: true,
      needsTeacher: true,
      max: maxMarks,
      reason: "no_model",
      feedback:
        "السؤال ده لسه من غير نموذج إجابة وبنود تصحيح معتمدة، فمش بيتصحح آليًا. " +
        "اتكتب إجابتك ومحفوظة عندك، والتصحيح عند المستر.",
    });
  }
  // البنود المعتمدة مجموعها = درجة السؤال في البنك. لو الورقة بتحسب الدرجة على
  // مقياس تاني (زي النسبة المئوية في ورقة ملهاش درجة مطبوعة)، بنعيد توزيع نفس
  // البنود على درجة الورقة بنفس النسب، وبكده المجموع دايمًا = الدرجة الكاملة.
  const rubricSum = approved.reduce((n, r) => n + Number(r.max), 0);
  const factor = rubricSum > 0 ? maxMarks / rubricSum : 1;
  const rubric = approved.map((r, i) => {
    if (i === approved.length - 1) {
      const used = approved
        .slice(0, i)
        .reduce((n, x) => n + Math.round(Number(x.max) * factor * 2) / 2, 0);
      return { label: r.label, max: Math.round((maxMarks - used) * 100) / 100 };
    }
    return { label: r.label, max: Math.round(Number(r.max) * factor * 2) / 2 };
  });

  const subjectId = typeof body.subjectId === "string" ? body.subjectId : "";
  const subjectTitle = getSubject(subjectId)?.title ?? known?.source ?? "مادة ثانوية";

  const mode = aiMode();
  let sb = null;
  let left: number | null = null;

  if (mode === "live") {
    sb = await getServerSupabase();
    const user = await getServerUser();
    if (!sb || !user) {
      return NextResponse.json({ ok: false, reason: "anon" }, { status: 401 });
    }
    const take = await takeSlot(sb, "grade");
    if (!take.ok) {
      if (take.reason === "error") {
        return NextResponse.json({ ok: false, reason: "limits" }, { status: 503 });
      }
      return NextResponse.json(
        { ok: false, reason: take.reason, cap: take.cap ?? CAPS.grade.user },
        { status: 429 }
      );
    }
    left = take.left;
  }

  try {
    const out = await gradeEssay({
      subject: subjectTitle,
      question: questionText,
      answer,
      maxMarks,
      modelAnswer,
      rubric,
    });
    return NextResponse.json({
      ok: true,
      mark: out.mark,
      max: out.max,
      feedback: out.feedback,
      breakdown: out.breakdown,
      confidence: out.confidence,
      stub: out.stub,
      model: out.model,
      left,
    });
  } catch (err) {
    if (mode === "live" && sb) await refundSlot(sb, "grade");
    // كود الخطأ بس (مفيش أي نص من السؤال أو الإجابة) عشان نقدر نشخّص
    const detail = err instanceof Error && "code" in err ? String((err as { code: string }).code) : "unknown";
    return NextResponse.json({ ok: false, reason: "ai", detail }, { status: 502 });
  }
}
