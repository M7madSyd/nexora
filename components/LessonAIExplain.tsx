"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Inline } from "./MathText";
import { aiReasonText } from "@/lib/ai/messages";

type Reply = {
  ok?: boolean;
  text?: string;
  stub?: boolean;
  left?: number | null;
  reason?: string;
  cap?: number;
  lesson?: string;
  source?: "lesson" | "chapter";
};

type VoiceState = "idle" | "loading" | "speaking" | "unavailable" | "unsupported";

/** ثانية صمت: بتفتح عنصر الصوت جوه ضغطة المستخدم قبل ما الملف الحقيقي يوصل. */
const SILENT_AUDIO =
  "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAgD4AAAB9AAACABAAZGF0YQAAAAA=";

/**
 * «اشرحلي الدرس» — asks the server for a simplified explanation of this lesson.
 * The label under the answer is part of the deal: the student must know this is
 * the AI's wording, not the book's.
 *
 * الصوت: بنجيب ملف mp3 بصوت عربي طبيعي من السيرفر (Edge neural TTS، بيتحفظ لكل
 * درس مرة واحدة). ولو السيرفر وقع، بنرجع لصوت الجهاز المدمج، وبنقول للطالب
 * أنهي واحد اشتغل بدل ما ندّعي.
 */
export default function LessonAIExplain({ subjectId, lessonId }: { subjectId: string; lessonId: string }) {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");
  // الحصة اليومية بتتعرض قبل الضغط، مش بعد ما الشرح يخلص
  const [quota, setQuota] = useState<{ left: number; cap: number } | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [reply, setReply] = useState<Reply | null>(null);
  const [voice, setVoice] = useState<VoiceState>("idle");
  const [voiceMode, setVoiceMode] = useState<"neural" | "browser" | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioUrlRef = useRef<string | null>(null);
  const audioPromiseRef = useRef<Promise<string | null> | null>(null);
  const arVoiceRef = useRef<SpeechSynthesisVoice | null>(null);

  const pickArabicVoice = useCallback(() => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    const voices = window.speechSynthesis.getVoices();
    arVoiceRef.current =
      voices.find((v) => /^ar([-_]|$)/i.test(v.lang)) ??
      voices.find((v) => /arabic|عربي/i.test(v.name)) ??
      null;
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    pickArabicVoice();
    const onChange = () => pickArabicVoice();
    window.speechSynthesis.addEventListener?.("voiceschanged", onChange);
    return () => {
      window.speechSynthesis.removeEventListener?.("voiceschanged", onChange);
      window.speechSynthesis.cancel();
    };
  }, [pickArabicVoice]);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      if (typeof window !== "undefined") window.speechSynthesis?.cancel();
    };
  }, []);

  // الحصة المتبقية قبل أي ضغط — لو السيرفر مش عارف، منعرضش رقم مخمّن
  useEffect(() => {
    let alive = true;
    fetch("/api/ai/explain")
      .then((r) => r.json())
      .then((d: { left?: number | null; cap?: number | null }) => {
        if (!alive) return;
        if (typeof d?.left === "number") setQuota({ left: d.left, cap: Number(d.cap ?? 0) });
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  // عدّاد ثواني أثناء التجهيز بدل سبينر ساكت
  useEffect(() => {
    if (status !== "loading") {
      setElapsed(0);
      return;
    }
    const t0 = Date.now();
    const id = setInterval(() => setElapsed(Math.floor((Date.now() - t0) / 1000)), 1000);
    return () => clearInterval(id);
  }, [status]);

  async function ask() {
    stop();
    setStatus("loading");
    setReply(null);
    try {
      const res = await fetch("/api/ai/explain", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ subjectId, lessonId }),
      });
      const data = (await res.json()) as Reply;
      if (!res.ok || !data.ok) {
        setReply(data);
        setStatus("err");
        return;
      }
      setReply(data);
      setStatus("ok");
      if (typeof data.left === "number") setQuota((q) => ({ left: data.left as number, cap: q?.cap ?? 0 }));
    } catch {
      setReply({ reason: "network" });
      setStatus("err");
    }
  }

  function stop() {
    audioRef.current?.pause();
    audioRef.current = null;
    if (typeof window !== "undefined") window.speechSynthesis?.cancel();
    setVoice("idle");
  }

  /** الرجوع لصوت الجهاز لو السيرفر ما جابش الملف. */
  function browserSpeak(text: string) {
    if (typeof window === "undefined" || !window.speechSynthesis || typeof SpeechSynthesisUtterance === "undefined") {
      setVoice("unsupported");
      return;
    }
    pickArabicVoice();
    const ar = arVoiceRef.current;
    if (!ar) {
      setVoice("unavailable");
      return;
    }
    const clean = text.replace(/\$+/g, " ").replace(/[*_#`>|]/g, " ").replace(/\s+/g, " ").trim();
    const u = new SpeechSynthesisUtterance(clean);
    u.voice = ar;
    u.lang = ar.lang;
    u.rate = 0.95;
    u.onend = () => setVoice("idle");
    u.onerror = () => setVoice("idle");
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
    setVoiceMode("browser");
    setVoice("speaking");
  }

  /** ملف الصوت بيتجاب مرة واحدة، وبيتبعت طلب تجهيزه أول ما الشرح يظهر. */
  const ensureAudio = useCallback((): Promise<string | null> => {
    if (audioUrlRef.current) return Promise.resolve(audioUrlRef.current);
    // طلب واحد بس في نفس الوقت: الضغطة بتستنى التجهيز اللي شغال بدل ما تطلب تاني
    if (audioPromiseRef.current) return audioPromiseRef.current;
    const run = (async () => {
      try {
        const res = await fetch("/api/ai/speak", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ subjectId, lessonId }),
        });
        const data = (await res.json()) as { ok?: boolean; url?: string | null; audio?: string };
        const src = data?.ok ? data.url || (data.audio ? `data:audio/mpeg;base64,${data.audio}` : null) : null;
        if (src) audioUrlRef.current = src;
        return src;
      } catch {
        return null;
      } finally {
        audioPromiseRef.current = null;
      }
    })();
    audioPromiseRef.current = run;
    return run;
  }, [subjectId, lessonId]);

  // أول ما الشرح يظهر: نجهّز الصوت في الخلفية، عشان أول ضغطة تشتغل على طول
  useEffect(() => {
    if (status !== "ok" || !reply?.text) return;
    audioUrlRef.current = null;
    audioPromiseRef.current = null;
    void ensureAudio();
  }, [status, reply?.text, ensureAudio]);

  /** التشغيل نفسه: بيتنادى في الضغطة مباشرة من غير أي انتظار، عشان المتصفح
   *  يعتبره تفاعل مستخدم ويسمح بالصوت من أول مرة. */
  function startAudio(src: string, text: string) {
    const a = new Audio(src);
    a.onended = () => setVoice("idle");
    a.onerror = () => browserSpeak(text);
    audioRef.current = a;
    setVoiceMode("neural");
    setVoice("speaking");
    const attempt = a.play();
    attempt?.catch?.(() => {
      // سياسة التشغيل في بعض المتصفحات بترفض أول نداء — محاولة تانية بعد لحظة
      setTimeout(() => {
        a.play()?.catch?.(() => browserSpeak(text));
      }, 350);
    });
  }

  async function play(text: string) {
    if (voice === "speaking" || voice === "loading") {
      stop();
      return;
    }
    const ready = audioUrlRef.current;
    if (ready) {
      startAudio(ready, text);
      return;
    }
    // الصوت لسه بيتجهز: بنفتح عنصر صوت ساكت جوه الضغطة نفسها، وبعدها بنبدّل
    // مصدره للملف الحقيقي. كده المتصفح بيسمح بالتشغيل حتى لو الملف اتأخر،
    // وأول ضغطة بتشتغل دايمًا.
    const a = new Audio(SILENT_AUDIO);
    audioRef.current = a;
    void a.play().catch(() => {});
    setVoice("loading");
    const src = await ensureAudio();
    if (!src) {
      browserSpeak(text);
      return;
    }
    a.onended = () => setVoice("idle");
    a.onerror = () => browserSpeak(text);
    a.src = src;
    setVoiceMode("neural");
    setVoice("speaking");
    a.play()?.catch?.(() => {
      setTimeout(() => a.play()?.catch?.(() => browserSpeak(text)), 350);
    });
  }

  return (
    <div className="mt-3">
      <button
        onClick={ask}
        disabled={status === "loading"}
        className="btn btn-ghost w-full inline-flex items-center justify-center gap-2 disabled:opacity-60"
      >
        <span aria-hidden>✨</span>
        {status === "loading"
          ? `بنجهز الشرح… ${elapsed} ث`
          : status === "ok"
            ? "اطلب شرح تاني"
            : "اشرحلي الدرس"}
      </button>

      {status === "loading" && (
        <p className="text-[11px] text-[var(--text-dim)] mt-2 text-center">
          الشرح بياخد عادة من ٢٠ لـ٤٥ ثانية — سيب الصفحة مفتوحة وهو بيجهز.
        </p>
      )}

      {status !== "loading" && quota && (
        <p className="text-[11px] text-[var(--text-dim)] mt-2 text-center">
          {quota.left > 0
            ? `فاضل لك ${quota.left}${quota.cap ? ` من ${quota.cap}` : ""} شرح النهاردة`
            : "خلصت شرحك النهاردة — الحصة بتتجدد بكرة الصبح."}
        </p>
      )}

      {status === "err" && (
        <div className="card p-4 mt-3 text-sm">
          {reply?.reason === "no_content" ? (
            <p className="text-[var(--text-dim)]">
              الدرس «{reply.lesson ?? "ده"}» لسه مفيش له ملخص مكتوب على المنصة، ومفيش محتوى لبابه كمان،
              فمفيش مادة أمينة الشرح الذكي يبني عليها. عشان كده مبنخمّنش. الدرس نفسه وأسئلته شغالين عادي.
            </p>
          ) : (
            <p className="text-[var(--text-dim)]">{aiReasonText(reply?.reason, reply?.cap)}</p>
          )}
        </div>
      )}

      {status === "ok" && reply?.text && (
        <div className="card p-4 mt-3 text-sm">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="chip text-[11px]">✨ شرح بالذكاء الاصطناعي</span>
            <span className="chip text-[11px]">مش من الكتاب المدرسي</span>
            {reply.stub && <span className="chip text-[11px]">نسخة تجريبية</span>}
            {typeof reply.left === "number" && (
              <span className="text-[11px] text-[var(--text-dim)]">فاضل لك {reply.left} النهاردة</span>
            )}
          </div>

          <button
            onClick={() => play(reply.text ?? "")}
            aria-pressed={voice === "speaking"}
            disabled={voice === "loading"}
            className="btn btn-ghost w-full inline-flex items-center justify-center gap-2 mb-2 disabled:opacity-60"
          >
            <span aria-hidden>{voice === "speaking" ? "⏹" : "🔊"}</span>
            {voice === "loading"
              ? "بنجهز الصوت…"
              : voice === "speaking"
                ? "وقّف الشرح الصوتي"
                : "اسمع الشرح بصوت عربي"}
          </button>
          {voice === "speaking" && voiceMode && (
            <p className="text-[11px] text-[var(--text-dim)] mb-3">
              {voiceMode === "neural" ? "بيتقرا بصوت عربي طبيعي." : "بيتقرا بصوت الجهاز."}
            </p>
          )}

          {(voice === "unavailable" || voice === "unsupported") && (
            <p className="text-[11px] text-[var(--text-dim)] mb-3">
              {voice === "unsupported"
                ? "المتصفح ده مش بيدعم تشغيل الصوت. الشرح مكتوب تحت وتقدر تقراه."
                : "الصوت مش اتشغل على الجهاز ده. الشرح مكتوب تحت عادي، وجرّب تاني بعد شوية."}
            </p>
          )}

          <div className="space-y-2 leading-loose">
            {reply.text.split("\n").filter((l) => l.trim()).map((line, i) => (
              <p key={i}><Inline text={line} /></p>
            ))}
          </div>
          <p className="text-[11px] text-[var(--text-dim)] mt-3">
            {reply.source === "chapter"
              ? "الشرح ده مبني على محتوى الباب في المنصة، لأن الدرس ده لسه مفيش له ملخص مكتوب. لو حاجة اختلفت مع الكتاب، الكتاب هو المرجع."
              : "الشرح ده صياغة الذكاء الاصطناعي على نقط الدرس. لو حاجة اختلفت مع الكتاب، الكتاب هو المرجع."}
          </p>
        </div>
      )}
    </div>
  );
}
