"use client";

import { useEffect, useState } from "react";
import { getSupabase } from "@/lib/supabase/client";

type Doc = {
  id: string;
  title: string;
  subject: string;
  kind: string;
  storage_path: string;
  owner: string | null;
  created_at: string;
};

export default function AdminPage() {
  const [state, setState] = useState<"loading" | "anon" | "denied" | "ok">("loading");
  const [docs, setDocs] = useState<Doc[]>([]);
  const [members, setMembers] = useState<number | null>(null);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const sb = getSupabase();
    if (!sb) {
      Promise.resolve().then(() => setState("anon"));
      return;
    }
    (async () => {
      const { data } = await sb.auth.getUser();
      if (!data.user) {
        setState("anon");
        return;
      }
      const { data: profile } = await sb
        .from("profiles")
        .select("role")
        .eq("id", data.user.id)
        .maybeSingle();
      if (profile?.role !== "admin") {
        setState("denied");
        return;
      }
      const [{ data: docsData }, { count }] = await Promise.all([
        sb.from("documents").select("id,title,subject,kind,storage_path,owner,created_at").order("created_at", { ascending: false }),
        sb.from("profiles").select("id", { count: "exact", head: true }),
      ]);
      setDocs((docsData as Doc[]) ?? []);
      setMembers(count ?? 0);
      setState("ok");
    })();
  }, []);

  async function removeDoc(doc: Doc) {
    const sb = getSupabase();
    if (!sb) return;
    const { error } = await sb.from("documents").delete().eq("id", doc.id);
    if (error) {
      setMsg(`المسح فشل: ${error.message}`);
      return;
    }
    await sb.storage.from("documents").remove([doc.storage_path]);
    setDocs((prev) => prev.filter((d) => d.id !== doc.id));
    setMsg(`اتمسح: ${doc.title}`);
  }

  if (state === "loading") return <p className="text-center text-[var(--text-dim)] py-10">بنتحقق من الصلاحيات...</p>;

  if (state === "anon") {
    return (
      <div className="card p-6 text-center max-w-md mx-auto mt-8">
        <h1 className="text-xl font-black mb-2">🛡️ لوحة المدير</h1>
        <p className="text-sm text-[var(--text-dim)]">سجّل دخولك الأول من صفحة «حسابي».</p>
      </div>
    );
  }

  if (state === "denied") {
    return (
      <div className="card p-6 text-center max-w-md mx-auto mt-8">
        <h1 className="text-xl font-black mb-2">🛡️ لوحة المدير</h1>
        <p className="text-sm text-[var(--text-dim)]">الصفحة دي للمدير بس — حسابك طالب.</p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-black mb-1">🛡️ لوحة المدير</h1>
      <p className="text-[var(--text-dim)] text-sm mb-5">إدارة مكتبة الملفات والأعضاء</p>

      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="card p-4 text-center">
          <p className="text-2xl font-black grad-text">{members ?? "…"}</p>
          <p className="text-xs text-[var(--text-dim)]">عضو مسجل</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-2xl font-black grad-text">{docs.length}</p>
          <p className="text-xs text-[var(--text-dim)]">ملف في المكتبة</p>
        </div>
      </div>

      <h2 className="font-black mb-2">📂 ملفات المكتبة</h2>
      <div className="space-y-2">
        {docs.length === 0 && <p className="text-center text-[var(--text-dim)] text-sm py-6">مفيش ملفات مرفوعة لسه.</p>}
        {docs.map((d) => (
          <div key={d.id} className="card p-3 flex items-center gap-3">
            <span className="text-2xl">📄</span>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-sm truncate">{d.title}</p>
              <p className="text-xs text-[var(--text-dim)]">
                {d.subject} • {d.kind} • {new Date(d.created_at).toLocaleDateString("ar-EG")}
              </p>
            </div>
            <button onClick={() => removeDoc(d)} className="chip hover:border-red-400">🗑️ مسح</button>
          </div>
        ))}
      </div>
      {msg && <p className="text-xs text-center text-[var(--text-dim)] mt-3">{msg}</p>}
    </div>
  );
}
