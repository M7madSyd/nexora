"use client";

import { useEffect, useMemo, useState } from "react";
import type { QuizQuestion } from "@/lib/content/types";
import { displayTotalMarks, essayMarksCounted, essayMarksOf, type PaperSpec } from "@/lib/exam-specs";
import type { DrawResult } from "@/lib/exam-draw";
import { recordScore } from "@/lib/local";
import { questionMeta } from "@/lib/question-index";
import { Inline } from "./MathText";
import { QuestionFigures, SourceLine, AnswerKeyBlock, optionLabel, markerOf, optionsInsideImage } from "./QuestionMedia";
import Passage from "./Passage";
import AppealStatus from "./AppealStatus";
import EssayGrader from "./EssayGrader";
import WrongAnswers from "./WrongAnswers";
import PaperScoreCard from "./PaperScoreCard";
import EssayAppealButton from "./EssayAppealButton";
import { aiReasonText } from "@/lib/ai/messages";
import { savePaperRecord, type EssayStatus } from "@/lib/paper-record";

type RubricRow = { label: string; awarded: number; max: number; note?: string };

/** حالة تصحيح سؤال مقالي على شاشة النتيجة */
type EssayState = {
  status: EssayStatus;
  mark: number | null;
  max: number;
  breakdown?: RubricRow[];
  feedback?: string;
  confidence?: number | null;
  reason?: string;
};

const draftKeyOf = (quizId: string, qid: string) => `nexora:essay:${quizId}:${qid}`;
const savedGradeKeyOf = (quizId: string, qid: string) => `nexora:essaygrade:${quizId}:${qid}`;

function readDraft(quizId: string, qid: string): string {
  try {
    return window.localStorage.getItem(draftKeyOf(quizId, qid)) ?? "";
  } catch {
    return "";
  }
}

type SavedGrade = { answer: string; mark: number | null; max: number; breakdown?: RubricRow[]; feedback?: string; confidence?: number | null; at: string };

/** تقدير اتحفظ من الضغط اليدوي على «صحّح إجابتي» — بنستخدمه بدل ما نصرف سْلوت تاني */
function readSavedGrade(quizId: string, qid: string): SavedGrade | null {
  try {
    const raw = window.localStorage.getItem(savedGradeKeyOf(quizId, qid));
    return raw ? (JSON.parse(raw) as SavedGrade) : null;
  } catch {
    return null;
  }
}

/** درجة السؤال المقالي = مجموع بنود التصحيح (مش رقم جنبها) */
function markFromBreakdown(breakdown: RubricRow[] | undefined, fallback: number | null): number | null {
  if (breakdown?.length) {
    return Math.round(breakdown.reduce((n, b) => n + Number(b.awarded || 0), 0) * 100) / 100;
  }
  return typeof fallback === "number" ? fallback : null;
}

export default function ComprehensiveExam({
  spec,
  chaptersLabel,
  draw,
  questions,
  quizId,
  subjectId,
  scoreId,
  retakeHref,
  newDrawHref,
}: {
  spec: PaperSpec;
  chaptersLabel: string;
  draw: DrawResult;
  questions: QuizQuestion[];
  quizId: string;
  subjectId: string;
  scoreId: string;
  retakeHref: string;
  newDrawHref: string;
}) {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<(number | null)[]>(() => questions.map(() => null));
  const [done, setDone] = useState(false);
  const [essayState, setEssayState] = useState<Record<string, EssayState>>({});
  /** بيتزوّد بعد كل حفظ للنتيجة، عشان كارت النتيجة يقرا النسخة الجديدة مش القديمة */
  const [recordVersion, setRecordVersion] = useState(0);

  const score = useMemo(
    () => picked.filter((p, i) => p !== null && p === questions[i].correctIndex).length,
    [picked, questions]
  );

  /** درجة كل سؤال حسب قسمه الرسمي، وترتيب الأقسام زي ما هي على الورقة */
  const meta = useMemo(() => {
    if (!draw.sections.length) return questions.map(() => ({ label: "", marks: 1, key: "" }));
    const out: { label: string; marks: number; key: string }[] = [];
    for (const sec of draw.sections) {
      // أقسام المقالي درجاتها بتتضاف من التصحيح نفسه، مش من هنا
      if (sec.kind === "essay") continue;
      for (let i = 0; i < sec.questions.length; i++) {
        out.push({ label: sec.label, marks: sec.marksPerQuestion, key: sec.key });
      }
    }
    return out;
  }, [draw.sections, questions]);

  const marksScore = useMemo(
    () =>
      picked.reduce<number>(
        (n, p, i) => (p !== null && p === questions[i].correctIndex ? n + (meta[i]?.marks ?? 1) : n),
        0
      ),
    [picked, questions, meta]
  );
  const marksFilled = useMemo(
    () => meta.reduce<number>((n, m) => n + (m?.marks ?? 1), 0),
    [meta]
  );
  const answered = picked.filter((p) => p !== null).length;

  function submit() {
    setDone(true);
    // المقالي بتتصحح تلقائيًا مع التسليم: مفيش زرار تصحيح مطلوب من الطالب
    const initial: Record<string, EssayState> = {};
    const jobs: { q: QuizQuestion; marks: number; answer: string }[] = [];
    for (const { q: eq, marks } of essayItems) {
      if (!eq.essayText) {
        initial[eq.id] = { status: "manual", mark: null, max: marks };
        continue;
      }
      const answer = readDraft(quizId, eq.id);
      const saved = readSavedGrade(quizId, eq.id);
      if (saved && saved.answer === answer.trim() && Date.now() - Date.parse(saved.at) < 6 * 3600_000) {
        initial[eq.id] = {
          status: "ok",
          mark: markFromBreakdown(saved.breakdown, saved.mark),
          max: saved.max ?? marks,
          breakdown: saved.breakdown,
          feedback: saved.feedback,
          confidence: saved.confidence,
        };
        continue;
      }
      if (answer.trim().length < 20) {
        initial[eq.id] = { status: "empty", mark: null, max: marks, reason: "empty" };
        continue;
      }
      initial[eq.id] = { status: "pending", mark: null, max: marks };
      jobs.push({ q: eq, marks, answer });
    }
    setEssayState(initial);

    for (const { q: eq, marks, answer } of jobs) {
      void (async () => {
        try {
          const res = await fetch("/api/ai/grade-essay", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({
              subjectId,
              quizId,
              questionId: eq.id,
              questionText: eq.essayText,
              answer,
              maxMarks: marks,
            }),
          });
          const data = (await res.json()) as {
            ok?: boolean;
            needsTeacher?: boolean;
            mark?: number | null;
            max?: number;
            feedback?: string;
            breakdown?: RubricRow[];
            confidence?: number | null;
            reason?: string;
          };
          // السؤال اللي لسه من غير نموذج إجابة معتمد بيتحول لمراجعة المستر،
          // ومش بيتحسب صفر ولا بيتحسب في المجموع.
          if (res.ok && data.ok && data.needsTeacher) {
            setEssayState((prev) => ({
              ...prev,
              [eq.id]: { status: "manual", mark: null, max: marks, reason: data.reason ?? "no_model" },
            }));
            return;
          }
          if (!res.ok || !data.ok) {
            setEssayState((prev) => ({
              ...prev,
              [eq.id]: { status: "failed", mark: null, max: marks, reason: data?.reason ?? "ai" },
            }));
            return;
          }
          const breakdown = data.breakdown;
          setEssayState((prev) => ({
            ...prev,
            [eq.id]: {
              status: "ok",
              mark: markFromBreakdown(breakdown, typeof data.mark === "number" ? data.mark : null),
              max: data.max ?? marks,
              breakdown,
              feedback: data.feedback,
              confidence: data.confidence ?? null,
            },
          }));
        } catch {
          setEssayState((prev) => ({
            ...prev,
            [eq.id]: { status: "failed", mark: null, max: marks, reason: "network" },
          }));
        }
      })();
    }
    // كل سؤال بإجابته ودرجته الصح، عشان صفحة المراجعة تلاقيهم بعدين
    const answers = questions.map((q, i) => {
      const meta = questionMeta(q.id);
      return {
        question_id: q.id,
        chosen_index: picked[i],
        correct_index: q.correctIndex,
        is_correct: picked[i] === q.correctIndex,
        subject: meta?.subjectId ?? subjectId,
        lesson: meta?.lessonId ?? null,
      };
    });
    recordScore(scoreId, score, questions.length, { subject: subjectId, answers });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /** نتيجة الورقة بتتحفظ أول ما التصحيح يخلص، عشان التظلم يحدّثها بعدين */
  useEffect(() => {
    if (!done) return;
    savePaperRecord({
      quizId: scoreId,
      at: new Date().toISOString(),
      mcqMarks: marksScore,
      mcqMax: marksFilled,
      essays: essayItems.map(({ q: eq, marks }) => {
        const st = essayState[eq.id];
        return {
          questionId: eq.id,
          max: st?.max ?? marks,
          mark: st?.status === "ok" ? st.mark : null,
          status: st?.status ?? (eq.essayText ? "pending" : "manual"),
        };
      }),
    });
    setRecordVersion((v) => v + 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done, essayState, marksScore, marksFilled, quizId]);

  /** المقالي: بتتصحح تلقائيًا مع التسليم */
  const essayQs = draw.sections
    .filter((sec) => sec.kind === "essay")
    .flatMap((sec) => sec.questions);
  /** نفس الأسئلة، ومعاها درجة القسم عشان التصحيح الذكي والتظلم */
  const essayItems = draw.sections
    .filter((sec) => sec.kind === "essay")
    .flatMap((sec) => sec.questions.map((q) => ({ q, marks: sec.marksPerQuestion })));

  // الورقة تدريب ولا وزارة؟ من الأسئلة نفسها (ministry: false) — نفس منطق الصفحة
  const training = questions.some((q) => q.ministry === false);

  const paperStructure = draw.sections.length ? (
    <div className="card p-4 mb-4 text-sm">
      <p className="font-black mb-2">
        شكل الورقة: {questions.length} سؤال اختياري
        {essayQs.length ? ` + ${essayQs.length} سؤال مقالي معروض` : ""} • الدرجة الآلية{" "}
        {draw.marksFilled} من {draw.marksTotal} •{" "}
        {spec.timeAllowed ? `الوقت: ${spec.timeAllowed}` : "الوقت مش مطبوع في المصدر"}
      </p>
      <table className="w-full text-xs">
        <thead>
          <tr className="text-[var(--text)]">
            <th className="text-right p-1">القسم</th>
            <th className="p-1">مطلوب</th>
            <th className="p-1">موجود</th>
            <th className="p-1">درجة/سؤال</th>
            <th className="p-1">درجات القسم</th>
          </tr>
        </thead>
        <tbody>
          {draw.sections.map((sec) => (
            <tr key={sec.key} className={sec.filled < sec.required ? "text-[var(--bad)]" : ""}>
              <td className="text-right p-1">
                {sec.label}
                {sec.kind === "essay" ? (
                  <span className="block text-[10px]">
                    {sec.filled === 0
                      ? "مش متاح لحد الآن — القسم ده مش داخل في الدرجة"
                      : "بيتصحح تلقائيًا بالذكاء الاصطناعي بعد التسليم — وفيه زرار «تظلم»"}
                  </span>
                ) : null}
              </td>
              <td className="p-1 text-center">{sec.required}</td>
              <td className="p-1 text-center font-bold">{sec.filled}</td>
              <td className="p-1 text-center">{sec.marksPerQuestion}</td>
              <td className="p-1 text-center">
                {sec.filled * sec.marksPerQuestion} من {sec.required * sec.marksPerQuestion}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {(spec.sections ?? []).some((sec) => sec.tag) ? (
        <p className="text-[11px] text-[var(--text-dim)] mt-2">
          الورقة بتتبني قسم بقسم على شكل ورقة الوزارة: كل قسم بيتسحب من بنك مهارته (مفردات، قواعد، قراءة، تركيب، ترجمة)، بأعداد ودرجات المواصفة.
        </p>
      ) : (
        <p className="text-[11px] text-[var(--text-dim)] mt-2">
          الأسئلة اللي بدرجتين هي أصعب أسئلة الورقة، وبتتحط في القسم الثاني زي ما المواصفة بتطلب.
        </p>
      )}
      {spec.sectionsNote ? <p className="text-[11px] text-[var(--text-dim)] mt-1">{spec.sectionsNote}</p> : null}
    </div>
  ) : null;

  const settings = (
    <details className="card p-4 mb-4 text-sm">
      <summary className="font-black cursor-pointer">إعدادات الورقة والمواصفة</summary>
      <div className="mt-3 space-y-3 text-[var(--text-dim)]">
        <p><b className="text-[var(--text)]">الفصول المختارة:</b> {chaptersLabel}</p>
        {training ? (
          <p>
            <b className="text-[var(--text)]">ملاحظة على الورقة:</b> {spec.practiceNote} الورقة الحالية فيها {questions.length} سؤال
            اختيار من متعدد.
          </p>
        ) : (
          <p>
            <b className="text-[var(--text)]">المواصفة:</b> {displayTotalMarks(spec)} درجة على{" "}
            {spec.sections ? `${spec.sections.length} أقسام بالترتيب الرسمي` : `${spec.mcqCount + spec.essayCount} سؤالًا`}. الورقة دلوقتي
            فيها {questions.length} سؤال اختياري ({marksFilled} درجة)، والأقسام الفاضية مكتوبة فوق إنها مش متاحة.
            {essayMarksCounted(spec)
              ? ""
              : ` المواصفة الكاملة ${spec.totalMarks} درجة، بس ${essayMarksOf(spec)} درجات المقالي مش محسوبة في المجموع لحد ما التصحيح يشتغل.`}
          </p>
        )}
        <p>
          <b className="text-[var(--text)]">توزيع الصعوبة المستهدف:</b>{" "}
          {spec.difficulty ? `${spec.difficulty.simpleMedium}% بسيط ومتوسط / ${spec.difficulty.higher}% أعلى` : "غير محدد"} —{" "}
          اللي اتسحب فعلًا: {draw.counts.سهل} سهل، {draw.counts.متوسط} متوسط، {draw.counts.صعب} صعب
          (المستهدف من الأعلى: {draw.hardQuota} سؤالًا من {questions.length}).
        </p>
        <p className="text-xs">{spec.difficultyNote}</p>
        {spec.specNote ? <p className="text-xs">{spec.specNote}</p> : null}
        {draw.notes.map((n) => (
          <p key={n} className="text-xs text-[var(--bad)]">⚠️ {n}</p>
        ))}
        <div className="overflow-x-auto">
          <table className="w-full text-xs mt-2">
            <thead>
              <tr className="text-[var(--text)]">
                <th className="text-right p-1">قسم الكتاب</th>
                <th className="p-1">بنك</th>
                <th className="p-1">اتسحب</th>
                <th className="p-1">صعب</th>
              </tr>
            </thead>
            <tbody>
              {draw.rows.map((r) => (
                <tr key={r.sectionId} className={r.drawn === 0 ? "opacity-60" : ""}>
                  <td className="text-right p-1">
                    {r.sectionTitle}
                    {r.page ? ` (${r.page})` : ""}
                    {r.note ? <span className="block text-[10px] text-[var(--bad)]">{r.note}</span> : null}
                  </td>
                  <td className="p-1 text-center">{r.pool}</td>
                  <td className="p-1 text-center font-bold">{r.drawn}</td>
                  <td className="p-1 text-center">{r.hard}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </details>
  );

  if (done) {
    const pct = questions.length ? Math.round((score / questions.length) * 100) : 0;
    const essayRows = essayItems.map(({ q: eq, marks }) => ({ eq, marks, st: essayState[eq.id] }));
    const essaysOk = essayRows.filter((r) => r.st?.status === "ok");
    const essayMarks = essaysOk.reduce((n, r) => n + (r.st?.mark ?? 0), 0);
    const essayMaxCounted = essaysOk.reduce((n, r) => n + (r.st?.max ?? r.marks), 0);
    const essayPending = essayRows.filter((r) => r.st?.status === "pending");
    const essayUnmarked = essayRows.filter((r) => r.st && (r.st.status === "failed" || r.st.status === "empty"));
    /** مقالي درجتها مش محسوبة في المجموع (لسه / فشلت / صورة) — بنقول ليه المجموع أقل من المواصفة */
    const notCountedEssays = essayRows.filter(
      (r) => r.st && (r.st.status === "failed" || r.st.status === "empty" || r.st.status === "manual")
    );
    const grandTotal = Math.round((marksScore + essayMarks) * 100) / 100;
    const grandMax = Math.round((marksFilled + essayMaxCounted) * 100) / 100;
    return (
      <div>
        {paperStructure}
        {settings}
        <div className="card p-6 text-center mb-4">
          <h2 className="text-2xl font-black mb-1">درجة الورقة (تصحيح آلي): {grandTotal} من {grandMax}</h2>
          {essayRows.length ? (
            <p className="text-sm font-bold mb-1">
              ({marksScore} اختياري{essaysOk.length ? ` + ${essayMarks} مقالي` : ""})
            </p>
          ) : null}
          {Math.round(grandMax * 100) / 100 !== spec.totalMarks ? (
            <p className="text-xs text-[var(--text-dim)] mb-1">
              الـ{grandMax} = {marksFilled} اختياري{essayMaxCounted ? ` + ${essayMaxCounted} مقالي متصحح` : ""}. الـ{spec.totalMarks} الكاملة ناقصة{" "}
              {Math.round((spec.totalMarks - grandMax) * 100) / 100}
              {notCountedEssays.length
                ? ` (${notCountedEssays.length === 1 ? "سؤال" : `${notCountedEssays.length} أسئلة`} ${
                    notCountedEssays.every((r) => r.st?.status === "manual")
                      ? "الصورة بيتصحح عند المستر"
                      : notCountedEssays.some((r) => r.st?.status === "manual")
                        ? "منهم سؤال صورة بيتصحح عند المستر"
                        : "لسه مش متصححة"
                  })`
                : ""}
              .
            </p>
          ) : null}
          <p className="text-sm font-bold mb-1">({score} سؤال صح من {questions.length})</p>
          <p className="grad-text text-xl font-black mb-1">{pct}%</p>
          <p className="text-sm text-[var(--text-dim)]">الفصول: {chaptersLabel}</p>
          {essayPending.length ? (
            <p className="text-sm mt-1 text-[var(--accent)]">
              ⏳ {essayPending.length} سؤال مقالي بيتصحح… المجموع هيتحدّث لوحده لما يخلص.
            </p>
          ) : null}
          {essayUnmarked.length ? (
            <p className="text-xs mt-1 text-[var(--bad)]">
              {essayUnmarked.length} سؤال مقالي مش داخل في المجموع (مش متصحح) — مش محسوب صفر، وبيتصحح عند المستر.
            </p>
          ) : null}
          <p className="text-xs text-[var(--text-dim)] mt-1">
            جاوبت {answered} من {questions.length} — الدرجة من {displayTotalMarks(spec)} درجة.
            {essayMarksCounted(spec) ? "" : " درجات المقالي بتتضاف لما التصحيح يخلص."}
          </p>
          <div className="flex flex-col sm:flex-row gap-2 mt-4">
            <a href={retakeHref} className="btn btn-ghost flex-1">↻ أعد نفس الاختيار</a>
            <a href={newDrawHref} className="btn btn-primary flex-1">أسئلة جديدة بنفس الفصول</a>
          </div>
        </div>
        {essayRows.length ? (
          <div className="card p-4 mb-4 text-sm">
            <p className="font-black mb-2">تصحيح الأسئلة المقالية (تلقائي)</p>
            <div className="space-y-3">
              {essayRows.map(({ eq, marks, st }, i) => (
                <div key={eq.id + i} className="border-t pt-2" style={{ borderColor: "var(--bg-soft)" }}>
                  <p className="font-bold mb-1">
                    مقالي {i + 1}.{" "}
                    {st?.status === "ok" ? (
                      <span className="text-[var(--good)]">درجته {st.mark} من {st.max}</span>
                    ) : st?.status === "pending" ? (
                      <span className="text-[var(--accent)]">بيتصحح…</span>
                    ) : st?.status === "failed" ? (
                      <span className="text-[var(--bad)]">التصحيح فشل — الدرجة مش محسوبة (مش صفر)</span>
                    ) : st?.status === "empty" ? (
                      <span className="text-[var(--text-dim)]">مفيش إجابة كافية تتصحح</span>
                    ) : (
                      <span className="text-[var(--text-dim)]">سؤال صورة — بيتصحح عند المستر</span>
                    )}
                  </p>
                  {st?.breakdown?.length ? (
                    <table className="w-full text-xs mb-1">
                      <tbody>
                        {st.breakdown.map((row, j) => (
                          <tr key={j}>
                            <td className="text-right p-1">{row.label}</td>
                            <td className="p-1 text-center font-bold">{row.awarded} من {row.max}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : null}
                  {st?.status === "failed" && st.reason ? (
                    <p className="text-[11px] text-[var(--text-dim)]">{aiReasonText(st.reason)}</p>
                  ) : null}
                  {st?.feedback ? (
                    <p className="text-[11px] text-[var(--text-dim)] whitespace-pre-line"><Inline text={st.feedback} /></p>
                  ) : null}
                  {typeof st?.confidence === "number" ? (
                    <p className="text-[11px] text-[var(--text-dim)]">ثقة الموديل: {Math.round(st.confidence * 100)}٪</p>
                  ) : null}
                  {st?.status === "ok" ? (
                    <EssayAppealButton
                      quizId={quizId}
                      questionId={eq.id}
                      questionText={eq.essayText ?? eq.question}
                      essayText={readDraft(quizId, eq.id)}
                      aiGrade={st.mark}
                      aiMax={st.max}
                      aiReason={[st.feedback ?? "", st.breakdown?.length ? "بنود التصحيح: " + st.breakdown.map((b) => `${b.label} ${b.awarded}/${b.max}`).join(" — ") : "", typeof st.confidence === "number" ? `ثقة الموديل: ${Math.round(st.confidence * 100)}٪` : ""].filter(Boolean).join("\n") || null}
                    />
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        ) : null}
        <PaperScoreCard recordKey={scoreId} appealPrefix={scoreId} version={String(recordVersion)} specTotal={spec.totalMarks} />
        <WrongAnswers items={questions.map((q, i) => ({ q, chosen: picked[i] }))} />
        <AppealStatus quizId={quizId} />
        <h3 className="font-black mb-3">مراجعة كل الأسئلة:</h3>
        <div className="space-y-3">
          {questions.map((m, i) => {
            const p = picked[i];
            const ok = p === m.correctIndex;
            return (
              <div key={m.id + i} className={`card p-4 text-sm ${ok ? "" : "border !border-[var(--bad)]"}`}>
                <p className="font-bold mb-2" style={{ unicodeBidi: "plaintext" }}>
                  {ok ? "✓" : "✗"} {i + 1}. <Inline text={m.question} />
                </p>
                <QuestionFigures q={m} />
                {!ok && (
                  <p className="text-[var(--bad)] mb-1">إجابتك: {p === null ? "سيبتها من غير إجابة" : <Inline text={optionLabel(m, p)} />}</p>
                )}
                <p className="text-[var(--good)]">✓ الصح: <Inline text={optionLabel(m, m.correctIndex)} /></p>
                <AnswerKeyBlock q={m} />
                {m.explanation ? (
                  <p className="mt-1 text-[var(--text-dim)] whitespace-pre-line" style={{ unicodeBidi: "plaintext" }}>
                    <Inline text={m.explanation} />
                  </p>
                ) : null}
                <SourceLine q={m} />
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const q = questions[idx];

  // Draw caveats (a section that could not fill its share, a hard-quota shortfall)
  // stay visible without opening the settings panel, and the first question is
  // never pushed below a long table.
  const drawNotes = draw.notes.length ? (
    <div className="card p-3 mb-3 text-xs space-y-1">
      {draw.notes.map((n) => (
        <p key={n} className="text-[var(--bad)]">⚠️ {n}</p>
      ))}
    </div>
  ) : null;

  return (
    <div>
      {drawNotes}
      <PaperScoreCard recordKey={scoreId} appealPrefix={scoreId} compact />
      {paperStructure}
      {settings}
      {essayQs.length ? (
        <div className="card p-4 mb-4 text-sm">
          <p className="font-black mb-1">الأسئلة المقالية (بتتصحح تلقائيًا بعد التسليم)</p>
          <p className="text-xs text-[var(--text-dim)] mb-3">
            دي أسئلة مقالية من أوراق الوزارة بدرجاتها. اكتب إجابتك، وأول ما تسلّم الورقة بتتصحح لوحدها بالذكاء الاصطناعي ودرجتها بتتضاف على مجموعك في شاشة النتيجة.
            {essayMarksCounted(spec)
              ? ""
              : ` ودرجاتها (${essayMarksOf(spec)} درجات) مش محسوبة في مجموع الورقة المعروض (${displayTotalMarks(spec)}) لحد ما التصحيح الذكي يشتغل، وبعدها المجموع يرجع ${spec.totalMarks}.`}
          </p>
          <p className="text-[11px] text-[var(--text-dim)] mb-3">
            اكتب إجابتك تحت السؤال وهتاخد تقدير مبدئي بالذكاء الاصطناعي وتغذية راجعة. التقدير مش درجة نهائية، ولو مش مقتنع بيه اضغط «تظلم» والمستر هو اللي يحدد الدرجة. السؤال اللي لسه صورة مش عليه تصحيح ذكي، وبيتصحح عند المستر على طول.
          </p>
          <div className="space-y-3">
            {essayItems.map(({ q: eq, marks }, i) => (
              <div key={eq.id + i} className="border-t pt-3" style={{ borderColor: "var(--bg-soft)" }}>
                <p className="font-bold mb-1" style={{ unicodeBidi: "plaintext" }}>
                  مقالي {i + 1}. <Inline text={eq.essayText ?? eq.question} />
                </p>
                <QuestionFigures q={eq} />
                {eq.note && eq.essayText ? <p className="text-xs text-[var(--text-dim)] mt-1">{eq.note}</p> : null}
                <SourceLine q={eq} />
                {eq.essayText ? (
                  <EssayGrader
                    subjectId={subjectId}
                    quizId={quizId}
                    questionId={eq.id}
                    questionText={eq.essayText}
                    maxMarks={marks}
                  />
                ) : (
                  <p className="text-[11px] text-[var(--text-dim)] mt-2">
                    السؤال ده صورة فيها رموز مش مضمونة في النص، فالتصحيح الذكي مش شغال عليه — يتصحح عند المستر.
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      ) : null}
      {draw.sections.length > 0 && meta[idx] && (idx === 0 || meta[idx].key !== meta[idx - 1]?.key) ? (
        <div className="card p-3 mb-3 border !border-[var(--accent)]">
          <p className="font-black text-sm">{meta[idx].label}</p>
          <p className="text-xs text-[var(--text-dim)]">
            كل سؤال في القسم ده بدرجة {meta[idx].marks}. عدد أسئلته:{" "}
            {draw.sections.find((sec) => sec.key === meta[idx].key)?.filled ?? 0}.
          </p>
        </div>
      ) : null}
      <div className="flex items-center justify-between mb-3 text-sm text-[var(--text-dim)]">
        <span>سؤال {idx + 1} من {questions.length} • جاوبت {answered}</span>
        <span className="chip">✓ {score} صح</span>
      </div>
      <div className="h-1.5 rounded-full bg-[var(--bg-soft)] mb-5 overflow-hidden">
        <div className="h-full rounded-full" style={{ width: `${((idx + (picked[idx] !== null ? 1 : 0)) / questions.length) * 100}%`, background: "var(--accent-solid)", transition: "width .3s" }} />
      </div>
      <div className="card p-5">
        {q.passage && <Passage text={q.passage} />}
        <p className="text-lg font-bold leading-relaxed mb-2" style={{ unicodeBidi: "plaintext" }}><Inline text={q.question} /></p>
        <QuestionFigures q={q} />
        <SourceLine q={q} />
        <div className="space-y-3 mt-4">
          {optionsInsideImage(q) && (
            <p className="text-xs text-[var(--text-dim)] mb-1">
              الخيارات جوه الصورة — اختار {/^\d/.test(markerOf(q, 0)) ? "الرقم" : "الحرف"} (
              {q.options.map((_, i) => markerOf(q, i)).join("/")}) اللي جنب إجابتك.
            </p>
          )}
          {q.options.map((opt, i) => {
            const sel = picked[idx] === i;
            return (
              <button
                key={i}
                onClick={() => setPicked((prev) => prev.map((v, vi) => (vi === idx ? i : v)))}
                className={`card p-4 w-full text-right font-bold transition hover:border-[var(--accent)] ${sel ? "!border-[var(--accent)]" : ""}`}
              >
                <span className="ml-2 font-black">{markerOf(q, i)}.</span>
                {opt.trim() ? null : <span className="text-[var(--text-dim)] font-normal">الخيار ({markerOf(q, i)}) جوه الصورة</span>}
                <Inline text={opt} />
              </button>
            );
          })}
        </div>
        <div className="flex gap-2 mt-5">
          <button onClick={() => setIdx((i) => Math.max(0, i - 1))} disabled={idx === 0} className="btn btn-ghost flex-1 disabled:opacity-40">→ السابق</button>
          {idx + 1 < questions.length ? (
            <button onClick={() => setIdx((i) => i + 1)} className="btn btn-primary flex-1">التالي ←</button>
          ) : (
            <button onClick={submit} className="btn btn-primary flex-1">سلّم الورقة</button>
          )}
        </div>
      </div>
      <button onClick={submit} className="w-full text-center text-xs text-[var(--text-dim)] mt-3 underline">تسليم الورقة الآن</button>
    </div>
  );
}
