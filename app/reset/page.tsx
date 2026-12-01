"use client";

import { useEffect, useRef, useState } from "react";
import { getSupabase } from "@/lib/supabase/client";
import AuthShell from "@/components/auth/AuthShell";
import AuthField from "@/components/auth/AuthField";
import { friendlyAuthError, passwordProblem, passwordStrength, withTimeout } from "@/lib/account";

export default function ResetPage() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errs, setErrs] = useState<{ password?: string | null; confirm?: string | null }>({});
  const [banner, setBanner] = useState<{ t: string; ok: boolean } | null>(null);
  const [ready, setReady] = useState(false);
  const [sessionOk, setSessionOk] = useState(false);
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const lock = useRef(false);

  useEffect(() => {
    const sb = getSupabase();
    if (!sb) {
      Promise.resolve().then(() => setReady(true));
      return;
    }
    let alive = true;
    const guard = setTimeout(() => alive && setReady(true), 8000); // never spin forever
    // The recovery link lands here with a token in the URL; supabase-js picks it up.
    withTimeout(sb.auth.getUser(), 8000)
      .then(({ data }) => alive && setSessionOk(Boolean(data.user)))
      .catch(() => { /* treated as an invalid link below */ })
      .finally(() => { clearTimeout(guard); if (alive) setReady(true); });
    return () => { alive = false; clearTimeout(guard); };
  }, []);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const sb = getSupabase();
    if (!sb || lock.current) return;
    const pe = passwordProblem(password);
    const ce = password !== confirm ? "الباسوردين مش متطابقين" : null;
    setErrs({ password: pe, confirm: ce });
    if (pe || ce) return;
    lock.current = true;
    setBusy(true);
    setBanner(null);
    try {
      const { error } = await withTimeout(sb.auth.updateUser({ password }));
      if (error) {
        setBanner({ t: friendlyAuthError(error.message), ok: false });
      } else {
        setDone(true);
        setBanner({ t: "تم تغيير الباسورد. هنحوّلك لتسجيل الدخول...", ok: true });
        setTimeout(() => { window.location.href = "/login"; }, 2000);
      }
    } catch {
      setBanner({ t: friendlyAuthError("network") + " تأكد من النت وجرّب تاني.", ok: false });
    } finally {
      if (!done) lock.current = false;
      setBusy(false);
    }
  }

  if (!ready) {
    return (
      <div className="auth-shell" style={{ gridTemplateColumns: "1fr", maxWidth: "28rem" }}>
        <div className="auth-panel text-center" role="status" aria-live="polite">
          <div className="auth-spinner mx-auto mb-3" style={{ color: "var(--accent)" }} />
          <p className="text-sm text-[var(--text-dim)]">بنتحقق من اللينك...</p>
        </div>
      </div>
    );
  }

  if (!sessionOk) {
    return (
      <AuthShell title="اللينك مش صالح" subtitle="اللينك ده مش صالح أو خلصت مدته. اطلب لينك استعادة جديد من صفحة الدخول.">
        <a href="/login" className="auth-btn">رجوع لصفحة الدخول</a>
      </AuthShell>
    );
  }

  const strength = passwordStrength(password);
  return (
    <AuthShell title="باسورد جديدة" subtitle="اختار باسورد جديدة لحسابك. ٨ حروف على الأقل.">
      {banner && (
        <div role={banner.ok ? "status" : "alert"} aria-live="polite" className={`auth-banner ${banner.ok ? "auth-banner-ok" : "auth-banner-error"}`}>{banner.t}</div>
      )}
      <form onSubmit={save} noValidate>
        <AuthField label="الباسورد الجديدة" value={password} onChange={(v) => { setPassword(v); setErrs((x) => ({ ...x, password: null })); }} type="password" autoComplete="new-password" ltr error={errs.password} disabled={busy || done} autoFocus />
        {password && (
          <div className="auth-strength" data-level={strength} aria-hidden="true" style={{ marginTop: "-.5rem", marginBottom: "1rem" }}>
            {[1, 2, 3].map((i) => <i key={i} data-on={strength >= i ? "1" : "0"} />)}
          </div>
        )}
        <AuthField label="تأكيد الباسورد" value={confirm} onChange={(v) => { setConfirm(v); setErrs((x) => ({ ...x, confirm: null })); }} type="password" autoComplete="new-password" ltr error={errs.confirm} disabled={busy || done} />
        <button type="submit" disabled={busy || done} className="auth-btn">{busy ? <><span className="auth-spinner" aria-hidden="true" /> جاري الحفظ</> : "احفظ الباسورد الجديدة"}</button>
      </form>
    </AuthShell>
  );
}
