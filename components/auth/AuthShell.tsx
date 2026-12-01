import type { ReactNode } from "react";

const SUBJECTS = ["رياضيات", "فيزياء", "كيمياء", "عربي", "إنجليزي", "إيطالي"];

export default function AuthShell({ title, subtitle, children }: { title: string; subtitle?: string; children: ReactNode }) {
  return (
    <div className="auth-shell">
      <aside className="auth-brand" aria-hidden="false">
        <p className="auth-brand-name">هذاكر معاك 💪</p>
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
