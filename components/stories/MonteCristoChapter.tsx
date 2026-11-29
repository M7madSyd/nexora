"use client";

import { useEffect, useRef, useState } from "react";
import Link from "@/components/HardLink";
import { MC_BOOK_CHAPTERS, type MCBookChapter } from "@/lib/content/monte-cristo-book";
import { pushSettings } from "@/lib/userdata";
import { BADGES, completeChapter, getProgress, recordPuzzle, setLastChapter, type Badge } from "@/lib/monte-cristo/progress";

const NAVY = "#0b1b3a";
const NAVY2 = "#13264d";
const GOLD = "#d4af37";
const IVORY = "#f7f1e1";
const PREF = "nexora:monte-cristo-reader";

type Pref = { size: number; line: number; night: boolean };
const DEF: Pref = { size: 17, line: 1.9, night: false };

export default function MonteCristoChapter({ chapter }: { chapter: MCBookChapter }) {
  const idx = MC_BOOK_CHAPTERS.findIndex((c) => c.id === chapter.id);
  const prev = idx > 0 ? MC_BOOK_CHAPTERS[idx - 1] : null;
  const next = idx < MC_BOOK_CHAPTERS.length - 1 ? MC_BOOK_CHAPTERS[idx + 1] : null;
  const [pref, setPref] = useState<Pref>(DEF);
  const [scroll, setScroll] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [vocabOpen, setVocabOpen] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [ttsOk, setTtsOk] = useState(false);
  const [finished, setFinished] = useState<{ badges: Badge[]; pts: number } | null>(null);
  const [wasDone, setWasDone] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [mp3, setMp3] = useState<boolean | null>(null);
  const mp3Url = `/audio/stories/monte-cristo/book/ch${chapter.n}.mp3`;

  useEffect(() => {
    try { const v = localStorage.getItem(PREF); if (v) setPref({ ...DEF, ...JSON.parse(v) }); } catch { /* ignore */ }
    setMp3(null);
    fetch(mp3Url, { method: "HEAD" }).then((r) => setMp3(r.ok && (r.headers.get("content-type") ?? "").includes("audio"))).catch(() => setMp3(false));
    setTtsOk(typeof window !== "undefined" && "speechSynthesis" in window);
    setLastChapter(chapter.id);
    setWasDone(getProgress().completed.includes(chapter.id));
    return () => { if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel(); };
  }, [chapter.id, mp3Url]);

  useEffect(() => { try { localStorage.setItem(PREF, JSON.stringify(pref)); pushSettings(); } catch { /* ignore */ } }, [pref]);

  useEffect(() => {
    const on = () => {
      const el = bodyRef.current; if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight * 0.6;
      setScroll(Math.max(0, Math.min(100, total > 0 ? (-r.top / total) * 100 : 100)));
    };
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const night = pref.night;
  const bg = night ? "#05080f" : IVORY;
  const fg = night ? "#e9e2cf" : "#1b1a17";
  const panel = night ? "#0d1730" : "#fffaf0";

  const toggleSpeak = () => {
    const s = window.speechSynthesis;
    if (speaking) { s.cancel(); setSpeaking(false); return; }
    const text = chapter.en.filter((p) => !p.startsWith("##")).join(" ");
    const parts = text.match(/[^.!?”]+[.!?”]*/g) ?? [text];
    s.cancel();
    parts.forEach((t, i) => {
      const u = new SpeechSynthesisUtterance(t.trim());
      u.lang = "en-US"; u.rate = 0.92;
      if (i === parts.length - 1) u.onend = () => setSpeaking(false);
      s.speak(u);
    });
    setSpeaking(true);
  };

  const answered = Object.keys(answers).length;
  const correctCount = chapter.puzzles.filter((q, i) => answers[i] === q.correct).length;
  const allAnswered = answered === chapter.puzzles.length;

  useEffect(() => { if (allAnswered) recordPuzzle(chapter.id, correctCount, chapter.puzzles.length); }, [allAnswered, correctCount, chapter.id, chapter.puzzles.length]);

  const finish = () => {
    const r = completeChapter(chapter.id);
    setFinished({ badges: r.newBadges, pts: r.pointsAdded });
    setWasDone(true);
  };

  const btn = (on?: boolean) => ({ background: on ? GOLD : "transparent", color: on ? NAVY : fg, border: `1px solid ${GOLD}`, borderRadius: 10, padding: "4px 10px", fontSize: 13 }) as const;

  return (
    <div style={{ background: bg, color: fg, borderRadius: 18, border: `1px solid ${GOLD}66` }}>
      <div style={{ position: "sticky", top: 0, zIndex: 20, background: NAVY, borderRadius: "18px 18px 0 0", padding: "8px 12px" }}>
        <div className="flex items-center justify-between gap-2" style={{ color: IVORY }}>
          <Link href="/stories/monte-cristo" className="text-sm">→ الرحلة</Link>
          <span className="text-xs">فصل {chapter.n} / 12</span>
        </div>
        <div style={{ height: 4, background: "#ffffff22", borderRadius: 4, marginTop: 6 }}><div style={{ width: `${scroll}%`, height: 4, background: GOLD, borderRadius: 4 }} /></div>
      </div>

      <div className="p-4">
        <div className="flex flex-wrap gap-2 items-center mb-3">
          <button style={btn()} onClick={() => setPref((p) => ({ ...p, size: Math.max(14, p.size - 1) }))} aria-label="تصغير الخط">أ−</button>
          <button style={btn()} onClick={() => setPref((p) => ({ ...p, size: Math.min(26, p.size + 1) }))} aria-label="تكبير الخط">أ+</button>
          <button style={btn()} onClick={() => setPref((p) => ({ ...p, line: p.line >= 2.3 ? 1.6 : +(p.line + 0.3).toFixed(1) }))}>↕ تباعد</button>
          <button style={btn(night)} onClick={() => setPref((p) => ({ ...p, night: !p.night }))}>{night ? "☀️ نهاري" : "🌙 ليلي"}</button>
          {mp3 === false && ttsOk && <button style={btn(speaking)} onClick={toggleSpeak}>{speaking ? "⏹ إيقاف" : "🔊 اسمع الإنجليزي"}</button>}
        </div>

        {mp3 && (
          <div className="mb-3 p-3 rounded-xl" style={{ background: NAVY, border: `1px solid ${GOLD}` }}>
            <p className="text-xs mb-1" style={{ color: GOLD }}>🎧 استمع للفصل (English narration)</p>
            <audio ref={audioRef} controls preload="none" src={mp3Url} style={{ width: "100%" }} />
          </div>
        )}
        <p className="text-xs mb-1" style={{ color: GOLD }}>Chapter {chapter.n} · الترم {chapter.term === 1 ? "الأول" : "الثاني"}</p>
        <h1 className="text-2xl font-black mb-1" dir="ltr" style={{ textAlign: "left" }}>{chapter.title}</h1>
        <p className="font-bold mb-4">{chapter.titleAr}</p>

        <div style={{ background: panel, border: `1px solid ${GOLD}55`, borderRadius: 14 }} className="p-4 mb-4">
          <p className="text-xs font-bold mb-1" style={{ color: GOLD }}>ملخص الأحداث بالعربي (من نص الفصل)</p>
          <p style={{ fontSize: pref.size, lineHeight: pref.line }}>{chapter.summaryAr}</p>
        </div>

        <div ref={bodyRef} dir="ltr" style={{ fontSize: pref.size, lineHeight: pref.line, fontFamily: "Georgia, 'Times New Roman', serif" }}>
          <p className="text-xs mb-2" style={{ color: GOLD, fontFamily: "inherit" }}>The text of the Ministry book</p>
          {chapter.en.map((t, i) => t.startsWith("##")
            ? <h2 key={i} className="font-black mt-5 mb-1" style={{ color: night ? GOLD : "#7a5c00", fontSize: pref.size + 2 }}>{t.slice(2)}</h2>
            : <p key={i} className="mb-3">{t}</p>)}
        </div>

        <div className="mt-5">
          <button onClick={() => setVocabOpen((v) => !v)} className="w-full text-start font-black p-3 rounded-xl" style={{ background: NAVY2, color: IVORY, border: `1px solid ${GOLD}` }}>
            📚 مفردات الفصل من الكتاب {vocabOpen ? "▲" : "▼"}
          </button>
          {vocabOpen && (
            <div className="mt-2 space-y-1" dir="ltr" style={{ background: panel, borderRadius: 12, padding: 12, border: `1px solid ${GOLD}44` }}>
              {chapter.vocab.map((v) => <p key={v.w} style={{ fontSize: pref.size - 1 }}><b>{v.w}</b> = {v.m}</p>)}
              <p className="text-[11px]" style={{ color: GOLD }}>تمرين Match the words with their meanings في الكتاب.</p>
            </div>
          )}
        </div>

        <h2 className="font-black mt-6 mb-2" style={{ color: night ? GOLD : "#7a5c00" }}>🧩 لغز الفصل</h2>
        <div className="space-y-4">
          {chapter.puzzles.map((q, qi) => {
            const a = answers[qi];
            return (
              <div key={qi} style={{ background: panel, border: `1px solid ${GOLD}55`, borderRadius: 14 }} className="p-3" dir="ltr">
                <p className="font-bold mb-2" style={{ fontSize: pref.size - 1 }}>{qi + 1}. {q.q}</p>
                <div className="space-y-2">
                  {q.options.map((o, oi) => {
                    const chosen = a === oi; const right = oi === q.correct;
                    const show = a !== undefined;
                    return (
                      <button key={oi} disabled={show} onClick={() => setAnswers((s) => ({ ...s, [qi]: oi }))} className="w-full text-start p-2 rounded-lg"
                        style={{ border: `1px solid ${show && right ? "#2e9d57" : show && chosen ? "#c0392b" : GOLD + "66"}`, background: show && right ? "#2e9d5722" : show && chosen ? "#c0392b22" : "transparent", color: fg, fontSize: pref.size - 2 }}>
                        {String.fromCharCode(65 + oi)}. {o} {show && right ? "✓" : show && chosen ? "✗" : ""}
                      </button>
                    );
                  })}
                </div>
                {a !== undefined && <p className="mt-2 text-sm" dir="rtl" style={{ color: a === q.correct ? "#2e9d57" : "#c0392b" }}>{a === q.correct ? "صح! " : "غلط. "}{q.why}</p>}
              </div>
            );
          })}
        </div>
        {allAnswered && <p className="mt-2 text-center font-bold">نتيجتك: {correctCount} / {chapter.puzzles.length}</p>}

        <div className="mt-6">
          {finished ? (
            <div style={{ background: NAVY, color: IVORY, border: `1px solid ${GOLD}`, borderRadius: 14 }} className="p-4 text-center">
              <p className="text-3xl mb-1">🎉</p>
              <p className="font-black" style={{ color: GOLD }}>أحسنت! أنهيت الفصل {chapter.n}{finished.pts ? ` (+${finished.pts} نقطة)` : ""}</p>
              {finished.badges.map((b) => <p key={b.id} className="mt-1">{b.icon} شارة جديدة: <b>{b.title}</b></p>)}
              {!next && <p className="mt-2 leading-loose">مبروك! خلّصت الرواية كلها. «Wait and hope».</p>}
            </div>
          ) : (
            <button onClick={finish} className="w-full font-black py-3 rounded-xl" style={{ background: GOLD, color: NAVY }}>
              {wasDone ? "✓ مكتمل — سجّله مرة تانية" : "✅ أنهيت الفصل"}
            </button>
          )}
        </div>

        <div className="flex justify-between gap-3 text-sm mt-5">
          {prev ? <Link href={`/stories/monte-cristo/${prev.id}`} className="flex-1 p-3 rounded-xl" style={{ border: `1px solid ${GOLD}66` }}>← الفصل {prev.n}</Link> : <span className="flex-1" />}
          {next ? <Link href={`/stories/monte-cristo/${next.id}`} className="flex-1 p-3 rounded-xl text-end" style={{ border: `1px solid ${GOLD}66` }}>الفصل {next.n} →</Link> : <Link href="/stories/monte-cristo" className="flex-1 p-3 rounded-xl text-end" style={{ border: `1px solid ${GOLD}66` }}>رجوع للرحلة</Link>}
        </div>
        <p className="text-[11px] mt-4" style={{ color: `${fg}88` }}>{BADGES.length} شارات في الرحلة · تقدمك محفوظ على جهازك.</p>
      </div>
    </div>
  );
}
