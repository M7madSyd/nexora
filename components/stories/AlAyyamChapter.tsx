"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "@/components/HardLink";
import type { Story, StoryChapter } from "@/lib/content/stories";
import { CHALLENGES, ENRICHMENT, HIGHLIGHTS, stationFor, type HighlightKind } from "@/lib/content/al-ayyam-quest";
import Scene from "./scenes";
import AlAyyamChallenge from "./AlAyyamChallenge";
import { pushSettings } from "@/lib/userdata";
import { completeChapter, getProgress, setLastChapter } from "@/lib/al-ayyam/progress";

// Chapters that have a narrated cinematic video (all 19)
const VIDEO_CHAPTERS: Record<string, true> = { intro: true, ch1: true, ch2: true, ch3: true, ch4: true, ch5: true, ch6: true, ch7: true, ch8: true, ch9: true, ch10: true, ch11: true, ch12: true, ch13: true, ch14: true, ch15: true, ch16: true, ch17: true, ch18: true };

// Chapters whose narration mp3 exists (incl. audio-only chapters ch8b-d / ch9b-d)
const AUDIO_CHAPTERS: Record<string, true> = { intro: true, ch1: true, ch2: true, ch3: true, ch4: true, ch5: true, ch6: true, ch7: true, ch8: true, ch8b: true, ch8c: true, ch8d: true, ch9: true, ch9b: true, ch9c: true, ch9d: true, ch10: true, ch11: true, ch12: true, ch13: true, ch14: true, ch15: true, ch16: true, ch17: true, ch18: true };

const KIND_STYLE: Record<HighlightKind, string> = {
  person: "bg-amber-400/25 text-amber-700 dark:text-amber-300",
  place: "bg-sky-400/25 text-sky-700 dark:text-sky-300",
  idea: "bg-violet-400/25 text-violet-700 dark:text-violet-300",
};

const KIND_LABEL: Record<HighlightKind, string> = {
  person: "شخصيات",
  place: "أماكن",
  idea: "أفكار وأحداث",
};

// Wrap highlight terms in marked spans. Longest terms first so
// «سعيد الأعرابي» wins over «سعيد», and boundaries respect Arabic letters.
function highlightText(text: string, chapterId: string): React.ReactNode[] {
  const terms = (HIGHLIGHTS[chapterId] ?? []).slice().sort((a, b) => b.term.length - a.term.length);
  if (!terms.length) return [text];
  const pattern = terms
    .map((t) => t.term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|");
  const re = new RegExp(`(${pattern})`, "g");
  const parts = text.split(re);
  return parts.map((part, i) => {
    const hit = terms.find((t) => t.term === part);
    if (!hit) return part;
    return (
      <mark key={i} className={`rounded px-0.5 font-bold ${KIND_STYLE[hit.kind]}`} title={KIND_LABEL[hit.kind]}>
        {part}
      </mark>
    );
  });
}

const SPEEDS = [0.75, 1, 1.25, 1.5];

export default function AlAyyamChapter({
  story,
  chapter,
  prev,
  next,
}: {
  story: Story;
  chapter: StoryChapter;
  prev: StoryChapter | null;
  next: StoryChapter | null;
}) {
  const station = stationFor(chapter.id);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [audioPct, setAudioPct] = useState(0);
  const [done, setDone] = useState(false);
  const [justDone, setJustDone] = useState<{ points: boolean; badges: string[] } | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    setLastChapter(chapter.id);
    setDone(getProgress().completed.includes(chapter.id));
    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, [chapter.id]);

  const src = `/audio/stories/${story.id}/${chapter.id}-ar.mp3`;

  function toggleAudio() {
    if (!audioRef.current) {
      const a = new Audio(src);
      a.playbackRate = speed;
      a.onended = () => setPlaying(false);
      a.ontimeupdate = () => {
        if (a.duration) setAudioPct(Math.round((a.currentTime / a.duration) * 100));
      };
      audioRef.current = a;
    }
    const a = audioRef.current;
    if (playing) {
      a.pause();
      setPlaying(false);
    } else {
      a.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  }

  function changeSpeed(s: number) {
    setSpeed(s);
    if (audioRef.current) audioRef.current.playbackRate = s;
  }

  function finish() {
    const first = !done;
    const { newBadges } = completeChapter(chapter.id);
    setDone(true);
    setJustDone({ points: first, badges: newBadges });
  }

  const [nightRead, setNightRead] = useState(false);
  const [fs, setFs] = useState(17); // comfortable default for phone reading
  useEffect(() => {
    try { setNightRead(localStorage.getItem("nexora:al-ayyam-night") === "1"); } catch {}
    try { const v = Number(localStorage.getItem("nexora:al-ayyam-fs")); if (v >= 13 && v <= 21) setFs(v); } catch {}
  }, []);
  function changeFs(nv: number) {
    setFs(nv);
    try { localStorage.setItem("nexora:al-ayyam-fs", String(nv)); pushSettings(); } catch {}
  }
  function toggleNight() {
    setNightRead((v) => {
      const nv = !v;
      try { localStorage.setItem("nexora:al-ayyam-night", nv ? "1" : "0"); pushSettings(); } catch {}
      return nv;
    });
  }

  const paragraphs = useMemo(() => chapter.ar.map((p) => highlightText(p, chapter.id)), [chapter]);

  return (
    <div dir="rtl" className="space-y-5">
      <Link href={`/stories/${story.id}`} className="text-sm text-[var(--text-dim)] hover:text-[var(--text)]">→ خريطة الرحلة</Link>

      {/* Scene banner */}
      <header className="relative overflow-hidden rounded-2xl border border-[#b3874f]/40 shadow">
        <div className="absolute inset-0">
          <Scene scene={station?.scene ?? "village"} className="w-full h-full" title={station?.place} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-l from-black/65 via-black/35 to-transparent" />
        <div className="relative p-5 md:p-8 text-white">
          <p className="text-xs font-bold text-amber-200/90">{story.title}</p>
          <h1 className="text-xl md:text-3xl font-black mt-1 drop-shadow">{chapter.title}</h1>
          {station && <p className="mt-2 inline-block rounded-full bg-white/15 backdrop-blur px-3 py-1 text-xs">{station.place}</p>}
        </div>
      </header>

      {/* Narrated cinematic video */}
      {VIDEO_CHAPTERS[chapter.id] && (
        <section className="card p-4">
          <p className="text-xs font-bold mb-2">شاهد الفصل كفيديو مروي</p>
          <video
            controls
            preload="none"
            poster={`/videos/al-ayyam/${chapter.id}-poster.jpg`}
            className="w-full rounded-xl border border-[var(--border)] bg-black"
            playsInline
          >
            <source src={`/videos/al-ayyam/${chapter.id}.mp4`} type="video/mp4" />
          </video>
          <p className="text-[10px] text-[var(--text-dim)] mt-1.5">مشاهد أرشيفية من عصره: مكتبة الكونجرس (مجموعة ماتسون) وويكيميديا كومنز — ملك عام.</p>
        </section>
      )}

      {/* Audio player */}
      {AUDIO_CHAPTERS[chapter.id] && (
      <section className="card p-4">
        <div className="flex items-center gap-3 flex-wrap">
          <button
            onClick={toggleAudio}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-400 text-lg text-amber-950 shadow hover:scale-105 transition"
            aria-label={playing ? "إيقاف الصوت" : "تشغيل الصوت"}
          >
            {playing ? "⏸" : "▶"}
          </button>
          <div className="flex-1 min-w-32">
            <p className="text-xs font-bold mb-1">اسمع الفصل بصوت الراوي</p>
            <div className="h-1.5 rounded-full bg-[var(--bg-soft)] overflow-hidden">
              <div className="h-full bg-amber-400 transition-all" style={{ width: `${audioPct}%` }} />
            </div>
          </div>
          <div className="flex gap-1">
            {SPEEDS.map((s) => (
              <button
                key={s}
                onClick={() => changeSpeed(s)}
                className={`rounded-lg px-2 py-1 text-xs font-bold border transition ${speed === s ? "border-amber-500 bg-amber-500/15 text-amber-600 dark:text-amber-300" : "border-[var(--border)] text-[var(--text-dim)]"}`}
              >
                {s}x
              </button>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* Highlight legend + reading mode */}
      <div className="flex flex-wrap items-center gap-2 text-[11px]">
        {(Object.keys(KIND_LABEL) as HighlightKind[]).map((k) => (
          <span key={k} className={`rounded-full px-2 py-1 ${KIND_STYLE[k]}`}>{KIND_LABEL[k]}</span>
        ))}
        <span className="ms-auto inline-flex items-center gap-1 text-[var(--text-dim)]">
          الخط:
          {([["أ", 13], ["أ+", 15], ["أ++", 18]] as const).map(([label, size]) => (
            <button
              key={size}
              onClick={() => changeFs(size)}
              className={`rounded-full px-2 py-1 font-bold border transition ${fs === size ? "border-amber-400 text-amber-400" : "border-[var(--border)] hover:border-amber-400"}`}
            >
              {label}
            </button>
          ))}
        </span>
        <button
          onClick={toggleNight}
          className={`rounded-full px-3 py-1 font-bold border transition ${nightRead ? "border-amber-400 bg-[#17130d] text-amber-200" : "border-[var(--border)] text-[var(--text-dim)] hover:border-amber-400"}`}
        >
          {nightRead ? "وضع النهار" : "وضع القراءة الليلية"}
        </button>
      </div>

      {/* Reading surface: short moments */}
      <section className="space-y-3">
        {chapter.ar.map((p, i) => (
          <p
            key={i}
            className={
              nightRead
                ? "rounded-xl border border-[#2b2419] bg-[#17130d] text-amber-100/95 p-4 leading-loose border-r-4 border-r-amber-400/70"
                : "card p-4 leading-loose border-r-4 border-r-amber-500/60"
            }
            style={{ fontSize: fs }}
          >
            {paragraphs[i]}
          </p>
        ))}
      </section>

      {/* Completion */}
      <section className="card p-4 text-center">
        {done ? (
          <div>
            <p className="font-black text-emerald-500">✅ أنهيت هذا الفصل</p>
            {justDone && (
              <div className="mt-2 text-sm space-y-1">
                {justDone.points && <p className="text-amber-500 font-bold">+10 نقاط 🎉</p>}
                {justDone.badges.map((b) => (
                  <p key={b} className="font-bold text-amber-500">🏅 شارة جديدة انفتحت ليك!</p>
                ))}
              </div>
            )}
            <p className="text-xs text-[var(--text-dim)] mt-2">التحديات اختيارية تمامًا — تقدر تكمل الرحلة بدونها</p>
          </div>
        ) : (
          <button onClick={finish} className="btn btn-primary w-full md:w-auto px-8">
            ✅ أنهيت الفصل — سجّل تقدمي
          </button>
        )}
      </section>

      {ENRICHMENT[chapter.id] && (
        <section className="card p-4">
          <p className="text-xs font-bold mb-2">📌 ملخص الفصل</p>
          <ul className="space-y-1.5 mb-4">
            {ENRICHMENT[chapter.id].summary.map((s, i) => (
              <li key={i} className="text-sm leading-relaxed flex gap-2"><span className="text-[var(--accent)]">•</span><span>{s}</span></li>
            ))}
          </ul>
          <p className="text-xs font-bold mb-2 text-amber-600 dark:text-amber-400">⭐ نقاط الامتحان</p>
          <ul className="space-y-1.5">
            {ENRICHMENT[chapter.id].examPoints.map((s, i) => (
              <li key={i} className="text-sm leading-relaxed flex gap-2"><span>✔️</span><span>{s}</span></li>
            ))}
          </ul>
        </section>
      )}

      {CHALLENGES[chapter.id] && <AlAyyamChallenge chapterId={chapter.id} challenge={CHALLENGES[chapter.id]} />}

      {/* Prev / Next */}
      <nav className="flex justify-between gap-3 text-sm">
        {prev ? (
          <Link href={`/stories/${story.id}/${prev.id}`} className="card p-3 flex-1 hover:border-[var(--accent)] transition">
            <span className="text-xs text-[var(--text-dim)]">الفصل السابق</span>
            <p className="font-bold">→ {prev.title}</p>
          </Link>
        ) : <span className="flex-1" />}
        {next ? (
          <Link href={`/stories/${story.id}/${next.id}`} className="card p-3 flex-1 text-left hover:border-[var(--accent)] transition">
            <span className="text-xs text-[var(--text-dim)]">الفصل التالي</span>
            <p className="font-bold">{next.title} ⬅</p>
          </Link>
        ) : (
          <Link href={`/stories/${story.id}`} className="card p-3 flex-1 text-left hover:border-[var(--accent)] transition">
            <span className="text-xs text-[var(--text-dim)]">النهاية</span>
            <p className="font-bold">ارجع لخريطة الرحلة 🗺️</p>
          </Link>
        )}
      </nav>
    </div>
  );
}
