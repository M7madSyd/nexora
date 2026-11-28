"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSupabase, supabaseConfigured } from "@/lib/supabase/client";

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
        {isAdmin && (
          <a href="/admin" className="btn btn-primary w-full mb-2 block">🛡️ لوحة المدير</a>
        )}
        <button
          onClick={async () => {
            const sb = getSupabase();
            if (sb) await sb.auth.signOut();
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
  const [mode, setMode] = useState<"in" | "up" | "forgot" | "code">("in");
  const [code, setCode] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  async function run(fn: () => Promise<{ error: { message: string } | null }>, ok: string) {
    setBusy(true);
    setMsg("");
    try {
      const { error } = await fn();
      setMsg(error ? `حصلت مشكلة: ${error.message}` : ok);
    } finally {
      setBusy(false);
    }
  }

  async function signIn() {
    const sb = getSupabase();
    if (!sb) return;
    await run(
      () => sb.auth.signInWithPassword({ email, password }),
      "تم تسجيل الدخول ✅ ثانية واحدة..."
    );
    const { data } = await sb.auth.getUser();
    if (data.user) window.location.reload();
  }

  async function signUp() {
    const sb = getSupabase();
    if (!sb) return;
    const display = name.trim();
    if (!display) {
      setMsg("اكتب اسمك الأول عشان نرحّب بيك صح 🙂");
      return;
    }
    setBusy(true);
    setMsg("");
    try {
      const { error } = await sb.auth.signUp({
        email,
        password,
        options: { data: { display_name: display } },
      });
      if (error) {
        setMsg(`حصلت مشكلة: ${error.message}`);
      } else {
        setMode("code");
        setMsg("بعتنالك إيميل تأكيد 📬 فيه كود من ٦ أرقام اكتبه هنا — أو دوس على اللينك اللي فيه وهيدخّلك على طول");
      }
    } finally {
      setBusy(false);
    }
  }

  async function verify() {
    const sb = getSupabase();
    if (!sb) return;
    const token = code.trim();
    if (token.length < 6) {
      setMsg("اكتب الكود من ٦ أرقام زي ما جالك على الإيميل");
      return;
    }
    await run(
      () => sb.auth.verifyOtp({ email: email.trim(), token, type: "signup" }),
      "تم تأكيد إيميلك ✅ أهلًا بيك في هذاكر معاك!"
    );
    const { data } = await sb.auth.getUser();
    if (data.user) window.location.reload();
  }

  async function resend() {
    const sb = getSupabase();
    if (!sb) return;
    await run(
      () => sb.auth.resend({ type: "signup", email: email.trim() }),
      "اتبعت كود جديد 📬 استنى دقيقة وبص على الإيميل (والسبام)"
    );
  }

  async function forgot() {
    const sb = getSupabase();
    if (!sb) return;
    if (!email.trim()) {
      setMsg("اكتب إيميلك الأول عشان نبعثلك لينك الاستعادة");
      return;
    }
    await run(
      () =>
        sb.auth.resetPasswordForEmail(email.trim(), {
          redirectTo: `${window.location.origin}/reset`,
        }),
      "بعتنالك لينك استعادة كلمة المرور على إيميلك 📬 افتحه وهتقدر تعمل باسورد جديدة"
    );
  }

  return (
    <div className="space-y-3">
      {mode === "up" && (
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="اسمك أو اسم الشهرة 😎"
          className="w-full card p-3 bg-[var(--card)] outline-none focus:border-[var(--accent)] text-sm"
        />
      )}
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        type="email"
        placeholder="الإيميل"
        dir="ltr"
        className="w-full card p-3 bg-[var(--card)] outline-none focus:border-[var(--accent)] text-sm text-right"
      />
      {mode !== "forgot" && mode !== "code" && (
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          placeholder="الباسورد (٦ حروف على الأقل)"
          dir="ltr"
          className="w-full card p-3 bg-[var(--card)] outline-none focus:border-[var(--accent)] text-sm text-right"
        />
      )}

      {mode === "in" && (
        <>
          <button onClick={signIn} disabled={busy} className="btn btn-primary w-full disabled:opacity-40">
            دخول 🚀
          </button>
          <div className="flex justify-between text-xs">
            <button onClick={() => { setMode("up"); setMsg(""); }} className="text-[var(--accent)]">
              اعمل حساب جديد
            </button>
            <button onClick={() => { setMode("forgot"); setMsg(""); }} className="text-[var(--text-dim)]">
              نسيت الباسورد؟
            </button>
          </div>
        </>
      )}
      {mode === "up" && (
        <>
          <button onClick={signUp} disabled={busy} className="btn btn-primary w-full disabled:opacity-40">
            إنشاء الحساب 🚀
          </button>
          <button onClick={() => { setMode("in"); setMsg(""); }} className="text-xs text-[var(--accent)] w-full text-center">
            عندك حساب؟ سجّل دخول
          </button>
        </>
      )}
      {mode === "code" && (
        <>
          <input
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/[^0-9]/g, "").slice(0, 6))}
            inputMode="numeric"
            placeholder="كود التأكيد (٦ أرقام)"
            dir="ltr"
            className="w-full card p-3 bg-[var(--card)] outline-none focus:border-[var(--accent)] text-lg text-center tracking-[0.5em]"
          />
          <button onClick={verify} disabled={busy} className="btn btn-primary w-full disabled:opacity-40">
            تأكيد الإيميل ✅
          </button>
          <div className="flex justify-between text-xs">
            <button onClick={resend} disabled={busy} className="text-[var(--accent)] disabled:opacity-40">
              ابعت الكود تاني
            </button>
            <button onClick={() => { setMode("in"); setMsg(""); }} className="text-[var(--text-dim)]">
              رجوع لتسجيل الدخول
            </button>
          </div>
        </>
      )}
      {mode === "forgot" && (
        <>
          <button onClick={forgot} disabled={busy} className="btn btn-primary w-full disabled:opacity-40">
            ابعت لينك الاستعادة 📬
          </button>
          <button onClick={() => { setMode("in"); setMsg(""); }} className="text-xs text-[var(--accent)] w-full text-center">
            رجوع لتسجيل الدخول
          </button>
        </>
      )}
      {msg && <p className="text-xs text-center text-[var(--text-dim)] leading-relaxed">{msg}</p>}
    </div>
  );
}
