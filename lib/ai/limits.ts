/**
 * Per-student and per-day caps on the free Workers AI tier.
 *
 * The counters live in Supabase (`supabase/ai_usage.sql`) and are moved only
 * through the take/refund functions, so two tabs cannot both spend the last
 * slot. Stub mode never spends a slot: there is no model call to pay for.
 */

import type { SupabaseClient } from "@supabase/supabase-js";

export type AiKind = "explain" | "grade";

const num = (raw: string | undefined, fallback: number) => {
  const n = Number(raw);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : fallback;
};

/** Per-student daily caps. Sized so the account-wide caps below last a class, not one user. */
export const CAPS: Record<AiKind, { user: number; day: number }> = {
  explain: { user: num(process.env.AI_EXPLAIN_USER_DAY, 5), day: num(process.env.AI_EXPLAIN_DAY, 50) },
  grade: { user: num(process.env.AI_GRADE_USER_DAY, 10), day: num(process.env.AI_GRADE_DAY, 150) },
};

export type TakeResult =
  | { ok: true; left: number }
  | { ok: false; reason: "anon" | "user" | "day" | "error"; cap?: number };

export async function takeSlot(sb: SupabaseClient, kind: AiKind): Promise<TakeResult> {
  const caps = CAPS[kind];
  try {
    const { data, error } = await sb.rpc("ai_usage_take", {
      p_kind: kind,
      p_user_cap: caps.user,
      p_day_cap: caps.day,
    });
    if (error) return { ok: false, reason: "error" };
    const row = data as { ok?: boolean; reason?: string; left?: number; cap?: number } | null;
    if (!row) return { ok: false, reason: "error" };
    if (row.ok) return { ok: true, left: Number(row.left ?? 0) };
    const reason = row.reason === "anon" || row.reason === "user" || row.reason === "day" ? row.reason : "error";
    return { ok: false, reason, cap: row.cap };
  } catch {
    return { ok: false, reason: "error" };
  }
}

/** Give the slot back when the model call failed after the slot was taken. */
export async function refundSlot(sb: SupabaseClient, kind: AiKind): Promise<void> {
  try {
    await sb.rpc("ai_usage_refund", { p_kind: kind });
  } catch {
    // A refund that fails only costs one slot; it must never break the request.
  }
}
