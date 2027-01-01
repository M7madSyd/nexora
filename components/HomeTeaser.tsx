"use client";

// تيزر المنصة (30 ثانية) على الرئيسية: مشغّل طولي 9:16، تحميل مؤجّل لما يقرب
// من الشاشة، تشغيل تلقائي بدون صوت + loop، وزرارين للتحكم (تشغيل/إيقاف، صوت).
// الفيديو والبوستر مستضافين جوه المشروع في public/videos.

import { useEffect, useRef, useState } from "react";
import Icon from "@/components/Icon";

const SRC = "/videos/teaser-30s.mp4";
const POSTER = "/videos/teaser-30s.jpg";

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
      { rootMargin: "400px 0px" }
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
    <section className="card p-4 mb-6 flex flex-col md:flex-row md:items-center gap-4" aria-label="تيزر المنصة">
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
        <p className="text-xs text-[var(--text-dim)] mb-3 leading-relaxed">
          جولة سريعة في المنصة: الدروس، الامتحانات بأسلوب الوزارة، المعامل التفاعلية، والحكايات الصوتية.
        </p>
        <div className="flex items-center justify-center md:justify-start gap-2">
          <button type="button" onClick={togglePlay} className="btn btn-primary" aria-label={playing ? "إيقاف الفيديو" : "تشغيل الفيديو"}>
            {playing ? "إيقاف" : "تشغيل"}
          </button>
          <button type="button" onClick={toggleSound} className="btn btn-ghost" aria-label={muted ? "تشغيل الصوت" : "كتم الصوت"}>
            {muted ? "🔊 الصوت" : "🔇 كتم"}
          </button>
        </div>
      </div>
    </section>
  );
}
