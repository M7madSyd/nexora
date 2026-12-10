"use client";

import { useMemo, useState } from "react";
import type { QuizQuestion } from "@/lib/content/types";
import { displayTotalMarks, essayMarksCounted, essayMarksOf, type PaperSpec } from "@/lib/exam-specs";
import type { DrawResult } from "@/lib/exam-draw";
import { recordScore } from "@/lib/local";
import { questionMeta } from "@/lib/question-index";
import { Inline } from "./MathText";
import { QuestionFigures, SourceLine, AnswerKeyBlock, optionLabel, markerOf } from "./QuestionMedia";
import AppealStatus from "./AppealStatus";
import EssayGrader from "./EssayGrader";
import WrongAnswers from "./WrongAnswers";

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

  const score = useMemo(
    () => picked.filter((p, i) => p !== null && p === questions[i].correctIndex).length,
    [picked, questions]
  );

  /** درجة كل سؤال حسب قسمه الرسمي، وترتيب الأقسام زي ما هي على الورقة */
  const meta = useMemo(() => {
    if (!draw.sections.length) return questions.map(() => ({ label: "", marks: 1, key: "" }));
    const out: { label: string; marks: number; key: string }[] = [];
    for (const sec of draw.sections) {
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

  /** المقالي: معروض على الورقة، خارج مسار التصحيح الآلي */
  const essayQs = draw.sections
    .filter((sec) => sec.kind === "essay")
    .flatMap((sec) => sec.questions);
  /** نفس الأسئلة، ومعاها درجة القسم عشان التصحيح الذكي والتظلم */
  const essayItems = draw.sections
    .filter((sec) => sec.kind === "essay")
    .flatMap((sec) => sec.questions.map((q) => ({ q, marks: sec.marksPerQuestion })));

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
                      : "معروض للتدريب — مش بيتصحح آليًا ومش داخل في الدرجة"}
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
      <p className="text-[11px] text-[var(--text-dim)] mt-2">
        الأسئلة اللي بدرجتين هي أصعب أسئلة الورقة، وبتتحط في القسم الثاني زي ما المواصفة بتطلب.
      </p>
      {spec.sectionsNote ? <p className="text-[11px] text-[var(--text-dim)] mt-1">{spec.sectionsNote}</p> : null}
    </div>
  ) : null;

  const settings = (
    <details className="card p-4 mb-4 text-sm">
      <summary className="font-black cursor-pointer">إعدادات الورقة والمواصفة</summary>
      <div className="mt-3 space-y-3 text-[var(--text-dim)]">
        <p><b className="text-[var(--text)]">الفصول المختارة:</b> {chaptersLabel}</p>
        {spec.paperKind === "practice_mcq" ? (
          <p>
            <b className="text-[var(--text)]">نوع الورقة:</b> {spec.practiceNote} الورقة الحالية فيها {questions.length} سؤال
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
    return (
      <div>
        {paperStructure}
        {settings}
        <div className="card p-6 text-center mb-4">
          <h2 className="text-2xl font-black mb-1">نتيجتك: {marksScore} من {marksFilled} درجة</h2>
          <p className="text-sm font-bold mb-1">({score} سؤال صح من {questions.length})</p>
          <p className="grad-text text-xl font-black mb-1">{pct}%</p>
          <p className="text-sm text-[var(--text-dim)]">الفصول: {chaptersLabel}</p>
          <p className="text-xs text-[var(--text-dim)] mt-1">
            جاوبت {answered} من {questions.length} — الدرجة من {displayTotalMarks(spec)} درجة.
            {essayMarksCounted(spec) ? "" : " درجات المقالي مش محسوبة في المجموع ده."}
          </p>
          <div className="flex flex-col sm:flex-row gap-2 mt-4">
            <a href={retakeHref} className="btn btn-ghost flex-1">↻ أعد نفس الاختيار</a>
            <a href={newDrawHref} className="btn btn-primary flex-1">أسئلة جديدة بنفس الفصول</a>
          </div>
        </div>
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
      {paperStructure}
      {settings}
      {essayQs.length ? (
        <div className="card p-4 mb-4 text-sm">
          <p className="font-black mb-1">الأسئلة المقالية (معروضة، مش بتتصحح آليًا)</p>
          <p className="text-xs text-[var(--text-dim)] mb-3">
            دي أسئلة مقالية من النماذج الوزارية بدرجاتها. بتتصحح يدويًا عند المدرس، فمش داخلة في الدرجة الآلية اللي بتشوفها فوق.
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
        <p className="text-lg font-bold leading-relaxed mb-2" style={{ unicodeBidi: "plaintext" }}><Inline text={q.question} /></p>
        <QuestionFigures q={q} />
        <SourceLine q={q} />
        <div className="space-y-3 mt-4">
          {q.options.map((opt, i) => {
            const sel = picked[idx] === i;
            return (
              <button
                key={i}
                onClick={() => setPicked((prev) => prev.map((v, vi) => (vi === idx ? i : v)))}
                className={`card p-4 w-full text-right font-bold transition hover:border-[var(--accent)] ${sel ? "!border-[var(--accent)]" : ""}`}
              >
                <span className="ml-2 text-[var(--text-dim)]">{markerOf(q, i)}.</span>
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
