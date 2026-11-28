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

type Member = {
  id: string;
  display_name: string;
  email: string | null;
  role: string;
  banned: boolean;
  created_at: string;
};

type Announcement = { id: string; body: string; created_at: string };

export default function AdminPage() {
  const [state, setState] = useState<"loading" | "anon" | "denied" | "ok">("loading");
  const [myId, setMyId] = useState("");
  const [docs, setDocs] = useState<Doc[]>([]);
  const [members, setMembers] = useState<Member[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [newAnnouncement, setNewAnnouncement] = useState("");
  const [confirmBan, setConfirmBan] = useState<string | null>(null);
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
      setMyId(data.user.id);
      const [{ data: docsData }, { data: membersData }, { data: annData }] = await Promise.all([
        sb.from("documents").select("id,title,subject,kind,storage_path,owner,created_at").order("created_at", { ascending: false }),
        sb.from("profiles").select("id,display_name,email,role,banned,created_at").order("created_at", { ascending: false }),
        sb.from("announcements").select("id,body,created_at").order("created_at", { ascending: false }).limit(10),
      ]);
      setDocs((docsData as Doc[]) ?? []);
      setMembers((membersData as Member[]) ?? []);
      setAnnouncements((annData as Announcement[]) ?? []);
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

  async function setBanned(m: Member, banned: boolean) {
    const sb = getSupabase();
    if (!sb) return;
    const { error } = await sb.from("profiles").update({ banned }).eq("id", m.id);
    if (error) {
      setMsg(`العملية فشلت: ${error.message}`);
      return;
    }
    setMembers((prev) => prev.map((x) => (x.id === m.id ? { ...x, banned } : x)));
    setConfirmBan(null);
    setMsg(banned ? `اتحظر: ${m.display_name} — مش هيقدر يسجّل دخول تاني` : `اتفك الحظر عن: ${m.display_name}`);
  }

  async function publishAnnouncement() {
    const sb = getSupabase();
    const body = newAnnouncement.trim();
    if (!sb || !body) return;
    const { data, error } = await sb
      .from("announcements")
      .insert({ body, created_by: myId })
      .select("id,body,created_at")
      .single();
    if (error) {
      setMsg(`النشر فشل: ${error.message}`);
      return;
    }
    setAnnouncements((prev) => [data as Announcement, ...prev]);
    setNewAnnouncement("");
    setMsg("اتنشر الإعلان ✅ هيظهر لكل الأعضاء المسجلين");
  }

  async function removeAnnouncement(a: Announcement) {
    const sb = getSupabase();
    if (!sb) return;
    const { error } = await sb.from("announcements").delete().eq("id", a.id);
    if (error) {
      setMsg(`المسح فشل: ${error.message}`);
      return;
    }
    setAnnouncements((prev) => prev.filter((x) => x.id !== a.id));
    setMsg("اتمسح الإعلان");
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
      <p className="text-[var(--text-dim)] text-sm mb-5">إدارة مكتبة الملفات والأعضاء والإعلانات</p>

      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="card p-4 text-center">
          <p className="text-2xl font-black grad-text">{members.length}</p>
          <p className="text-xs text-[var(--text-dim)]">عضو مسجل</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-2xl font-black grad-text">{docs.length}</p>
          <p className="text-xs text-[var(--text-dim)]">ملف في المكتبة</p>
        </div>
      </div>

      <h2 className="font-black mb-2">📢 إعلان عام لكل الأعضاء</h2>
      <div className="card p-4 mb-6 space-y-3">
        <textarea
          value={newAnnouncement}
          onChange={(e) => setNewAnnouncement(e.target.value)}
          placeholder="اكتب رسالة تظهر لكل المسجلين في المنصة..."
          rows={3}
          className="w-full card p-3 bg-[var(--card)] outline-none focus:border-[var(--accent)] text-sm"
        />
        <button onClick={publishAnnouncement} disabled={!newAnnouncement.trim()} className="btn btn-primary w-full disabled:opacity-40">
          انشر الإعلان 📢
        </button>
        {announcements.map((a) => (
          <div key={a.id} className="flex items-start gap-2 border-t border-[var(--border)] pt-2">
            <p className="flex-1 text-sm whitespace-pre-line">{a.body}</p>
            <span className="text-[10px] text-[var(--text-dim)]">{new Date(a.created_at).toLocaleDateString("ar-EG")}</span>
            <button onClick={() => removeAnnouncement(a)} className="chip hover:border-red-400">🗑️</button>
          </div>
        ))}
      </div>

      <h2 className="font-black mb-2">👥 الأعضاء ({members.length})</h2>
      <div className="space-y-2 mb-6">
        {members.map((m) => (
          <div key={m.id} className="card p-3">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{m.banned ? "🚫" : "👤"}</span>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-sm">
                  {m.display_name}
                  {m.role === "admin" && <span className="text-xs text-[var(--accent)]"> • مدير</span>}
                  {m.banned && <span className="text-xs text-red-400"> • محظور</span>}
                </p>
                <p className="text-xs text-[var(--text-dim)]" dir="ltr" style={{ textAlign: "end" }}>
                  {m.email ?? "—"}
                </p>
              </div>
              {m.id !== myId && m.role !== "admin" && (
                <button
                  onClick={() => setConfirmBan(confirmBan === m.id ? null : `${m.id}:${m.banned ? "unban" : "ban"}`)}
                  className={`chip ${m.banned ? "hover:border-[var(--good)]" : "hover:border-red-400"}`}
                >
                  {m.banned ? "✅ فك الحظر" : "🚫 حظر"}
                </button>
              )}
            </div>
            {confirmBan === `${m.id}:ban` && (
              <div className="mt-2 p-3 rounded-xl bg-[rgba(248,113,113,.08)] border border-red-400 text-sm">
                <p className="mb-2">متأكد إنك عايز تحظر <b>{m.display_name}</b>؟ مش هيقدر يسجّل دخول للمنصة تاني لحد ما تفك الحظر.</p>
                <div className="flex gap-2">
                  <button onClick={() => setBanned(m, true)} className="btn btn-primary flex-1 !bg-red-500">نعم، احظره 🚫</button>
                  <button onClick={() => setConfirmBan(null)} className="btn btn-ghost flex-1">إلغاء</button>
                </div>
              </div>
            )}
            {confirmBan === `${m.id}:unban` && (
              <div className="mt-2 p-3 rounded-xl bg-[rgba(52,211,153,.1)] border border-[var(--good)] text-sm">
                <p className="mb-2">فك الحظر عن <b>{m.display_name}</b>؟ هيقدر يسجّل دخول عادي من تاني.</p>
                <div className="flex gap-2">
                  <button onClick={() => setBanned(m, false)} className="btn btn-primary flex-1">نعم، فك الحظر ✅</button>
                  <button onClick={() => setConfirmBan(null)} className="btn btn-ghost flex-1">إلغاء</button>
                </div>
              </div>
            )}
          </div>
        ))}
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
