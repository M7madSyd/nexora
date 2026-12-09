"use client";

import { getSupabase } from "./supabase/client";

export type AppealStatus = "pending" | "regraded" | "closed";

export type Appeal = {
  id: string;
  user_id: string;
  quiz_id: string;
  attempt_at: string | null;
  question_id: string;
  question_text: string;
  essay_text: string;
  ai_grade: number | null;
  ai_max: number | null;
  ai_reason: string | null;
  ai_model: string | null;
  status: AppealStatus;
  final_mark: number | null;
  admin_note: string | null;
  reviewed_at: string | null;
  created_at: string;
};

export const APPEAL_STATUS_LABEL: Record<AppealStatus, string> = {
  pending: "قيد المراجعة",
  regraded: "اتعدّلت الدرجة",
  closed: "اتقفلت",
};

/** The student's own appeals for one paper (shown on the result screen). */
export async function myAppeals(quizId: string): Promise<Appeal[]> {
  const sb = getSupabase();
  if (!sb) return [];
  const { data, error } = await sb
    .from("appeals")
    .select("*")
    .eq("quiz_id", quizId)
    .order("created_at", { ascending: false });
  if (error || !data) return [];
  return data as Appeal[];
}

/** Pending queue for the reviewer. RLS only returns rows to an admin. */
export async function pendingAppeals(): Promise<{ ok: boolean; rows: Appeal[]; error?: string }> {
  const sb = getSupabase();
  if (!sb) return { ok: false, rows: [], error: "no client" };
  const { data, error } = await sb
    .from("appeals")
    .select("*")
    .eq("status", "pending")
    .order("created_at", { ascending: true });
  if (error) return { ok: false, rows: [], error: error.message };
  return { ok: true, rows: (data ?? []) as Appeal[] };
}

export async function regradeAppeal(
  id: string,
  finalMark: number,
  note: string,
  status: AppealStatus = "regraded"
): Promise<{ ok: boolean; error?: string }> {
  const sb = getSupabase();
  if (!sb) return { ok: false, error: "no client" };
  const { data: auth } = await sb.auth.getUser();
  const { error } = await sb
    .from("appeals")
    .update({
      final_mark: finalMark,
      admin_note: note || null,
      status,
      reviewed_by: auth?.user?.id ?? null,
      reviewed_at: new Date().toISOString(),
    })
    .eq("id", id);
  if (error) return { ok: false, error: error.message };
  return { ok: true };
}
