"use client";

import { useId, useState } from "react";

type Props = {
  label: string;
  value: string;
  onChange: (v: string) => void;
  onBlur?: () => void;
  type?: "text" | "email" | "password";
  autoComplete?: string;
  placeholder?: string;
  error?: string | null;
  hint?: string;
  ltr?: boolean;
  disabled?: boolean;
  autoFocus?: boolean;
};

const EyeOn = (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" />
  </svg>
);
const EyeOff = (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 3l18 18" /><path d="M10.6 5.1A10.7 10.7 0 0 1 12 5c6.4 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.1M6.5 6.5A17.5 17.5 0 0 0 2 12s3.6 7 10 7a10.4 10.4 0 0 0 4.3-.9" /><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
  </svg>
);

export default function AuthField(p: Props) {
  const id = useId();
  const [show, setShow] = useState(false);
  const isPw = p.type === "password";
  const errId = `${id}-err`;
  const hintId = `${id}-hint`;
  return (
    <div className="auth-field">
      <label htmlFor={id} className="auth-label">{p.label}</label>
      <div className="auth-input-wrap">
        <input
          id={id}
          className="auth-input"
          value={p.value}
          onChange={(e) => p.onChange(e.target.value)}
          onBlur={p.onBlur}
          type={isPw && show ? "text" : p.type || "text"}
          autoComplete={p.autoComplete}
          placeholder={p.placeholder}
          dir={p.ltr ? "ltr" : undefined}
          disabled={p.disabled}
          autoFocus={p.autoFocus}
          aria-invalid={p.error ? true : undefined}
          aria-describedby={p.error ? errId : p.hint ? hintId : undefined}
          data-ltr={p.ltr ? "1" : undefined}
          spellCheck={false}
        />
        {isPw && (
          <button
            type="button"
            className="auth-eye"
            onClick={() => setShow((s) => !s)}
            aria-label={show ? "إخفاء الباسورد" : "إظهار الباسورد"}
            aria-pressed={show}
            tabIndex={0}
          >
            {show ? EyeOff : EyeOn}
          </button>
        )}
      </div>
      {p.error ? (
        <p id={errId} role="alert" className="auth-error">{p.error}</p>
      ) : p.hint ? (
        <p id={hintId} className="auth-hint">{p.hint}</p>
      ) : null}
    </div>
  );
}
