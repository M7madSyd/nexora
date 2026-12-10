import { NextResponse } from "next/server";
import { getLesson } from "@/lib/content";
import { getServerSupabase, getServerUser } from "@/lib/supabase/server";
import { TTS_VOICE, TtsError, synthesize } from "@/lib/ai/tts";
import { explainCacheKey, lessonMaterial } from "@/lib/ai/lesson-context";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const BUCKET = "lesson-audio";

/**
 * صوت الشرح. النص بياخده السيرفر من كاش الشرح بتاع الدرس، مش من المتصفح،
 * عشان الراوت مايتحولش لوسيلة تحويل أي نص لصوت لأي حد. وأول مرة الدرس بيتحول
 * لصوت بيتحفظ الملف في Supabase Storage، وبعدها بيترجع نفس الملف على طول.
 */
export async function POST(req: Request) {
  let body: { subjectId?: unknown; lessonId?: unknown };
  try {
    body = (await req.json()) as { subjectId?: unknown; lessonId?: unknown };
  } catch {
    return NextResponse.json({ ok: false, reason: "bad_request" }, { status: 400 });
  }
  const subjectId = typeof body.subjectId === "string" ? body.subjectId : "";
  const lessonId = typeof body.lessonId === "string" ? body.lessonId : "";
  const lesson = getLesson(subjectId, lessonId);
  if (!lesson) return NextResponse.json({ ok: false, reason: "not_found" }, { status: 404 });

  const sb = await getServerSupabase();
  const user = await getServerUser();
  if (!sb || !user) return NextResponse.json({ ok: false, reason: "anon" }, { status: 401 });

  const material = lessonMaterial(subjectId, lesson);
  if (!material) return NextResponse.json({ ok: false, reason: "no_content" }, { status: 422 });
  const lessonKey = explainCacheKey(subjectId, lessonId, material.text);
  const hit = await sb.from("ai_explain_cache").select("text").eq("lesson_key", lessonKey).maybeSingle();
  const text = (hit.data as { text?: string } | null)?.text ?? "";
  if (!text.trim()) {
    return NextResponse.json({ ok: false, reason: "no_explanation" }, { status: 409 });
  }

  const path = `${lessonKey.replace(":", "/").replace("@", "-")}.mp3`;
  const bucket = sb.storage.from(BUCKET);
  const { data: existing } = await bucket.download(path);
  const publicUrl = bucket.getPublicUrl(path).data.publicUrl;
  if (existing) {
    return NextResponse.json({ ok: true, url: publicUrl, voice: TTS_VOICE, cached: true });
  }

  let mp3: Buffer;
  try {
    mp3 = await synthesize(text);
  } catch (err) {
    // الكود بس، من غير نص الشرح ولا أي سر — بيساعد في تشخيص فشل الصوت
    const code = err instanceof TtsError ? err.code : "unknown";
    return NextResponse.json({ ok: false, reason: "tts", code }, { status: 502 });
  }

  const up = await bucket.upload(path, mp3, { contentType: "audio/mpeg", upsert: true });
  if (up.error) {
    // الصوت اتولد فعلًا؛ مش هنضيّع الطالب عشان الكاش فشل. بنرجعه ونحاول نحفظه تاني المرة.
    return NextResponse.json({ ok: true, url: null, voice: TTS_VOICE, cached: false, audio: mp3.toString("base64") });
  }
  return NextResponse.json({ ok: true, url: publicUrl, voice: TTS_VOICE, cached: false });
}
