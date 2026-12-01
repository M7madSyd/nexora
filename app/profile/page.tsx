"use client";

import { useEffect, useState } from "react";
import { getSupabase } from "@/lib/supabase/client";
import PasswordInput from "@/components/PasswordInput";
import { friendlyAuthError, passwordProblem, signOutAndClear } from "@/lib/account";
import Icon from "@/components/Icon";

export default function ProfilePage() {
  const [ready, setReady] = useState(false);
  const [email, setEmail] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [busy, setBusy] = useState("");
  const [msg, setMsg] = useState<{ t: string; ok: boolean } | null>(null);
  const [confirmDel, setConfirmDel] = useState(false);
  const [typed, setTyped] = useState("");
  const say = (t: string, ok = false) => setMsg({ t, ok });

  useEffect(() => {
    const sb = getSupabase();
    if (!sb) { Promise.resolve().then(() => setReady(true)); return; }
    sb.auth.getUser().then(({ data }) => {
      const u = data.user;
      if (u) {
        setEmail(u.email ?? "");
        setName((u.user_metadata?.display_name as string) || u.email?.split("@")[0] || "");
      }
      setReady(true);
    });
  }, []);

  async function saveName() {
    const sb = getSupabase();
    const n = name.trim();
    if (!sb || busy) return;
    if (n.length < 2) return say("الاسم لازم حرفين على الأقل");
    setBusy("name");
    const { data } = await sb.auth.getUser();
    const { error } = await sb.auth.updateUser({ data: { display_name: n } });
    if (!error && data.user) await sb.from("profiles").update({ display_name: n }).eq("id", data.user.id);
    say(error ? friendlyAuthError(error.message) : "اتحفظ الاسم ✅", !error);
    setBusy("");
  }

  async function savePassword() {
    const sb = getSupabase();
    if (!sb || busy) return;
    const p = passwordProblem(pw);
    if (p) return say(p);
    if (pw !== pw2) return say("الباسوردين مش متطابقين");
    setBusy("pw");
    const { error } = await sb.auth.updateUser({ password: pw });
    say(error ? friendlyAuthError(error.message) : "اتغيّرت الباسورد ✅", !error);
    if (!error) { setPw(""); setPw2(""); }
    setBusy("");
  }

  async function logout() {
    setBusy("out");
    await signOutAndClear();
    window.location.href = "/login";
  }

  async function deleteAccount() {
    const sb = getSupabase();
    if (!sb || busy) return;
    setBusy("del");
    // remove the user's uploaded library files first (the rows stay anonymous only if file removal fails)
    const { data: u } = await sb.auth.getUser();
    if (u.user) {
      const { data: docs } = await sb.from("documents").select("id,storage_path").eq("owner", u.user.id);
      if (docs && docs.length) {
        await sb.storage.from("documents").remove(docs.map((d: { storage_path: string }) => d.storage_path));
        await sb.from("documents").delete().eq("owner", u.user.id);
      }
    }
    const { error } = await sb.rpc("delete_my_account");
    if (error) { say("ما قدرناش نحذف الحساب. جرّب تاني أو كلّم الإدارة."); setBusy(""); return; }
    await signOutAndClear();
    window.location.href = "/login";
  }

  if (!ready) return null;
  if (!email)
    return (
      <div className="card p-6 text-center max-w-md mx-auto mt-8">
        <p className="text-sm mb-3">لازم تسجّل دخول الأول.</p>
        <a href="/login" className="btn btn-primary block">تسجيل الدخول</a>
      </div>
    );

  const inputCls = "w-full card p-3 bg-[var(--card)] outline-none focus:border-[var(--accent)] text-sm";
  return (
    <div className="max-w-md mx-auto mt-8 space-y-4">
      <div className="card p-6 space-y-3">
        <h1 className="text-xl font-black text-center"><Icon name="account" size={20} className="inline-block ml-1" /> ملفي الشخصي</h1>
        <p className="text-xs text-center text-[var(--text-dim)]" dir="ltr">{email}</p>
        <label className="text-xs text-[var(--text-dim)]">الاسم</label>
        <input value={name} onChange={(e) => setName(e.target.value)} className={inputCls} />
        <button onClick={saveName} disabled={!!busy} className="btn btn-primary w-full disabled:opacity-40">{busy === "name" ? "..." : "احفظ الاسم"}</button>
      </div>

      <div className="card p-6 space-y-3">
        <h2 className="font-black"><Icon name="lock" size={17} className="inline-block ml-1" /> تغيير الباسورد</h2>
        <PasswordInput value={pw} onChange={setPw} placeholder="الباسورد الجديدة (٨ حروف على الأقل)" autoComplete="new-password" />
        <PasswordInput value={pw2} onChange={setPw2} placeholder="أكّد الباسورد الجديدة" autoComplete="new-password" />
        <button onClick={savePassword} disabled={!!busy} className="btn btn-primary w-full disabled:opacity-40">{busy === "pw" ? "..." : "غيّر الباسورد"}</button>
      </div>

      <div className="card p-6 space-y-3">
        <button onClick={logout} disabled={!!busy} className="btn btn-ghost w-full disabled:opacity-40">تسجيل خروج</button>
      </div>

      <div className="card p-6 space-y-3 border border-red-500/40">
        <h2 className="font-black text-red-400">حذف الحساب</h2>
        <p className="text-xs text-[var(--text-dim)] leading-relaxed">
          هيتحذف حسابك وكل بياناتك نهائيًا: درجاتك ومفضلاتك وتقدّمك في القصص والإعدادات والملفات اللي رفعتها. مفيش رجوع.
        </p>
        {!confirmDel ? (
          <button onClick={() => setConfirmDel(true)} className="btn btn-ghost w-full text-red-400">عايز أحذف حسابي</button>
        ) : (
          <>
            <p className="text-xs">اكتب كلمة <b>احذف</b> للتأكيد:</p>
            <input value={typed} onChange={(e) => setTyped(e.target.value)} className={inputCls} />
            <button onClick={deleteAccount} disabled={typed.trim() !== "احذف" || !!busy} className="btn w-full bg-red-600 text-white disabled:opacity-40">
              {busy === "del" ? "بنحذف..." : "احذف حسابي نهائيًا"}
            </button>
            <button onClick={() => { setConfirmDel(false); setTyped(""); }} className="text-xs text-[var(--text-dim)] w-full text-center">إلغاء</button>
          </>
        )}
      </div>
      {msg && <p role="status" className={`text-xs text-center ${msg.ok ? "text-[var(--accent)]" : "text-red-400"}`}>{msg.t}</p>}
    </div>
  );
}
