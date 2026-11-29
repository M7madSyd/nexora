"use client";

import { useState } from "react";

export default function PasswordInput(props: {
  value: string; onChange: (v: string) => void; placeholder: string; autoComplete?: string;
}) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <input
        value={props.value}
        onChange={(e) => props.onChange(e.target.value)}
        type={show ? "text" : "password"}
        placeholder={props.placeholder}
        autoComplete={props.autoComplete}
        dir="ltr"
        className="w-full card p-3 ps-12 bg-[var(--card)] outline-none focus:border-[var(--accent)] text-sm text-right"
      />
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        aria-label={show ? "إخفاء الباسورد" : "إظهار الباسورد"}
        className="absolute start-3 top-1/2 -translate-y-1/2 text-lg"
      >
        {show ? "🙈" : "👁️"}
      </button>
    </div>
  );
}
