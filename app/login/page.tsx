"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSupabase, supabaseConfigured } from "@/lib/supabase/client";
import PasswordInput from "@/components/PasswordInput";
import { friendlyAuthError, passwordProblem, signOutAndClear } from "@/lib/account";

export default function LoginPage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [displayName, setDisplayName] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [banned, setBanned] = useState(false);
  const configured = supabaseConfigured();

  useEffect(() => {
    const sb = getSupabase();
    if (!sb) {
      Promise.resolve().then(() => setReady(true));
      return;
    }
    sb.auth.getUser().then(async ({ data }) => {
      const u = data.user;
      if (u) {
        const name =
          (u.user_metadata?.display_name as string | undefined) ||
          u.email?.split("@")[0] ||
          "صديقنا";
        // make sure a profile row exists (roles/admin/ban live there)
        const { data: profile } = await sb
          .from("profiles")
          .upsert({ id: u.id, display_name: name, email: u.email ?? null }, { onConflict: "id" })
          .select("role,banned")
          .single();
        if (profile?.banned) {
          await sb.auth.signOut();
          setBanned(true);
          setReady(true);
          return;
        }
        setDisplayName(name);
        setIsAdmin(profile?.role === "admin");
      }
      setReady(true);
    });
  }, []);

  if (!ready)
    return (
      <div className="card p-6 text-center max-w-md mx-auto mt-8 animate-pulse">
        <div className="text-4xl mb-2">👤</div>
        <p className="text-sm text-[var(--text-dim)]">بنجهّز حسابك...</p>
      </div>
    );

  if (banned) {
    return (
      <div className="card p-6 text-center max-w-md mx-auto mt-8">
        <div className="text-4xl mb-2">🚫</div>
        <h1 className="text-xl font-black mb-1">حسابك محظور</h1>
        <p className="text-sm text-[var(--text-dim)]">
          الحساب ده اتوقف من إدارة المنصة ومش هتقدر تسجّل دخول. لو تعتقد إن ده غلط، كلم إدارة هذاكر معاك.
        </p>
      </div>
    );
  }

  if (displayName) {
    return (
      <div className="card p-6 text-center max-w-md mx-auto mt-8">
        <div className="text-4xl mb-2">👋</div>
        <h1 className="text-xl font-black mb-1">أهلًا {displayName}!</h1>
        <p className="text-sm text-[var(--text-dim)] mb-4">
          ملفاتك ودرجاتك ومفضلاتك متزامنة بحسابك — متاحة من أي جهاز
        </p>
        <a href="/profile" className="btn btn-primary w-full mb-2 block">⚙️ ملفي الشخصي</a>
        {isAdmin && (
          <a href="/admin" className="btn btn-primary w-full mb-2 block">🛡️ لوحة المدير</a>
        )}
        <button
          onClick={async () => {
            await signOutAndClear();
            router.refresh();
            setDisplayName(null);
          }}
          className="btn btn-ghost w-full"
        >
          تسجيل خروج
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto mt-8">
      <div className="card p-6">
        <h1 className="text-xl font-black mb-1 text-center">👤 حسابك على هذاكر معاك</h1>
        <p className="text-sm text-[var(--text-dim)] text-center mb-5">
          حساب واحد ليك ولأصحابك: مكتبة الملفات، ودرجاتك ومفضلاتك متزامنة على كل أجهزتك
        </p>
        {configured ? <EmailAuth /> : (
          <p className="text-xs text-[var(--text-dim)] text-center">
            تسجيل الدخول هيتفعّل أول ما توصّل بيانات Supabase بالمشروع.
          </p>
        )}
      </div>
    </div>
  );
}

function EmailAuth() {
  const [mode, setMode] = useState<"in" | "up" | "forgot" | "sent">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [name, setName] = useState("");
  const [msg, setMsg] = useState<{ t: string; ok: boolean } | null>(null);
  const [busy, setBusy] = useState(false);
  const inputCls = "w-full card p-3 bg-[var(--card)] outline-none focus:border-[var(--accent)] text-sm";
  const say = (t: string, ok = false) => setMsg({ t, ok });
  const go = (m: typeof mode) => { setMode(m); setMsg(null); };
  const validEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

  async function signIn(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    const sb = getSupabase();
    if (!sb) return;
    if (!validEmail(email.trim())) return say("اكتب إيميل صحيح");
    if (!password) return say("اكتب الباسورد");
    setBusy(true);
    setMsg(null);
    try {
      const { error } = await sb.auth.signInWithPassword({ email: email.trim(), password });
      if (error) { say(friendlyAuthError(error.message)); setBusy(false); return; }
      say("تم تسجيل الدخول ✅ ثانية واحدة...", true);
      window.location.href = "/";
    } catch {
      say(friendlyAuthError("network"));
      setBusy(false);
    }
  }

  async function signUp(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    const sb = getSupabase();
    if (!sb) return;
    const display = name.trim();
    if (display.length < 2) return say("اكتب اسمك (حرفين على الأقل) عشان نرحّب بيك صح 🙂");
    if (!validEmail(email.trim())) return say("اكتب إيميل صحيح");
    const pp = passwordProblem(password);
    if (pp) return say(pp);
    if (password !== confirm) return say("الباسوردين مش متطابقين");
    setBusy(true);
    setMsg(null);
    try {
      const { data, error } = await sb.auth.signUp({
        email: email.trim(),
        password,
        options: { data: { display_name: display }, emailRedirectTo: `${window.location.origin}/login` },
      });
      if (error) { say(friendlyAuthError(error.message)); return; }
      // Supabase returns a user with no identities (and no error) when the email is already registered
      if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
        say("الإيميل ده عليه حساب بالفعل. سجّل دخول أو استعمل «نسيت الباسورد».");
        return;
      }
      if (data.session) { window.location.href = "/"; return; } // confirmation disabled: already signed in
      setMode("sent");
      say("بعتنالك إيميل تأكيد 📬 افتحه ودوس على اللينك. لو مش لاقيه بص على السبام", true);
    } catch {
      say(friendlyAuthError("network"));
    } finally {
      setBusy(false);
    }
  }

  async function resend() {
    if (busy) return;
    const sb = getSupabase();
    if (!sb) return;
    setBusy(true);
    const { error } = await sb.auth.resend({ type: "signup", email: email.trim() });
    say(error ? friendlyAuthError(error.message) : "اتبعت إيميل التأكيد تاني 📬 استنى دقيقة وبص على الإيميل (والسبام)", !error);
    setBusy(false);
  }

  async function forgot(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    const sb = getSupabase();
    if (!sb) return;
    if (!validEmail(email.trim())) return say("اكتب إيميلك الصحيح الأول عشان نبعثلك لينك الاستعادة");
    setBusy(true);
    const { error } = await sb.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/reset` });
    say(error ? friendlyAuthError(error.message) : "لو الإيميل ده عليه حساب، بعتنا لينك الاستعادة 📬 افتحه واختار باسورد جديدة", !error);
    setBusy(false);
  }

  const tab = (m: "in" | "up", label: string) => (
    <button
      type="button"
      onClick={() => go(m)}
      className={`flex-1 py-2 rounded-lg text-sm font-bold ${mode === m ? "bg-[var(--accent)] text-black" : "text-[var(--text-dim)]"}`}
    >
      {label}
    </button>
  );

  return (
    <div className="space-y-3">
      {(mode === "in" || mode === "up") && (
        <div className="flex gap-1 p-1 card">{tab("in", "تسجيل دخول")}{tab("up", "حساب جديد")}</div>
      )}

      {mode === "in" && (
        <form onSubmit={signIn} className="space-y-3" noValidate>
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" autoComplete="email" placeholder="الإيميل" dir="ltr" className={`${inputCls} text-right`} />
          <PasswordInput value={password} onChange={setPassword} placeholder="الباسورد" autoComplete="current-password" />
          <button type="submit" disabled={busy} className="btn btn-primary w-full disabled:opacity-40">
            {busy ? "ثانية واحدة..." : "دخول 🚀"}
          </button>
          <button type="button" onClick={() => go("forgot")} className="text-xs text-[var(--text-dim)] w-full text-center">نسيت الباسورد؟</button>
        </form>
      )}

      {mode === "up" && (
        <form onSubmit={signUp} className="space-y-3" noValidate>
          <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="اسمك أو اسم الشهرة 😎" className={inputCls} />
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" autoComplete="email" placeholder="الإيميل" dir="ltr" className={`${inputCls} text-right`} />
          <PasswordInput value={password} onChange={setPassword} placeholder="الباسورد (٨ حروف على الأقل)" autoComplete="new-password" />
          <PasswordInput value={confirm} onChange={setConfirm} placeholder="أكّد الباسورد" autoComplete="new-password" />
          <button type="submit" disabled={busy} className="btn btn-primary w-full disabled:opacity-40">
            {busy ? "ثانية واحدة..." : "إنشاء الحساب 🚀"}
          </button>
        </form>
      )}

      {mode === "sent" && (
        <>
          <div className="card p-3 bg-[var(--card)] text-sm text-center leading-relaxed">
            📬 الإيميل اتبعت على <span dir="ltr">{email}</span>
            <br />
            افتحه ودوس على لينك التأكيد. مفيش كود، اللينك هو اللي بيفعّل الحساب.
          </div>
          <div className="flex justify-between text-xs">
            <button onClick={resend} disabled={busy} className="text-[var(--accent)] disabled:opacity-40">ابعت الإيميل تاني</button>
            <button onClick={() => go("in")} className="text-[var(--text-dim)]">رجوع لتسجيل الدخول</button>
          </div>
        </>
      )}

      {mode === "forgot" && (
        <form onSubmit={forgot} className="space-y-3" noValidate>
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" autoComplete="email" placeholder="الإيميل" dir="ltr" className={`${inputCls} text-right`} />
          <button type="submit" disabled={busy} className="btn btn-primary w-full disabled:opacity-40">
            {busy ? "ثانية واحدة..." : "ابعت لينك الاستعادة 📬"}
          </button>
          <button type="button" onClick={() => go("in")} className="text-xs text-[var(--accent)] w-full text-center">رجوع لتسجيل الدخول</button>
        </form>
      )}

      {msg && (
        <p role="status" className={`text-xs text-center leading-relaxed ${msg.ok ? "text-[var(--accent)]" : "text-red-400"}`}>{msg.t}</p>
      )}
    </div>
  );
}
