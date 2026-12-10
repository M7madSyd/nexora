import { NextResponse } from "next/server";
import { getSubject, getLesson } from "@/lib/content";
import { getServerSupabase, getServerUser } from "@/lib/supabase/server";
import { aiMode, explainLesson } from "@/lib/ai/provider";
import { CAPS, refundSlot, takeSlot } from "@/lib/ai/limits";
import { explainCacheKey, lessonMaterial } from "@/lib/ai/lesson-context";

export const dynamic = "force-dynamic";

/**
 * «اشرحلي الدرس» — a simplified explanation of one lesson, built only from that
 * lesson's own review points. The lesson is looked up on the server, so the
 * browser cannot make us send an arbitrary prompt to the model.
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
  const subject = getSubject(subjectId);
  const lesson = subject ? getLesson(subjectId, lessonId) : null;
  if (!subject || !lesson) {
    return NextResponse.json({ ok: false, reason: "not_found" }, { status: 404 });
  }

  // المحتوى الحقيقي للدرس لازم يكون موجود قبل أي نداء للموديل، وإلا الشرح بيبقى
  // كلام عن «مفيش نقط» بدل شرح. الدرس الفاضي بياخد محتوى بابه من نفس المادة.
  const material = lessonMaterial(subjectId, lesson);
  if (!material) {
    return NextResponse.json(
      { ok: false, reason: "no_content", lesson: lesson.title },
      { status: 422 }
    );
  }

  const mode = aiMode();
  let sb = null;
  let left: number | null = null;
  const lessonKey = explainCacheKey(subjectId, lessonId, material.text);

  if (mode === "live") {
    sb = await getServerSupabase();
    const user = await getServerUser();
    if (!sb || !user) {
      return NextResponse.json({ ok: false, reason: "anon" }, { status: 401 });
    }
    // الشرح متولّد قبل كده لنفس الدرس؟ يترجع من الكاش من غير ما ياخد سْلوت من حد
    try {
      const hit = await sb.from("ai_explain_cache").select("text,model").eq("lesson_key", lessonKey).maybeSingle();
      const cached = hit.data as { text?: string; model?: string } | null;
      if (cached?.text) {
        return NextResponse.json({
        ok: true,
        text: cached.text,
        stub: false,
        cached: true,
        model: cached.model ?? null,
        left: null,
        source: material.source,
      });
      }
    } catch {
      // الكاش مش متاح (الجدول لسه مش موجود مثلًا) — نكمل عادي
    }
    const take = await takeSlot(sb, "explain");
    if (!take.ok) {
      if (take.reason === "error") {
        return NextResponse.json({ ok: false, reason: "limits" }, { status: 503 });
      }
      return NextResponse.json(
        { ok: false, reason: take.reason, cap: take.cap ?? CAPS.explain.user },
        { status: 429 }
      );
    }
    left = take.left;
  }

  try {
    const out = await explainLesson({ subject: subject.title, lesson: lesson.title, material: material.text });
    if (mode === "live" && sb && !out.stub) {
      try {
        await sb.from("ai_explain_cache").insert({
          lesson_key: lessonKey,
          subject_id: subjectId,
          lesson_id: lessonId,
          text: out.text,
          model: out.model,
        });
      } catch {
        // الشرح رجع للطالب؛ فشل الحفظ في الكاش مش خطأ يستاهل يظهر
      }
    }
    return NextResponse.json({
      ok: true,
      text: out.text,
      stub: out.stub,
      model: out.model,
      left,
      source: material.source,
    });
  } catch {
    // The slot was taken before the call; a failed call must not cost the student a slot.
    if (mode === "live" && sb) await refundSlot(sb, "explain");
    return NextResponse.json({ ok: false, reason: "ai" }, { status: 502 });
  }
}
