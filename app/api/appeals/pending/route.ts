import { NextResponse } from "next/server";
import { getServerSupabase, getServerUser } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

/** Pending appeals as JSON, for a reviewer or a scheduled check. Admin only (RLS enforces it). */
export async function GET() {
  const user = await getServerUser();
  if (!user) return NextResponse.json({ error: "not signed in" }, { status: 401 });
  const sb = await getServerSupabase();
  if (!sb) return NextResponse.json({ error: "supabase not configured" }, { status: 503 });

  const { data, error } = await sb
    .from("appeals")
    .select("id,quiz_id,question_id,question_text,essay_text,ai_grade,ai_max,ai_reason,status,created_at")
    .eq("status", "pending")
    .order("created_at", { ascending: true });

  if (error) return NextResponse.json({ error: error.message }, { status: 403 });
  const rows = data ?? [];
  return NextResponse.json({ count: rows.length, generatedAt: new Date().toISOString(), appeals: rows });
}
