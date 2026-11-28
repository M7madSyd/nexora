"use client";

import { useMemo, useState } from "react";
import { INTERACT, type ChapterChallenge, type QuizQ } from "@/lib/content/al-ayyam-quest";
import { getProgress, recordChallenge } from "@/lib/al-ayyam/progress";

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

type Stage = "mcq" | "interact" | "order" | "match" | "result";

export default function AlAyyamChallenge({
  chapterId,
  challenge,
}: {
  chapterId: string;
  challenge: ChapterChallenge;
}) {
  const allQuiz: QuizQ[] = useMemo(
    () => [...challenge.mcq, ...(challenge.infer ?? [])],
    [challenge]
  );
  const hasOrder = !!challenge.order?.length;
  const hasMatch = !!challenge.match?.length;
  const interactSet = INTERACT[chapterId];
  const interactQs: { label: string; q: QuizQ }[] = useMemo(
    () =>
      interactSet
        ? [
            { label: "🔮 توقّع ماذا سيحدث", q: interactSet.predict },
            { label: "🔍 اكتشف التفصيلة المخفية", q: interactSet.details },
            { label: "🗺️ حدّد المكان والزمان", q: interactSet.whereWhen },
          ]
        : [],
    [interactSet]
  );

  const [open, setOpen] = useState(false);
  const [stage, setStage] = useState<Stage>("mcq");
  const [qi, setQi] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [firstTry, setFirstTry] = useState(0);
  const [wrong, setWrong] = useState<{ q: QuizQ; picked: string }[]>([]);

  const [orderPool, setOrderPool] = useState<string[]>([]);
  const [orderSeq, setOrderSeq] = useState<string[]>([]);
  const [orderChecked, setOrderChecked] = useState<null | boolean>(null);

  const [matchLeft, setMatchLeft] = useState<string[]>([]);
  const [matchRight, setMatchRight] = useState<string[]>([]);
  const [selA, setSelA] = useState<string | null>(null);
  const [pairs, setPairs] = useState<Record<string, string>>({});
  const [pairResults, setPairResults] = useState<Record<string, boolean>>({});
  const [lastWrongPair, setLastWrongPair] = useState(false);

  const [ii, setIi] = useState(0);
  const [iPicked, setIPicked] = useState<number | null>(null);
  const [iFirstTry, setIFirstTry] = useState(0);
  const [iWrong, setIWrong] = useState<{ label: string; q: QuizQ; picked: string }[]>([]);

  const [finalScore, setFinalScore] = useState(0);
  const [finalTotal, setFinalTotal] = useState(0);

  const prevBest = getProgress().challenges[chapterId];
  const quizCount = allQuiz.length;
  const total = quizCount + interactQs.length + (hasOrder ? 2 : 0) + (hasMatch ? (challenge.match?.length ?? 0) : 0);

  function start() {
    setOpen(true);
    setStage("mcq");
    setQi(0);
    setPicked(null);
    setFirstTry(0);
    setWrong([]);
    setOrderPool(shuffle(challenge.order ?? []));
    setOrderSeq([]);
    setOrderChecked(null);
    setMatchLeft(shuffle((challenge.match ?? []).map((p) => p.a)));
    setMatchRight(shuffle((challenge.match ?? []).map((p) => p.b)));
    setSelA(null);
    setPairs({});
    setPairResults({});
    setLastWrongPair(false);
    setIi(0);
    setIPicked(null);
    setIFirstTry(0);
    setIWrong([]);
  }

  function pickInteract(i: number) {
    if (iPicked !== null) return;
    setIPicked(i);
    const it = interactQs[ii];
    if (i === it.q.correct) setIFirstTry((n) => n + 1);
    else setIWrong((w) => [...w, { label: it.label, q: it.q, picked: it.q.options[i] }]);
  }

  function afterQuizStages() {
    if (hasOrder) setStage("order");
    else if (hasMatch) setStage("match");
    else finish();
  }

  function nextInteract() {
    setIPicked(null);
    if (ii + 1 < interactQs.length) setIi(ii + 1);
    else afterQuizStages();
  }

  function pick(i: number) {
    if (picked !== null) return;
    setPicked(i);
    const q = allQuiz[qi];
    if (i === q.correct) setFirstTry((n) => n + 1);
    else setWrong((w) => [...w, { q, picked: q.options[i] }]);
  }

  function nextQ() {
    setPicked(null);
    if (qi + 1 < quizCount) {
      setQi(qi + 1);
    } else if (interactQs.length > 0) {
      setStage("interact");
    } else {
      afterQuizStages();
    }
  }

  function checkOrder() {
    const ok = orderSeq.length === (challenge.order?.length ?? 0) && orderSeq.every((it, i) => it === challenge.order![i]);
    setOrderChecked(ok);
  }

  function afterOrder() {
    if (hasMatch) setStage("match");
    else finish(orderChecked ? 2 : 0);
  }

  function tapMatch(side: "a" | "b", v: string) {
    if (side === "a") {
      if (pairs[v] !== undefined) return;
      setSelA(v === selA ? null : v);
      setLastWrongPair(false);
      return;
    }
    if (!selA) return;
    if (Object.values(pairs).includes(v)) return;
    const correct = challenge.match!.find((p) => p.a === selA)?.b === v;
    const np = { ...pairs, [selA]: v };
    setPairs(np);
    setPairResults((r) => ({ ...r, [selA]: correct }));
    setLastWrongPair(!correct);
    setSelA(null);
  }

  function undoPair(a: string) {
    const np = { ...pairs };
    delete np[a];
    setPairs(np);
    setPairResults((r) => {
      const n = { ...r };
      delete n[a];
      return n;
    });
  }

  function finish(orderPts?: number) {
    const op = orderPts ?? (orderChecked ? 2 : 0);
    const mp = Object.values(pairResults).filter(Boolean).length;
    const score = firstTry + iFirstTry + (hasOrder ? op : 0) + (hasMatch ? mp : 0);
    setFinalScore(score);
    setFinalTotal(total);
    recordChallenge(chapterId, score, total);
    setStage("result");
  }

  if (!open) {
    return (
      <section className="card p-4 text-center border-dashed">
        <p className="font-black mb-1">🎯 تحدي الفصل <span className="text-xs font-normal text-[var(--text-dim)]">(اختياري تمامًا)</span></p>
        <p className="text-xs text-[var(--text-dim)] mb-3">
          {quizCount} أسئلة فهم واستنتاج{interactQs.length ? " + توقع وتفاصيل مخفية ومكان وزمان" : ""}{hasOrder ? " + ترتيب أحداث" : ""}{hasMatch ? " + ربط شخصيات" : ""} — تقدر تكمل الرحلة بدونها
        </p>
        {prevBest && <p className="text-xs text-amber-500 font-bold mb-2">أفضل نتيجة ليك: {prevBest.score} من {prevBest.total} ⭐</p>}
        <button onClick={start} className="btn btn-primary px-8">ابدأ التحدي</button>
      </section>
    );
  }

  return (
    <section className="card p-4 md:p-5 border-amber-500/40">
      <p className="font-black mb-3 text-center">🎯 تحدي الفصل</p>

      {stage === "mcq" && (
        <div>
          <div className="flex justify-between text-xs text-[var(--text-dim)] mb-2">
            <span>سؤال {qi + 1} من {quizCount}</span>
            {qi >= challenge.mcq.length && <span className="text-violet-500 font-bold">💡 استنتاج</span>}
          </div>
          <div className="h-1.5 rounded-full bg-[var(--bg-soft)] overflow-hidden mb-3">
            <div className="h-full bg-amber-400 transition-all" style={{ width: `${((qi + (picked !== null ? 1 : 0)) / quizCount) * 100}%` }} />
          </div>
          <p className="font-bold mb-3 leading-relaxed">{allQuiz[qi].q}</p>
          <div className="space-y-2">
            {allQuiz[qi].options.map((op, i) => {
              const isRight = i === allQuiz[qi].correct;
              const isPicked = i === picked;
              return (
                <button
                  key={i}
                  onClick={() => pick(i)}
                  disabled={picked !== null}
                  className={`w-full text-right rounded-xl border p-3 text-sm transition ${
                    picked === null
                      ? "border-[var(--border)] hover:border-[var(--accent)]"
                      : isRight
                      ? "border-emerald-500 bg-emerald-500/10 font-bold"
                      : isPicked
                      ? "border-red-500 bg-red-500/10"
                      : "border-[var(--border)] opacity-60"
                  }`}
                >
                  {op} {picked !== null && isRight && "✅"} {picked !== null && isPicked && !isRight && "❌"}
                </button>
              );
            })}
          </div>
          {picked !== null && (
            <div className="mt-3 rounded-xl bg-[var(--bg-soft)] p-3 text-sm leading-relaxed">
              <p className="font-bold text-xs text-amber-500 mb-1">التفسير:</p>
              {allQuiz[qi].why}
            </div>
          )}
          {picked !== null && (
            <button onClick={nextQ} className="btn btn-primary w-full mt-3">
              {qi + 1 < quizCount ? "السؤال التالي ⬅" : interactQs.length ? "إلى التفاعل ⬅" : hasOrder ? "إلى ترتيب الأحداث ⬅" : hasMatch ? "إلى ربط الشخصيات ⬅" : "النتيجة ⬅"}
            </button>
          )}
        </div>
      )}

      {stage === "interact" && interactQs.length > 0 && (
        <div>
          <div className="flex justify-between text-xs text-[var(--text-dim)] mb-2">
            <span>تفاعل {ii + 1} من {interactQs.length}</span>
            <span className="text-amber-500 font-bold">{interactQs[ii].label}</span>
          </div>
          <div className="h-1.5 rounded-full bg-[var(--bg-soft)] overflow-hidden mb-3">
            <div className="h-full bg-amber-400 transition-all" style={{ width: `${((ii + (iPicked !== null ? 1 : 0)) / interactQs.length) * 100}%` }} />
          </div>
          <p className="font-bold mb-3 leading-relaxed">{interactQs[ii].q.q}</p>
          <div className="space-y-2">
            {interactQs[ii].q.options.map((op, i) => {
              const isRight = i === interactQs[ii].q.correct;
              const isPicked = i === iPicked;
              return (
                <button
                  key={i}
                  onClick={() => pickInteract(i)}
                  disabled={iPicked !== null}
                  className={`w-full text-right rounded-xl border p-3 text-sm transition ${
                    iPicked === null
                      ? "border-[var(--border)] hover:border-[var(--accent)]"
                      : isRight
                      ? "border-emerald-500 bg-emerald-500/10 font-bold"
                      : isPicked
                      ? "border-red-500 bg-red-500/10"
                      : "border-[var(--border)] opacity-60"
                  }`}
                >
                  {op} {iPicked !== null && isRight && "✅"} {iPicked !== null && isPicked && !isRight && "❌"}
                </button>
              );
            })}
          </div>
          {iPicked !== null && (
            <div className="mt-3 rounded-xl bg-[var(--bg-soft)] p-3 text-sm leading-relaxed">
              <p className="font-bold text-xs text-amber-500 mb-1">التفسير:</p>
              {interactQs[ii].q.why}
            </div>
          )}
          {iPicked !== null && (
            <button onClick={nextInteract} className="btn btn-primary w-full mt-3">
              {ii + 1 < interactQs.length ? "التالي ⬅" : hasOrder ? "إلى ترتيب الأحداث ⬅" : hasMatch ? "إلى ربط الشخصيات ⬅" : "النتيجة ⬅"}
            </button>
          )}
        </div>
      )}

      {stage === "order" && challenge.order && (
        <div>
          <p className="font-bold mb-1">🔀 رتّب الأحداث كما وردت في الفصل</p>
          <p className="text-xs text-[var(--text-dim)] mb-3">دوس على الحدث بالترتيب الصحيح (من الأول للأخير)</p>
          {orderChecked === false && (
            <p className="text-xs font-bold text-red-500 mb-2">الترتيب مش مظبوط — الترتيب الصحيح مرقم تحت، راجعه واضغط «كمّل»</p>
          )}
          <div className="space-y-2 mb-3">
            {(orderChecked === false ? challenge.order : orderPool).map((it) => (
              <button
                key={it}
                onClick={() => {
                  if (orderChecked !== null) return;
                  setOrderPool(orderPool.filter((x) => x !== it));
                  setOrderSeq([...orderSeq, it]);
                }}
                className="w-full text-right rounded-xl border border-[var(--border)] p-2.5 text-sm hover:border-[var(--accent)] transition"
              >
                {orderChecked === false && <span className="font-black text-emerald-500 ml-2">{challenge.order!.indexOf(it) + 1}.</span>}
                {it}
              </button>
            ))}
            {orderChecked === null && orderPool.length === 0 && <p className="text-xs text-[var(--text-dim)]">كل الأحداث اترتبت — راجع ترتيبك تحت 👇</p>}
          </div>
          {orderChecked === null && orderSeq.length > 0 && (
            <div className="rounded-xl bg-[var(--bg-soft)] p-3 mb-3">
              <p className="text-xs font-bold mb-2">ترتيبك:</p>
              <ol className="space-y-1 text-sm">
                {orderSeq.map((it, i) => (
                  <li key={it} className="flex gap-2 items-start">
                    <span className="font-black text-amber-500">{i + 1}.</span>
                    <button onClick={() => { setOrderSeq(orderSeq.filter((x) => x !== it)); setOrderPool([...orderPool, it]); }} className="text-right flex-1 hover:text-red-400" title="دوس للإزالة">
                      {it}
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          )}
          {orderChecked === null ? (
            <button onClick={checkOrder} disabled={orderPool.length > 0} className="btn btn-primary w-full disabled:opacity-40">تحقق من الترتيب</button>
          ) : (
            <div>
              <p className={`font-black text-center mb-2 ${orderChecked ? "text-emerald-500" : "text-amber-500"}`}>
                {orderChecked ? "ترتيب صحيح تمامًا! 🎉 (+2)" : "راجع الترتيب الصحيح فوق 👆"}
              </p>
              <button onClick={afterOrder} className="btn btn-primary w-full">{hasMatch ? "إلى ربط الشخصيات ⬅" : "النتيجة ⬅"}</button>
            </div>
          )}
        </div>
      )}

      {stage === "match" && challenge.match && (
        <div>
          <p className="font-bold mb-1">🔗 اربط كل عنصر بدوره</p>
          <p className="text-xs text-[var(--text-dim)] mb-3">دوس على عنصر من اليمين ثم ما يناسبه من الشمال (دوس على زوجك الخاطئ لفكه)</p>
          <div className="grid grid-cols-2 gap-2 mb-3">
            <div className="space-y-2">
              {matchLeft.map((a) => (
                <button
                  key={a}
                  onClick={() => (pairs[a] !== undefined ? undoPair(a) : tapMatch("a", a))}
                  className={`w-full text-right rounded-xl border p-2.5 text-xs leading-relaxed transition ${
                    pairs[a] !== undefined
                      ? pairResults[a]
                        ? "border-emerald-500 bg-emerald-500/10"
                        : "border-red-500 bg-red-500/10"
                      : selA === a
                      ? "border-amber-500 bg-amber-500/15 font-bold"
                      : "border-[var(--border)]"
                  }`}
                >
                  {a} {pairs[a] !== undefined && (pairResults[a] ? "✅" : "❌")}
                </button>
              ))}
            </div>
            <div className="space-y-2">
              {matchRight.map((b) => {
                const used = Object.values(pairs).includes(b);
                return (
                  <button
                    key={b}
                    onClick={() => tapMatch("b", b)}
                    disabled={used}
                    className={`w-full text-right rounded-xl border p-2.5 text-xs leading-relaxed transition ${used ? "border-[var(--border)] opacity-50" : "border-[var(--border)] hover:border-amber-500"}`}
                  >
                    {b}
                  </button>
                );
              })}
            </div>
          </div>
          {lastWrongPair && <p className="text-xs font-bold text-red-500 mb-2">الربط غلط — فك الزوج الأحمر بالضغط عليه وحاول تاني</p>}
          <button
            onClick={() => finish()}
            disabled={Object.keys(pairs).length < challenge.match.length}
            className="btn btn-primary w-full disabled:opacity-40"
          >
            النتيجة ⬅
          </button>
        </div>
      )}

      {stage === "result" && (
        <div className="text-center">
          <p className="text-3xl font-black mb-1">{finalScore} <span className="text-lg text-[var(--text-dim)]">/ {finalTotal}</span></p>
          <p className="text-sm mb-3">
            {finalScore === finalTotal ? "ممتاز! علامة كاملة 🏆" : finalScore >= finalTotal * 0.7 ? "برافو! نتيجة قوية 💪" : finalScore >= finalTotal * 0.4 ? "كويس — راجع أخطاءك تحت 👇" : "راجع الأخطاء وحاول تاني 💪"}
          </p>
          {(wrong.length > 0 || iWrong.length > 0) && (
            <div className="text-right space-y-2 mb-3">
              <p className="font-bold text-sm">مراجعة الأخطاء:</p>
              {wrong.map((w, i) => (
                <div key={i} className="rounded-xl bg-[var(--bg-soft)] p-3 text-sm">
                  <p className="font-bold">{w.q.q}</p>
                  <p className="text-red-500 text-xs mt-1">إجابتك: {w.picked} ❌</p>
                  <p className="text-emerald-500 text-xs">الصح: {w.q.options[w.q.correct]} ✅</p>
                  <p className="text-xs text-[var(--text-dim)] mt-1">{w.q.why}</p>
                </div>
              ))}
              {iWrong.map((w, i) => (
                <div key={`i-${i}`} className="rounded-xl bg-[var(--bg-soft)] p-3 text-sm">
                  <p className="text-[11px] font-bold text-amber-500">{w.label}</p>
                  <p className="font-bold">{w.q.q}</p>
                  <p className="text-red-500 text-xs mt-1">إجابتك: {w.picked} ❌</p>
                  <p className="text-emerald-500 text-xs">الصح: {w.q.options[w.q.correct]} ✅</p>
                  <p className="text-xs text-[var(--text-dim)] mt-1">{w.q.why}</p>
                </div>
              ))}
            </div>
          )}
          <div className="flex gap-2">
            <button onClick={start} className="btn btn-primary flex-1">🔄 إعادة التحدي</button>
            <button onClick={() => setOpen(false)} className="flex-1 rounded-xl border border-[var(--border)] py-2 text-sm hover:border-[var(--accent)] transition">إغلاق</button>
          </div>
          <p className="text-[11px] text-[var(--text-dim)] mt-2">النقاط بتتحسب من تحسين أفضل نتيجة بس — مفيش نقاط للتكرار</p>
        </div>
      )}
    </section>
  );
}
