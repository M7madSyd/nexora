"use client";

import { useEffect, useRef, useState } from "react";
import { QuizQuestion } from "@/lib/content/types";
import { recordScore } from "@/lib/local";
import { questionMeta } from "@/lib/question-index";
import { Inline } from "./MathText";
import { QuestionFigures, SourceLine, AnswerKeyBlock, optionLabel, markerOf } from "./QuestionMedia";
import WrongAnswers from "./WrongAnswers";

type TimedSession = { picked: (number | null)[]; idx: number; left: number; savedAt: number };

function loadSession(key: string): TimedSession | null {
  try {
    const raw = sessionStorage.getItem(key);
    return raw ? (JSON.parse(raw) as TimedSession) : null;
  } catch {
    return null;
  }
}

export default function TimedExam({
  quizId,
  questions,
  minutes,
  scoreId,
}: {
  quizId: string;
  questions: QuizQuestion[];
  minutes: number;
  scoreId?: string;
}) {
  const sessionKey = `nexora:timed:${quizId}`;
  const [saved] = useState(() => loadSession(sessionKey));
  const sessionValid = saved != null && saved.picked.length === questions.length;
  const [idx, setIdx] = useState(() => (sessionValid ? Math.min(saved!.idx, questions.length - 1) : 0));
  const [picked, setPicked] = useState<(number | null)[]>(() => (sessionValid ? saved!.picked : questions.map(() => null)));
  const [left, setLeft] = useState(() => {
    if (!sessionValid) return minutes * 60;
    const elapsed = Math.floor((Date.now() - saved!.savedAt) / 1000);
    return Math.max(0, saved!.left - elapsed);
  });
  const [done, setDone] = useState(false);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const submitted = useRef(false);

  const score = picked.filter((p, i) => p !== null && p === questions[i].correctIndex).length;
  const answered = picked.filter((p) => p !== null).length;
  const missing = questions.length - answered;

  function clearSession() {
    try {
      sessionStorage.removeItem(sessionKey);
    } catch {}
  }

  function finish() {
    if (submitted.current) return;
    submitted.current = true;
    setDone(true);
    clearSession();
    recordScore(scoreId ?? quizId, score, questions.length, {
      answers: questions.map((q, i) => {
        const meta = questionMeta(q.id);
        return {
          question_id: q.id,
          chosen_index: picked[i],
          correct_index: q.correctIndex,
          is_correct: picked[i] === q.correctIndex,
          subject: meta?.subjectId ?? null,
          lesson: meta?.lessonId ?? null,
        };
      }),
    });
  }

  // تسليم بتأكيد لو فيه أسئلة من غير إجابة
  function requestFinish() {
    if (missing > 0 && !confirmSubmit) {
      setConfirmSubmit(true);
      return;
    }
    finish();
  }

  // استئناف بعد ريفريش: لو الوقت خلص وهو خارج، سلّم على طول
  useEffect(() => {
    if (sessionValid && left <= 0) finish();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (done) return;
    const t = setInterval(() => {
      setLeft((s) => {
        if (s <= 1) {
          clearInterval(t);
          finish();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);

  // حفظ الجلسة — الريفريش يرجعك لنفس السؤال ونفس إجاباتك والوقت مكمل
  useEffect(() => {
    if (done) return;
    try {
      sessionStorage.setItem(
        sessionKey,
        JSON.stringify({ picked, idx, left, savedAt: Date.now() } satisfies TimedSession)
      );
    } catch {}
  }, [picked, idx, left, done, sessionKey]);

  const mm = Math.floor(left / 60);
  const ss = left % 60;
  const urgent = left <= 120;

  if (done) {
    const pct = Math.round((score / questions.length) * 100);
    const cheer =
      pct >= 85 ? "وحش 🔥 نتيجة تفتح النفس!" : pct >= 60 ? "كويس جدًا 💪 لسه شوية وتوصل للقمة" : "مشكلة ولا يهمك — راجع الشرح وارجع تاني، هتعرفها 😌";
    return (
      <div>
        <div className="card p-6 text-center mb-4">
          <div className="text-5xl mb-2">{pct >= 60 ? "🏆" : "📖"}</div>
          <h2 className="text-2xl font-black mb-1">نتيجتك: {score} من {questions.length}</h2>
          <p className="grad-text text-xl font-black mb-1">{pct}%</p>
          <p className="text-[var(--text-dim)]">{cheer}</p>
          <p className="text-xs text-[var(--text-dim)] mt-2">جاوبت على {answered} من {questions.length} سؤال</p>
          <button
            onClick={() => {
              setPicked(questions.map(() => null));
              setIdx(0);
              setLeft(minutes * 60);
              setDone(false);
              setConfirmSubmit(false);
              submitted.current = false;
            }}
            className="btn btn-primary w-full mt-4"
          >
            🔄 أعد نفس الامتحان
          </button>
        </div>
        <WrongAnswers items={questions.map((q, i) => ({ q, chosen: picked[i] }))} />
        <h3 className="font-black mb-3">مراجعة الإجابات:</h3>
        <div className="space-y-3">
          {questions.map((m, i) => {
            const p = picked[i];
            const ok = p === m.correctIndex;
            return (
              <div key={m.id + "#" + i} className={`card p-4 text-sm ${ok ? "" : "border !border-[var(--bad)]"}`}>
                <p className="font-bold mb-2" style={{ unicodeBidi: "plaintext" }}>
                  {ok ? "✓" : "✗"} {i + 1}. <Inline text={m.question} />
                </p>
                <QuestionFigures q={m} />
                {!ok && (
                  <p className="text-[var(--bad)] mb-1">
                    إجابتك: {p === null ? "سيبتها من غير إجابة" : m.options[p]}
                  </p>
                )}
                <p className="text-[var(--good)]">✓ الصح: <Inline text={optionLabel(m, m.correctIndex)} /></p>
                {m.explanation ? <p className="text-[var(--text-dim)] whitespace-pre-line mt-1" style={{ unicodeBidi: "plaintext" }}><Inline text={m.explanation} /></p> : null}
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

  return (
    <div>
      <div className="flex items-center justify-between mb-3 text-sm">
        <span className="text-[var(--text-dim)]">سؤال {idx + 1} من {questions.length} • جاوبت {answered}</span>
        <span className={`chip font-black ${urgent ? "!border-[var(--bad)] text-[var(--bad)]" : ""}`} dir="ltr">
          ⏱ {mm}:{ss.toString().padStart(2, "0")}
        </span>
      </div>
      <div className="h-1.5 rounded-full bg-[var(--bg-soft)] mb-5 overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{ width: `${(left / (minutes * 60)) * 100}%`, background: urgent ? "var(--bad)" : "var(--accent-solid)", transition: "width 1s linear" }}
        />
      </div>
      {confirmSubmit && missing > 0 && (
        <div className="card p-4 mb-4 border !border-[var(--bad)] text-sm text-center">
          ⚠️ لسه فاضل {missing} {missing === 1 ? "سؤال" : "أسئلة"} من غير إجابة. دوس «تسليم» تاني لو متأكد، أو كمّل إجاباتك.
          <button onClick={() => setConfirmSubmit(false)} className="block mx-auto mt-2 text-xs underline text-[var(--text-dim)]">
            كمّل الإجابات
          </button>
        </div>
      )}
      <div className="card p-5">
        <p className="text-lg font-bold leading-relaxed mb-2" style={{ unicodeBidi: "plaintext" }}><Inline text={q.question} /></p>
        <QuestionFigures q={q} />
        <SourceLine q={q} />
        <div className="space-y-3">
          {q.options.map((opt, i) => {
            const sel = picked[idx] === i;
            return (
              <button
                key={i}
                onClick={() => {
                  setPicked((prev) => prev.map((v, vi) => (vi === idx ? i : v)));
                  setConfirmSubmit(false);
                }}
                className={`card p-4 w-full text-right font-bold transition hover:border-[var(--accent)] ${sel ? "!border-[var(--accent)] text-[var(--text)]" : ""}`}
              >
                <span className="ml-2 text-[var(--text-dim)]">{markerOf(q, i)}.</span>
                <Inline text={opt} />
              </button>
            );
          })}
        </div>
        <div className="flex gap-2 mt-5">
          <button onClick={() => setIdx((i) => Math.max(0, i - 1))} disabled={idx === 0} className="btn btn-ghost flex-1 disabled:opacity-40">
            → السابق
          </button>
          {idx + 1 < questions.length ? (
            <button onClick={() => setIdx((i) => i + 1)} className="btn btn-primary flex-1">
              التالي ←
            </button>
          ) : (
            <button onClick={requestFinish} className="btn btn-primary flex-1">
              سلّم الامتحان 🏁
            </button>
          )}
        </div>
      </div>
      <button onClick={requestFinish} className="w-full text-center text-xs text-[var(--text-dim)] mt-3 underline">
        تسليم مبكر
      </button>
    </div>
  );
}
