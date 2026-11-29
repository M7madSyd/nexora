"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSupabase } from "@/lib/supabase/client";
import PasswordInput from "@/components/PasswordInput";
import { friendlyAuthError, passwordProblem } from "@/lib/account";

export default function ResetPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [msg, setMsg] = useState("");
  const [ready, setReady] = useState(false);
  const [sessionOk, setSessionOk] = useState(false);
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const sb = getSupabase();
    if (!sb) {
      Promise.resolve().then(() => setReady(true));
      return;
    }
    // The recovery link lands here with a token in the URL; supabase-js picks it up.
    sb.auth.getUser().then(({ data }) => {
      setSessionOk(Boolean(data.user));
      setReady(true);
    });
  }, []);

  async function save() {
    const sb = getSupabase();
    if (!sb) return;
    if (busy) return;
    const pp = passwordProblem(password);
    if (pp) {
      setMsg(pp);
      return;
    }
    if (password !== confirm) {
      setMsg("الباسوردين مش متطابقين");
      return;
    }
    setBusy(true);
    const { error } = await sb.auth.updateUser({ password });
    setBusy(false);
    if (error) {
      setMsg(friendlyAuthError(error.message));
    } else {
      setDone(true);
      setMsg("اتغيّرت ✅ هنحوّلك لتسجيل الدخول...");
      setTimeout(() => router.push("/login"), 2000);
    }
  }

  if (!ready) return null;

  return (
    <div className="max-w-md mx-auto mt-8">
      <div className="card p-6">
        <h1 className="text-xl font-black mb-1 text-center">🔑 كلمة مرور جديدة</h1>
        {!sessionOk ? (
          <p className="text-sm text-[var(--text-dim)] text-center">
            اللينك ده مش صالح أو خلصت مدته. اطلب لينك استعادة جديد من صفحة الدخول.
          </p>
        ) : (
          <div className="space-y-3 mt-4">
            <PasswordInput value={password} onChange={setPassword} placeholder="الباسورد الجديدة (٨ حروف على الأقل)" autoComplete="new-password" />
            <PasswordInput value={confirm} onChange={setConfirm} placeholder="أكّد الباسورد الجديدة" autoComplete="new-password" />
            <button onClick={save} disabled={done || busy} className="btn btn-primary w-full disabled:opacity-40">
              احفظ الباسورد الجديدة
            </button>
          </div>
        )}
        {msg && <p className="text-xs text-center text-[var(--text-dim)] mt-3 leading-relaxed">{msg}</p>}
      </div>
    </div>
  );
}
