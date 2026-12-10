"use client";

import { getSupabase } from "./supabase/client";

async function getUserId(): Promise<string | null> {
  const sb = getSupabase();
  if (!sb) return null;
  try {
    const { data } = await sb.auth.getSession();
    return data.session?.user.id ?? null;
  } catch {
    return null;
  }
}

export type AnswerRow = {
  question_id: string;
  chosen_index: number | null;
  correct_index: number;
  is_correct: boolean;
  subject?: string | null;
  lesson?: string | null;
};

/**
 * بيسجّل المحاولة، وبعدين إجابات كل سؤال مربوطة بيها.
 * المحاولة والدرجة بيتسجلوا الأول عشان لو جدول الإجابات لسه مش موجود الدرجة متضيعش.
 */
export async function syncAttempt(
  quizId: string,
  score: number,
  total: number,
  answers: AnswerRow[] = []
): Promise<boolean> {
  const sb = getSupabase();
  const uid = await getUserId();
  if (!sb || !uid) return false;
  const ins = await sb
    .from("quiz_attempts")
    .insert({ user_id: uid, quiz_id: quizId, score, total })
    .select("id")
    .single();
  if (ins.error || !ins.data) return false;
  if (!answers.length) return true;
  const attemptId = (ins.data as { id: string }).id;
  const { error } = await sb
    .from("attempt_answers")
    .insert(answers.map((a) => ({ ...a, user_id: uid, attempt_id: attemptId })));
  return !error;
}

export type ServerAnswer = {
  question_id: string;
  chosen_index: number | null;
  correct_index: number;
  is_correct: boolean;
  subject: string | null;
  lesson: string | null;
  created_at: string;
  queued_at: string | null;
};

/** إجابات المستخدم المسجّل (الأحدث الأول) — null يعني مش مسجّل دخول أو مفيش اتصال */
export async function fetchAttemptAnswers(limit = 400): Promise<ServerAnswer[] | null> {
  const sb = getSupabase();
  const uid = await getUserId();
  if (!sb || !uid) return null;
  const { data, error } = await sb
    .from("attempt_answers")
    .select("question_id,chosen_index,correct_index,is_correct,subject,lesson,created_at,queued_at")
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error || !data) return null;
  return data as ServerAnswer[];
}

/** «اسألني على دول بعدين» — بيعلّم الإجابات دي إنها في طابور المراجعة */
export async function queueAnswersForReview(questionIds: string[]): Promise<boolean> {
  if (!questionIds.length) return true;
  const sb = getSupabase();
  const uid = await getUserId();
  if (!sb || !uid) return false;
  const { error } = await sb
    .from("attempt_answers")
    .update({ queued_at: new Date().toISOString() })
    .in("question_id", questionIds);
  return !error;
}

export type ServerAttempt = { quiz_id: string; score: number; total: number; created_at: string };

export async function fetchServerAttempts(): Promise<ServerAttempt[] | null> {
  const sb = getSupabase();
  const uid = await getUserId();
  if (!sb || !uid) return null;
  const { data, error } = await sb
    .from("quiz_attempts")
    .select("quiz_id,score,total,created_at")
    .order("created_at", { ascending: true });
  if (error || !data) return null;
  return data as ServerAttempt[];
}

export async function syncFavorite(lessonId: string, on: boolean): Promise<void> {
  const sb = getSupabase();
  const uid = await getUserId();
  if (!sb || !uid) return;
  if (on) {
    await sb.from("favorites").upsert({ user_id: uid, lesson_id: lessonId }, { onConflict: "user_id,lesson_id", ignoreDuplicates: true });
  } else {
    await sb.from("favorites").delete().eq("user_id", uid).eq("lesson_id", lessonId);
  }
}

export async function fetchServerFavorites(): Promise<string[] | null> {
  const sb = getSupabase();
  const uid = await getUserId();
  if (!sb || !uid) return null;
  const { data, error } = await sb.from("favorites").select("lesson_id");
  if (error || !data) return null;
  return (data as { lesson_id: string }[]).map((r) => r.lesson_id);
}

// ---- generic per-user data (progress, settings) stored in user_data(key,value) ----
export async function fetchUserData(): Promise<Record<string, unknown> | null> {
  const sb = getSupabase();
  const uid = await getUserId();
  if (!sb || !uid) return null;
  const { data, error } = await sb.from("user_data").select("key,value");
  if (error || !data) return null;
  const out: Record<string, unknown> = {};
  for (const r of data as { key: string; value: unknown }[]) out[r.key] = r.value;
  return out;
}

export async function pushUserData(key: string, value: unknown): Promise<boolean> {
  const sb = getSupabase();
  const uid = await getUserId();
  if (!sb || !uid) return false;
  const { error } = await sb
    .from("user_data")
    .upsert({ user_id: uid, key, value, updated_at: new Date().toISOString() }, { onConflict: "user_id,key" });
  return !error;
}
