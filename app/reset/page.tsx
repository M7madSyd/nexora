"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSupabase } from "@/lib/supabase/client";

export default function ResetPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [msg, setMsg] = useState("");
  const [ready, setReady] = useState(false);
  const [sessionOk, setSessionOk] = useState(false);
  const [done, setDone] = useState(false);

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
    if (password.length < 6) {
      setMsg("الباسورد لازم تكون ٦ حروف على الأقل");
      return;
    }
    if (password !== confirm) {
      setMsg("الباسوردين مش متطابقين");
      return;
    }
    const { error } = await sb.auth.updateUser({ password });
    if (error) {
      setMsg(`حصلت مشكلة: ${error.message}`);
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
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              placeholder="الباسورد الجديدة"
              dir="ltr"
              className="w-full card p-3 bg-[var(--card)] outline-none focus:border-[var(--accent)] text-sm text-right"
            />
            <input
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              type="password"
              placeholder="أكّد الباسورد الجديدة"
              dir="ltr"
              className="w-full card p-3 bg-[var(--card)] outline-none focus:border-[var(--accent)] text-sm text-right"
            />
            <button onClick={save} disabled={done} className="btn btn-primary w-full disabled:opacity-40">
              احفظ الباسورد الجديدة
            </button>
          </div>
        )}
        {msg && <p className="text-xs text-center text-[var(--text-dim)] mt-3 leading-relaxed">{msg}</p>}
      </div>
    </div>
  );
}
