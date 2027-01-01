"use client";

// تيزر المنصة (30 ثانية) على الرئيسية: مشغّل طولي 9:16، تحميل مؤجّل لما يقرب
// من الشاشة، تشغيل تلقائي بدون صوت + loop، وزرارين للتحكم (تشغيل/إيقاف، صوت).
// الفيديو والبوستر مستضافين جوه المشروع في public/videos.

import { useEffect, useRef, useState } from "react";
import Icon from "@/components/Icon";

const SRC = "/videos/teaser-30s.mp4";
const POSTER = "/videos/teaser-30s.jpg";

function PlayIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5.5v13l11-6.5z" />
    </svg>
  );
}

function PauseIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect x="7" y="5" width="3.5" height="14" rx="1" />
      <rect x="13.5" y="5" width="3.5" height="14" rx="1" />
    </svg>
  );
}

function SoundOnIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 5 6.5 9H3v6h3.5L11 19z" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7" />
      <path d="M18.5 6a9 9 0 0 1 0 12" />
    </svg>
  );
}

function SoundOffIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 5 6.5 9H3v6h3.5L11 19z" />
      <path d="m16 9 5 6M21 9l-5 6" />
    </svg>
  );
}

export default function HomeTeaser() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  // مفيش تحميل للفيديو غير لما يقرب من الشاشة (lazy)
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldLoad(true);
          io.disconnect();
        }
      },
      { rootMargin: "100px 0px", threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // تشغيل تلقائي بدون صوت (المتصفحات بتسمح بيه)، وبنسيب الحركة لو المستخدم طالب تقليلها
  useEffect(() => {
    const el = videoRef.current;
    if (!el || !shouldLoad) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (reduce) return;
    el.muted = true;
    const p = el.play();
    if (p && typeof p.catch === "function") p.catch(() => {});
  }, [shouldLoad]);

  function togglePlay() {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      const p = el.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    } else {
      el.pause();
    }
  }

  function toggleSound() {
    const el = videoRef.current;
    if (!el) return;
    const nextMuted = !muted;
    el.muted = nextMuted;
    setMuted(nextMuted);
    if (!nextMuted && el.paused) {
      const p = el.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    }
  }

  return (
    <section className="card p-4 md:p-5 mb-6" aria-label="تيزر المنصة">
      <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6 md:max-w-[720px] md:mx-auto">
        <div className="mx-auto md:mx-0 w-[180px] sm:w-[200px] md:w-[240px] shrink-0">
          <div className="relative rounded-xl overflow-hidden bg-black aspect-[9/16]">
            <video
              ref={videoRef}
              className="w-full h-full object-cover cursor-pointer"
              poster={POSTER}
              src={shouldLoad ? SRC : undefined}
              playsInline
              loop
              muted={muted}
              preload="none"
              onClick={togglePlay}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              aria-label="فيديو تعريفي عن منصة هذاكر معاك"
            />
          </div>
        </div>

        <div className="flex-1 text-center md:text-right">
          <h2 className="font-black text-lg mb-1 flex items-center justify-center md:justify-start gap-2">
            <Icon name="play" size={20} /> المنصة في 30 ثانية
          </h2>
          <p className="text-sm text-[var(--text-dim)] mb-3 leading-relaxed">
            جولة سريعة في المنصة: الدروس، الامتحانات بأسلوب الوزارة، المعامل التفاعلية، والحكايات الصوتية.
          </p>
          <div className="flex items-center justify-center md:justify-start gap-2">
            <button
              type="button"
              onClick={togglePlay}
              className="btn btn-primary inline-flex items-center gap-2"
              aria-label={playing ? "إيقاف الفيديو" : "تشغيل الفيديو"}
            >
              {playing ? <PauseIcon /> : <PlayIcon />}
              {playing ? "إيقاف" : "تشغيل"}
            </button>
            <button
              type="button"
              onClick={toggleSound}
              className="btn btn-ghost inline-flex items-center gap-2"
              aria-label={muted ? "تشغيل الصوت" : "كتم الصوت"}
            >
              {muted ? <SoundOffIcon /> : <SoundOnIcon />}
              {muted ? "الصوت" : "كتم"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
