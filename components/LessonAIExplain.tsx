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

/**
 * «اشرحلي الدرس» — asks the server for a simplified explanation of this lesson.
 * The label under the answer is part of the deal: the student must know this is
 * the AI's wording, not the book's. The speaker button reads the same text aloud
 * with the device's own Arabic voice (speech synthesis, no extra cost).
 */
export default function LessonAIExplain({ subjectId, lessonId }: { subjectId: string; lessonId: string }) {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [reply, setReply] = useState<Reply | null>(null);
  const [voice, setVoice] = useState<"idle" | "speaking" | "unsupported" | "unavailable">("idle");
  const voiceRef = useRef<SpeechSynthesisVoice | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  /** نختار صوت عربي من أصوات الجهاز؛ الأصوات بتتحمل بشكل غير متزامن. */
  const pickArabicVoice = useCallback(() => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    const voices = window.speechSynthesis.getVoices();
    voiceRef.current =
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
    } catch {
      setReply({ reason: "network" });
      setStatus("err");
    }
  }

  function stop() {
    if (typeof window !== "undefined" && window.speechSynthesis) window.speechSynthesis.cancel();
    utteranceRef.current = null;
    setVoice("idle");
  }

  function speak(text: string) {
    if (voice === "speaking") {
      stop();
      return;
    }
    if (typeof window === "undefined" || !window.speechSynthesis || typeof SpeechSynthesisUtterance === "undefined") {
      setVoice("unsupported");
      return;
    }
    pickArabicVoice();
    const ar = voiceRef.current;
    if (!ar) {
      setVoice("unavailable");
      return;
    }
    // النطق مايقراش علامات الرياضة: بنشيل رموز المعادلات والماركداون الأول
    const clean = text
      .replace(/\$+/g, " ")
      .replace(/[*_#`>|]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    const u = new SpeechSynthesisUtterance(clean);
    u.voice = ar;
    u.lang = ar.lang;
    u.rate = 0.95;
    u.onend = () => setVoice("idle");
    u.onerror = () => setVoice("idle");
    utteranceRef.current = u;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
    setVoice("speaking");
  }

  return (
    <div className="mt-3">
      <button
        onClick={ask}
        disabled={status === "loading"}
        className="btn btn-ghost w-full inline-flex items-center justify-center gap-2 disabled:opacity-60"
      >
        <span aria-hidden>✨</span>
        {status === "loading" ? "بنجهز الشرح…" : status === "ok" ? "اطلب شرح تاني" : "اشرحلي الدرس"}
      </button>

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
            onClick={() => speak(reply.text ?? "")}
            aria-pressed={voice === "speaking"}
            className="btn btn-ghost w-full inline-flex items-center justify-center gap-2 mb-3"
          >
            <span aria-hidden>{voice === "speaking" ? "⏹" : "🔊"}</span>
            {voice === "speaking" ? "وقّف الشرح الصوتي" : "اسمع الشرح بصوت عربي"}
          </button>

          {(voice === "unavailable" || voice === "unsupported") && (
            <p className="text-[11px] text-[var(--text-dim)] mb-3">
              {voice === "unsupported"
                ? "المتصفح ده مش بيدعم النطق الصوتي. الشرح مكتوب تحت وتقدر تقراه."
                : "مفيش صوت عربي متسطب على الجهاز ده. من إعدادات الجهاز (أو من إعدادات الصوت في المتصفح) نزّل صوت عربي، وبعدها الزرار هيشتغل — والشرح مكتوب تحت عادي."}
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
