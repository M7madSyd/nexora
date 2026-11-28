"use client";

import { useEffect, useRef, useState } from "react";
import Link from "@/components/HardLink";
import type { Story } from "@/lib/content/stories";
import { STATIONS } from "@/lib/content/al-ayyam-quest";
import Scene from "./scenes";
import {
  AyyamProgress,
  BADGES,
  completionPct,
  firstIncomplete,
  getProgress,
} from "@/lib/al-ayyam/progress";

const EMPTY: AyyamProgress = { completed: [], lastChapter: null, points: 0, badges: [], challenges: {} };

export default function AlAyyamQuest({ story }: { story: Story }) {
  const [progress, setProgress] = useState<AyyamProgress>(EMPTY);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    setProgress(getProgress());
    setReady(true);
  }, []);

  const chapterIds = story.chapters.map((c) => c.id);
  const pct = ready ? completionPct(chapterIds, progress) : 0;
  const resumeId = firstIncomplete(chapterIds, progress);
  const resumeChapter = story.chapters.find((c) => c.id === resumeId) ?? story.chapters[0];
  const started = progress.completed.length > 0;

  function toggleIntro() {
    if (!audioRef.current) {
      audioRef.current = new Audio("/audio/stories/al-ayyam/intro-ar.mp3");
      audioRef.current.onended = () => setPlaying(false);
    }
    const a = audioRef.current;
    if (playing) {
      a.pause();
      setPlaying(false);
    } else {
      a.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  }

  return (
    <div dir="rtl" className="space-y-6">
      {/* ===== Cinematic opening ===== */}
      <section className="relative overflow-hidden rounded-2xl border border-[#b3874f]/40 shadow-lg">
        <div className="absolute inset-0">
          <Scene scene="village" className="w-full h-full" title="قرية مصرية قديمة عند الشروق" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-l from-black/70 via-black/40 to-black/10" />
        <div className="relative p-6 md:p-10 text-white">
          <p className="text-sm md:text-base text-amber-200/90 font-bold mb-1">قصة مقررة — اللغة العربية، الصف الثالث الثانوي</p>
          <h1 className="text-3xl md:text-5xl font-black leading-tight drop-shadow">الأيام — طه حسين</h1>
          <p className="mt-2 max-w-xl text-sm md:text-base text-white/85 leading-relaxed">
            عميد الأدب العربي يروي سيرته الذاتية بنفسه: من سياج القصب في القرية إلى مجالس الأزهر..
            رحلة تفاعلية بالصوت والمشاهد والتحديات.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link
              href={`/stories/${story.id}/${resumeChapter.id}`}
              className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 font-black text-amber-950 shadow hover:bg-amber-300 transition"
            >
              {started ? "⛵ أكمل الرحلة" : "🚀 ابدأ الرحلة"}
            </Link>
            <button
              onClick={toggleIntro}
              className="inline-flex items-center gap-2 rounded-xl border border-white/40 bg-white/10 px-4 py-3 font-bold text-white backdrop-blur hover:bg-white/20 transition"
            >
              {playing ? "⏸ إيقاف المقدمة" : "🎙️ اسمع المقدمة"}
            </button>
          </div>

          {started && (
            <p className="mt-3 text-xs text-amber-100/90">
              المحطة التالية: {resumeChapter.title}
              {progress.lastChapter && !progress.completed.includes(progress.lastChapter) && " — استئناف من آخر نقطة"}
            </p>
          )}

          {/* Progress */}
          <div className="mt-5 max-w-md">
            <div className="flex justify-between text-xs font-bold text-white/90 mb-1">
              <span>تقدمك في الرحلة</span>
              <span>{pct}%</span>
            </div>
            <div className="h-2.5 rounded-full bg-white/20 overflow-hidden">
              <div className="h-full rounded-full bg-gradient-to-l from-amber-300 to-orange-400 transition-all duration-700" style={{ width: `${pct}%` }} />
            </div>
            <div className="mt-2 flex items-center gap-4 text-xs text-white/80">
              <span>⭐ {progress.points} نقطة</span>
              <span>🏅 {progress.badges.length} من {BADGES.length} شارات</span>
              <span>📖 {progress.completed.length} من {story.chapters.length} فصلًا</span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Journey map ===== */}
      <section>
        <div className="flex items-end justify-between mb-3">
          <div>
            <h2 className="text-xl font-black">🗺️ خريطة الرحلة</h2>
            <p className="text-xs text-[var(--text-dim)]">من القرية إلى الأزهر — كل المحطات مفتوحة، ادخل أي فصل في أي وقت</p>
          </div>
          <Link href="/stories" className="text-xs text-[var(--text-dim)] hover:text-[var(--text)]">→ كل الحكايات</Link>
        </div>

        <Link href="/stories/al-ayyam/review" className="card p-3 mb-4 flex items-center gap-2 hover:border-[var(--accent)] transition">
          <span className="text-lg">📖</span>
          <div className="flex-1">
            <p className="font-bold text-sm">مراجعة ليلة الامتحان</p>
            <p className="text-[11px] text-[var(--text-dim)]">ملخص ونقاط امتحان كل فصل في صفحة واحدة</p>
          </div>
          <span className="text-[var(--text-dim)]">⬅</span>
        </Link>

        <ol className="relative space-y-4 before:absolute before:inset-y-2 before:right-[27px] before:w-0.5 before:border-r-2 before:border-dashed before:border-[var(--border)]">
          {story.chapters.map((c, i) => {
            const st = STATIONS.find((s) => s.chapterId === c.id);
            const done = ready && progress.completed.includes(c.id);
            const isNext = ready && !done && c.id === resumeId;
            const inner = (
              <div className={`flex items-center gap-3 rounded-2xl border p-3 transition ${
                done
                  ? "border-amber-500/50 bg-amber-500/5"
                  : isNext
                  ? "border-[var(--accent)] bg-[var(--card)] shadow-md"
                  : "border-[var(--border)] bg-[var(--card)] hover:border-[var(--accent)]"
              }`}>
                <span className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border font-black text-sm ${
                  done ? "bg-amber-400 border-amber-500 text-amber-950" : isNext ? "bg-[var(--accent)] border-[var(--accent)] text-[#07101f]" : "bg-[var(--bg-soft)] border-[var(--border)] text-[var(--text-dim)]"
                }`}>
                  {done ? "✓" : i + 1}
                </span>
                <div className="h-14 w-20 shrink-0 overflow-hidden rounded-lg border border-[var(--border)]">
                  <Scene scene={st?.scene ?? "village"} className="w-full h-full" title={st?.place} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-sm truncate">{c.title}</p>
                  <p className="text-xs text-[var(--text-dim)] truncate">{st?.short}</p>
                  <p className="text-[11px] text-[var(--text-dim)] mt-0.5">📍 {st?.place}</p>
                </div>
                <span className="text-lg shrink-0">{done ? "✅" : isNext ? "⬅️" : "📖"}</span>
              </div>
            );
            return (
              <li key={c.id} className="relative">
                <Link href={`/stories/${story.id}/${c.id}`} className="block">{inner}</Link>
              </li>
            );
          })}
        </ol>
      </section>

      {/* ===== Badges ===== */}
      <section>
        <h2 className="text-xl font-black mb-1">🏅 شارات الرحلة</h2>
        <p className="text-xs text-[var(--text-dim)] mb-3">مفيش حاجة مقفولة: كل الفصول والتحديات والمراجعة متاحة من أول مرة — الشارات بتتكسب لوحدها كل ما تقرأ أكتر.</p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {BADGES.map((b) => {
            const earned = ready && progress.badges.includes(b.id);
            return (
              <div key={b.id} className={`rounded-2xl border p-3 text-center transition ${earned ? "border-amber-500/60 bg-amber-500/10" : "border-[var(--border)] bg-[var(--card)]"}`}>
                <p className={`text-2xl ${earned ? "" : "grayscale opacity-60"}`}>{b.icon}</p>
                {!earned && <p className="text-[10px] text-[var(--text-dim)] mt-0.5">لم تكسبها بعد</p>}
                <p className="font-bold text-sm mt-1">{b.title}</p>
                <p className="text-[11px] text-[var(--text-dim)] mt-0.5">{b.desc}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
