"use client";

import { useEffect, useMemo, useState } from "react";
import type { QuizQuestion } from "@/lib/content/types";
import { Inline } from "./MathText";
import { QuestionFigures, optionLabel } from "./QuestionMedia";
import { fetchAttemptAnswers } from "@/lib/sync";
import { getLocalAnswers } from "@/lib/local";
import { questionMeta, subjectTitleOf } from "@/lib/question-index";

type Raw = {
  question_id: string;
  chosen_index: number | null;
  correct_index: number;
  queued: boolean;
  at: string;
  subject: string | null;
};

type Row = Raw & { q: QuizQuestion; subjectTitle: string };

export default function ReviewList() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [tab, setTab] = useState<"queue" | "all">("queue");
  const [source, setSource] = useState<"server" | "local">("local");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const server = await fetchAttemptAnswers();
      const raw: Raw[] = [];
      // null يعني مفيش حساب مسجّل دخول (أو مفيش اتصال) — [] يعني مسجّل دخول ومعندوش أخطاء لسه
      if (server) {
        setSource("server");
        for (const r of server) {
          raw.push({
            question_id: r.question_id,
            chosen_index: r.chosen_index,
            correct_index: r.correct_index,
            queued: Boolean(r.queued_at),
            at: r.created_at,
            subject: r.subject,
          });
        }
      }
      for (const r of getLocalAnswers()) {
        raw.push({
          question_id: r.question_id,
          chosen_index: r.chosen_index,
          correct_index: r.correct_index,
          queued: Boolean(r.queued),
          at: r.at,
          subject: r.subject ?? null,
        });
      }
      // الأحدث الأول، وأول ظهور للسؤال هو آخر محاولة ليه
      raw.sort((a, b) => b.at.localeCompare(a.at));
      const latest = new Map<string, Raw>();
      for (const r of raw) {
        const cur = latest.get(r.question_id);
        if (cur) {
          cur.queued = cur.queued || r.queued;
          continue;
        }
        latest.set(r.question_id, { ...r });
      }
      const out: Row[] = [];
      for (const r of latest.values()) {
        const meta = questionMeta(r.question_id);
        if (!meta) continue; // سؤال مش موجود في البنك دلوقتي
        const q = meta.q;
        if (!q.options.length || q.correctIndex < 0) continue; // المقالي مش بيتصحح آلي
        const isCorrect = r.chosen_index !== null && r.chosen_index === q.correctIndex;
        if (isCorrect && !r.queued) continue; // اتظبط في محاولة بعدها
        out.push({ ...r, q, subjectTitle: subjectTitleOf(r.subject ?? meta.subjectId) });
      }
      if (!cancelled) setRows(out);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const shown = useMemo(() => {
    if (!rows) return [];
    return tab === "queue" ? rows.filter((r) => r.queued) : rows;
  }, [rows, tab]);

  const grouped = useMemo(() => {
    const map = new Map<string, Row[]>();
    for (const r of shown) {
      const list = map.get(r.subjectTitle) ?? [];
      list.push(r);
      map.set(r.subjectTitle, list);
    }
    return [...map.entries()];
  }, [shown]);

  const queueCount = rows?.filter((r) => r.queued).length ?? 0;

  if (rows === null) {
    return <p className="text-sm text-[var(--text-dim)]">بنجيب الأسئلة…</p>;
  }

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-4">
        <button
          onClick={() => setTab("queue")}
          className={`btn text-sm ${tab === "queue" ? "btn-primary" : "btn-ghost"}`}
        >
          طابور المراجعة ({queueCount})
        </button>
        <button
          onClick={() => setTab("all")}
          className={`btn text-sm ${tab === "all" ? "btn-primary" : "btn-ghost"}`}
        >
          كل اللي غلط ({rows.length})
        </button>
      </div>

      {shown.length === 0 ? (
        <div className="card p-4 text-sm">
          {rows.length === 0 ? (
            <p className="text-[var(--text-dim)]">
              لسه مفيش أسئلة غلط مسجّلة. اعمل كويز أي درس أو سلّم أي امتحان، والأسئلة اللي تغلط فيها هتظهر هنا.
            </p>
          ) : (
            <p className="text-[var(--text-dim)]">
              الطابور فاضي. اضغط «اسألني على دول بعدين» في شاشة نتيجة أي امتحان عشان تضيف أسئلة هنا.
            </p>
          )}
        </div>
      ) : (
        <div className="space-y-5">
          {grouped.map(([subjectTitle, list]) => (
            <div key={subjectTitle}>
              <h2 className="font-black mb-2">{subjectTitle} ({list.length})</h2>
              <div className="space-y-3">
                {list.map((r, i) => (
                  <div key={r.question_id + "#" + i} className="card p-4 text-sm">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      {r.queued ? <span className="chip text-[11px]">في طابور المراجعة</span> : null}
                      <span className="text-[11px] text-[var(--text-dim)]">
                        آخر محاولة: {new Date(r.at).toLocaleDateString("ar-EG")}
                      </span>
                    </div>
                    <p className="font-bold mb-1" style={{ unicodeBidi: "plaintext" }}>
                      <Inline text={r.q.question} />
                    </p>
                    <QuestionFigures q={r.q} />
                    <p className="text-[var(--bad)] mb-1">
                      {r.chosen_index === null ? "سيبتها من غير إجابة" : <>إجابتك: <Inline text={optionLabel(r.q, r.chosen_index)} /></>}
                    </p>
                    <p className="text-[var(--good)]">✓ الصح: <Inline text={optionLabel(r.q, r.q.correctIndex)} /></p>
                    {r.q.explanation ? (
                      <p className="text-[var(--text-dim)] mt-1"><Inline text={r.q.explanation} /></p>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <p className="text-[11px] text-[var(--text-dim)] mt-6">
        {source === "server"
          ? "الأسئلة دي متجمعة من محاولاتك على حسابك."
          : "مش مسجّل دخول، فالأسئلة دي متجمعة من المحاولات على الجهاز ده بس."}
      </p>
    </div>
  );
}
