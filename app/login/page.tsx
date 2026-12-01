"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { getSupabase, supabaseConfigured } from "@/lib/supabase/client";
import AuthShell from "@/components/auth/AuthShell";
import AuthField from "@/components/auth/AuthField";
import { friendlyAuthError, passwordProblem, passwordStrength, safeNext, signOutAndClear, withTimeout } from "@/lib/account";

type Mode = "in" | "up" | "forgot" | "sent";
const validEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

export default function LoginPage() {
  return (
    <Suspense fallback={<Loading />}>
      <LoginInner />
    </Suspense>
  );
}

function Loading() {
  return (
    <div className="auth-shell" style={{ gridTemplateColumns: "1fr", maxWidth: "28rem" }}>
      <div className="auth-panel text-center" role="status" aria-live="polite">
        <div className="auth-spinner mx-auto mb-3" style={{ color: "var(--accent)" }} />
        <p className="text-sm text-[var(--text-dim)]">بنجهّز حسابك...</p>
      </div>
    </div>
  );
}

function LoginInner() {
  const router = useRouter();
  const params = useSearchParams();
  const next = safeNext(params.get("next"));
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
    let alive = true;
    // never spin forever: after 8s show the form regardless
    const guard = setTimeout(() => alive && setReady(true), 8000);
    withTimeout(sb.auth.getUser(), 8000)
      .then(async ({ data }) => {
        const u = data.user;
        if (u) {
          const name = (u.user_metadata?.display_name as string | undefined) || u.email?.split("@")[0] || "صديقنا";
          // make sure a profile row exists (roles/admin/ban live there)
          const { data: profile } = await sb
            .from("profiles")
            .upsert({ id: u.id, display_name: name, email: u.email ?? null }, { onConflict: "id" })
            .select("role,banned")
            .single();
          if (!alive) return;
          if (profile?.banned) {
            await sb.auth.signOut();
            setBanned(true);
            return;
          }
          setDisplayName(name);
          setIsAdmin(profile?.role === "admin");
        }
      })
      .catch(() => { /* fall through to the form */ })
      .finally(() => { clearTimeout(guard); if (alive) setReady(true); });
    return () => { alive = false; clearTimeout(guard); };
  }, []);

  if (!ready) return <Loading />;

  if (banned) {
    return (
      <AuthShell title="حسابك محظور" subtitle="الحساب ده اتوقف من إدارة المنصة ومش هتقدر تسجّل دخول. لو شايف إن ده غلط، كلّم إدارة هذاكر معاك." >
        <button type="button" className="auth-btn auth-btn-ghost" onClick={() => setBanned(false)}>رجوع</button>
      </AuthShell>
    );
  }

  if (displayName) {
    return (
      <AuthShell title={`أهلًا ${displayName}`} subtitle="ملفاتك ودرجاتك ومفضلاتك متزامنة بحسابك ومتاحة من أي جهاز.">
        <div className="space-y-3">
          {next !== "/" && <a href={next} className="auth-btn">كمّل لحيث كنت رايح</a>}
          <a href="/" className={next !== "/" ? "auth-btn auth-btn-ghost" : "auth-btn"}>ادخل على المنصة</a>
          <a href="/profile" className="auth-btn auth-btn-ghost">ملفي الشخصي</a>
          {isAdmin && <a href="/admin" className="auth-btn auth-btn-ghost">لوحة المدير</a>}
          <button
            type="button"
            className="auth-btn auth-btn-ghost"
            onClick={async () => {
              await signOutAndClear();
              router.refresh();
              setDisplayName(null);
            }}
          >
            تسجيل خروج
          </button>
        </div>
      </AuthShell>
    );
  }

  const heading: Record<Mode, [string, string]> = {
    in: ["تسجيل الدخول", "ادخل بإيميلك وكمّل من حيث وقفت."],
    up: ["إنشاء حساب جديد", "بياناتك قليلة: اسمك وإيميلك وباسورد. ومجانًا."],
    forgot: ["استعادة الحساب", "اكتب إيميلك وهنبعتلك لينك آمن تختار منه باسورد جديدة."],
    sent: ["اتبعتلك إيميل", "افتح الإيميل ودوس على اللينك عشان تفعّل حسابك."],
  };

  return <AuthPanels configured={configured} next={next} heading={heading} />;
}

function AuthPanels({ configured, next, heading }: { configured: boolean; next: string; heading: Record<Mode, [string, string]> }) {
  const [mode, setMode] = useState<Mode>("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [name, setName] = useState("");
  const [agree, setAgree] = useState(false);
  const [errs, setErrs] = useState<Record<string, string | null>>({});
  const [banner, setBanner] = useState<{ t: string; ok: boolean } | null>(null);
  const [busy, setBusy] = useState(false);
  const lock = useRef(false); // blocks double submits even before React re-renders
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const go = (m: Mode) => { setMode(m); setBanner(null); setErrs({}); };
  const setErr = (k: string, v: string | null) => setErrs((e) => ({ ...e, [k]: v }));
  const emailErr = (v: string) => (!v.trim() ? "اكتب الإيميل" : !validEmail(v.trim()) ? "الإيميل مكتوب غلط، مثال: name@gmail.com" : null);

  async function run(fn: () => Promise<void>) {
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    setBanner(null);
    try {
      await fn();
    } catch {
      setBanner({ t: friendlyAuthError("network") + " تأكد من النت وجرّب تاني.", ok: false });
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }

  function signIn(e: React.FormEvent) {
    e.preventDefault();
    const sb = getSupabase();
    if (!sb) return;
    const ee = emailErr(email);
    const pe = password ? null : "اكتب الباسورد";
    setErrs({ email: ee, password: pe });
    if (ee || pe) return;
    void run(async () => {
      const { error } = await withTimeout(sb.auth.signInWithPassword({ email: email.trim(), password }));
      if (error) {
        const m = error.message.toLowerCase();
        if (m.includes("not confirmed")) setBanner({ t: friendlyAuthError(error.message), ok: false });
        else if (m.includes("invalid login")) setBanner({ t: friendlyAuthError(error.message), ok: false });
        else setBanner({ t: friendlyAuthError(error.message), ok: false });
        return;
      }
      setBanner({ t: "تم تسجيل الدخول. ثانية واحدة...", ok: true });
      lock.current = true; // stay locked while navigating
      window.location.href = next;
    });
  }

  function signUp(e: React.FormEvent) {
    e.preventDefault();
    const sb = getSupabase();
    if (!sb) return;
    const display = name.trim();
    const ne = display.length < 2 ? "اكتب اسمك (حرفين على الأقل)" : null;
    const ee = emailErr(email);
    const pe = passwordProblem(password);
    const ce = password !== confirm ? "الباسوردين مش متطابقين" : null;
    const ae = agree ? null : "لازم توافق على الشروط وسياسة الخصوصية";
    setErrs({ name: ne, email: ee, password: pe, confirm: ce, agree: ae });
    if (ne || ee || pe || ce || ae) return;
    void run(async () => {
      const { data, error } = await withTimeout(
        sb.auth.signUp({
          email: email.trim(),
          password,
          options: { data: { display_name: display }, emailRedirectTo: `${window.location.origin}/login` },
        }),
      );
      if (error) { setBanner({ t: friendlyAuthError(error.message), ok: false }); return; }
      // Supabase returns a user with no identities (and no error) when the email is already registered
      if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
        setBanner({ t: "الإيميل ده عليه حساب بالفعل. سجّل دخول أو استعمل «نسيت الباسورد».", ok: false });
        return;
      }
      if (data.session) { lock.current = true; window.location.href = next; return; } // confirmation disabled: already signed in
      setMode("sent");
      setBanner({ t: "تم إنشاء الحساب. لو مش لاقي الإيميل بص على السبام.", ok: true });
      setCooldown(30);
    });
  }

  function resend() {
    const sb = getSupabase();
    if (!sb || cooldown > 0) return;
    void run(async () => {
      const { error } = await withTimeout(sb.auth.resend({ type: "signup", email: email.trim() }));
      setBanner({ t: error ? friendlyAuthError(error.message) : "اتبعت إيميل التأكيد تاني. استنى دقيقة وبص على الإيميل والسبام.", ok: !error });
      if (!error) setCooldown(30);
    });
  }

  function forgot(e: React.FormEvent) {
    e.preventDefault();
    const sb = getSupabase();
    if (!sb) return;
    const ee = emailErr(email);
    setErrs({ email: ee });
    if (ee) return;
    void run(async () => {
      const { error } = await withTimeout(sb.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/reset` }));
      setBanner({
        t: error ? friendlyAuthError(error.message) : "لو الإيميل ده عليه حساب، بعتنا لينك الاستعادة. افتحه واختار باسورد جديدة. بص على السبام لو اتأخر.",
        ok: !error,
      });
    });
  }

  const strength = passwordStrength(password);
  const [title, sub] = heading[mode];
  const spinner = <span className="auth-spinner" aria-hidden="true" />;

  return (
    <AuthShell title={title} subtitle={sub}>
      {!configured ? (
        <div className="auth-banner">تسجيل الدخول هيتفعّل أول ما يتوصّل المشروع بقاعدة البيانات.</div>
      ) : (
        <>
          {(mode === "in" || mode === "up") && (
            <div className="auth-tabs" role="tablist" aria-label="نوع العملية">
              <button type="button" role="tab" aria-selected={mode === "in"} className="auth-tab" onClick={() => go("in")}>تسجيل دخول</button>
              <button type="button" role="tab" aria-selected={mode === "up"} className="auth-tab" onClick={() => go("up")}>حساب جديد</button>
            </div>
          )}

          {banner && (
            <div role={banner.ok ? "status" : "alert"} aria-live="polite" className={`auth-banner ${banner.ok ? "auth-banner-ok" : "auth-banner-error"}`}>{banner.t}</div>
          )}

          {mode === "in" && (
            <form onSubmit={signIn} noValidate>
              <AuthField label="الإيميل" value={email} onChange={(v) => { setEmail(v); if (errs.email) setErr("email", null); }} onBlur={() => email && setErr("email", emailErr(email))} type="email" autoComplete="email" ltr placeholder="name@example.com" error={errs.email} disabled={busy} autoFocus />
              <AuthField label="الباسورد" value={password} onChange={(v) => { setPassword(v); if (errs.password) setErr("password", null); }} type="password" autoComplete="current-password" ltr error={errs.password} disabled={busy} />
              <button type="submit" disabled={busy} className="auth-btn">{busy ? <>{spinner} جاري الدخول</> : "دخول"}</button>
              <div className="auth-row">
                <button type="button" onClick={() => go("forgot")} className="auth-link">نسيت الباسورد؟</button>
                <button type="button" onClick={() => go("up")} className="auth-link auth-link-dim">معنديش حساب</button>
              </div>
            </form>
          )}

          {mode === "up" && (
            <form onSubmit={signUp} noValidate>
              <AuthField label="الاسم" value={name} onChange={(v) => { setName(v); if (errs.name) setErr("name", null); }} autoComplete="name" placeholder="اسمك أو اسم الشهرة" error={errs.name} disabled={busy} autoFocus />
              <AuthField label="الإيميل" value={email} onChange={(v) => { setEmail(v); if (errs.email) setErr("email", null); }} onBlur={() => email && setErr("email", emailErr(email))} type="email" autoComplete="email" ltr placeholder="name@example.com" error={errs.email} disabled={busy} />
              <AuthField label="الباسورد" value={password} onChange={(v) => { setPassword(v); if (errs.password) setErr("password", null); }} type="password" autoComplete="new-password" ltr hint="٨ حروف على الأقل" error={errs.password} disabled={busy} />
              {password && (
                <div className="auth-strength" data-level={strength} aria-hidden="true" style={{ marginTop: "-.5rem", marginBottom: "1rem" }}>
                  {[1, 2, 3].map((i) => <i key={i} data-on={strength >= i ? "1" : "0"} />)}
                </div>
              )}
              <AuthField label="تأكيد الباسورد" value={confirm} onChange={(v) => { setConfirm(v); if (errs.confirm) setErr("confirm", null); }} type="password" autoComplete="new-password" ltr error={errs.confirm} disabled={busy} />
              <label className="auth-check">
                <input type="checkbox" checked={agree} onChange={(e) => { setAgree(e.target.checked); if (errs.agree) setErr("agree", null); }} disabled={busy} aria-invalid={errs.agree ? true : undefined} />
                <span>
                  وافقت على <a href="/terms" target="_blank" rel="noopener">شروط الاستخدام</a> و<a href="/privacy" target="_blank" rel="noopener">سياسة الخصوصية</a>
                </span>
              </label>
              {errs.agree && <p role="alert" className="auth-error" style={{ marginTop: "-.5rem", marginBottom: "1rem" }}>{errs.agree}</p>}
              <button type="submit" disabled={busy} className="auth-btn">{busy ? <>{spinner} جاري إنشاء الحساب</> : "إنشاء الحساب"}</button>
              <div className="auth-row">
                <button type="button" onClick={() => go("in")} className="auth-link auth-link-dim">عندي حساب بالفعل</button>
              </div>
            </form>
          )}

          {mode === "sent" && (
            <div>
              <div className="auth-banner" dir="auto">الإيميل اتبعت على <span dir="ltr">{email}</span>. مفيش كود، اللينك هو اللي بيفعّل الحساب.</div>
              <button type="button" onClick={resend} disabled={busy || cooldown > 0} className="auth-btn auth-btn-ghost">
                {cooldown > 0 ? `ابعت الإيميل تاني بعد ${cooldown} ث` : "ابعت الإيميل تاني"}
              </button>
              <div className="auth-row">
                <button type="button" onClick={() => go("in")} className="auth-link auth-link-dim">رجوع لتسجيل الدخول</button>
              </div>
            </div>
          )}

          {mode === "forgot" && (
            <form onSubmit={forgot} noValidate>
              <AuthField label="الإيميل" value={email} onChange={(v) => { setEmail(v); if (errs.email) setErr("email", null); }} onBlur={() => email && setErr("email", emailErr(email))} type="email" autoComplete="email" ltr placeholder="name@example.com" error={errs.email} disabled={busy} autoFocus />
              <button type="submit" disabled={busy} className="auth-btn">{busy ? <>{spinner} جاري الإرسال</> : "ابعت لينك الاستعادة"}</button>
              <div className="auth-row">
                <button type="button" onClick={() => go("in")} className="auth-link auth-link-dim">رجوع لتسجيل الدخول</button>
              </div>
            </form>
          )}
        </>
      )}
    </AuthShell>
  );
}
