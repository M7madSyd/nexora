import type { ReactNode } from "react";

const SUBJECTS = ["رياضيات", "فيزياء", "كيمياء", "عربي", "إنجليزي", "إيطالي"];

export default function AuthShell({ title, subtitle, children }: { title: string; subtitle?: string; children: ReactNode }) {
  return (
    <div className="auth-shell">
      <aside className="auth-brand" aria-hidden="false">
        <p className="auth-brand-name">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15Z" /><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20" /><path d="M9 8h7M9 12h5" />
          </svg>
          <span>هذاكر معاك</span>
        </p>
        <h2 className="auth-brand-title">مذاكرة تالتة ثانوي في مكان واحد</h2>
        <p className="auth-brand-text">دروس من كتاب الوزارة، امتحانات بأسلوب الوزارة، ومعامل فيزياء تفاعلية. مجانًا.</p>
        <ul className="auth-brand-list">
          {SUBJECTS.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <p className="auth-brand-foot">حسابك بيحفظ درجاتك ومفضلاتك وتقدمك على كل أجهزتك.</p>
      </aside>
      <section className="auth-panel">
        <h1 className="auth-title">{title}</h1>
        {subtitle && <p className="auth-sub">{subtitle}</p>}
        {children}
      </section>
    </div>
  );
}
