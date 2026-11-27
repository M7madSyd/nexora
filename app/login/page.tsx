"use client";

import { useEffect, useState } from "react";
import { getUser, setUser } from "@/lib/local";
import { getSupabase, supabaseConfigured } from "@/lib/supabase/client";

export default function LoginPage() {
  const [user, setUserState] = useState<{ name: string } | null>(null);
  const [name, setName] = useState("");
  const [ready, setReady] = useState(false);
  const configured = supabaseConfigured();

  useEffect(() => {
    setUserState(getUser());
    setReady(true);
    const sb = getSupabase();
    if (sb) {
      sb.auth.getUser().then(({ data }) => {
        if (data.user?.email) setUserState({ name: data.user.email });
      });
    }
  }, []);

  if (!ready) return null;

  if (user) {
    return (
      <div className="card p-6 text-center max-w-md mx-auto mt-8">
        <div className="text-4xl mb-2">👋</div>
        <h1 className="text-xl font-black mb-1">أهلًا {user.name}!</h1>
        <p className="text-sm text-[var(--text-dim)] mb-4">درجاتك ومفضلتك محفوظة على الجهاز ده{configured ? " وحسابك متزامن" : ""}</p>
        <button
          onClick={async () => {
            const sb = getSupabase();
            if (sb) await sb.auth.signOut();
            setUser(null);
            setUserState(null);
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
        <p className="text-sm text-[var(--text-dim)] text-center mb-5">سجّل اسمك عشان نحفظ درجاتك ومفضلتك</p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            const n = name.trim();
            if (!n) return;
            setUser({ name: n });
            setUserState({ name: n });
          }}
          className="space-y-3"
        >
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="اسمك أو اسم الشهرة 😎"
            className="w-full card p-3 bg-[var(--card)] outline-none focus:border-[var(--accent)] text-sm"
          />
          <button type="submit" className="btn btn-primary w-full">ادخل 🚀</button>
        </form>

        <div className="mt-5 pt-4 border-t border-[var(--border)]">
          {configured ? <EmailAuth /> : (
            <p className="text-xs text-[var(--text-dim)] text-center">
              الحسابات المشتركة بينك وبين أصحابك (وتسجيل الدخول بالإيميل) هتشتغل أول ما نوصّل Supabase بالمشروع.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function EmailAuth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  async function act(mode: "in" | "up") {
    const sb = getSupabase();
    if (!sb) return;
    const fn = mode === "in" ? sb.auth.signInWithPassword({ email, password }) : sb.auth.signUp({ email, password });
    const { error } = await fn;
    setMsg(error ? error.message : mode === "in" ? "تم تسجيل الدخول ✅" : "اتفضل! بص على إيميلك لتأكيد الحساب ✅");
  }

  return (
    <div className="space-y-2">
      <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="الإيميل" className="w-full card p-3 bg-[var(--card)] outline-none text-sm" />
      <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="الباسورد" className="w-full card p-3 bg-[var(--card)] outline-none text-sm" />
      <div className="flex gap-2">
        <button onClick={() => act("in")} className="btn btn-primary flex-1">دخول</button>
        <button onClick={() => act("up")} className="btn btn-ghost flex-1">حساب جديد</button>
      </div>
      {msg && <p className="text-xs text-center text-[var(--text-dim)]">{msg}</p>}
    </div>
  );
}
