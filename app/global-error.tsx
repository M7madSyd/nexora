"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="ar" dir="rtl">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif", background: "#0b1220", color: "#e5e7eb", display: "grid", placeItems: "center", minHeight: "100vh" }}>
        <div style={{ textAlign: "center", padding: 24, maxWidth: 420 }}>
          <div style={{ fontSize: 48, marginBottom: 8 }}>😅</div>
          <h1 style={{ fontSize: 22, fontWeight: 900, marginBottom: 8 }}>هذاكر معاك 💪</h1>
          <p style={{ color: "#9ca3af", marginBottom: 20 }}>حصلت مشكلة مفاجئة في الصفحة — بياناتك ودرجاتك محفوظة، متقلقش.</p>
          <div style={{ display: "grid", gap: 8 }}>
            <button
              onClick={() => reset()}
              style={{ padding: "12px 20px", borderRadius: 12, border: "none", background: "#4f46e5", color: "white", fontWeight: 800, cursor: "pointer" }}
            >
              🔄 جرّب تاني
            </button>
            <a
              href="/"
              style={{ padding: "12px 20px", borderRadius: 12, border: "1px solid #374151", color: "#e5e7eb", textDecoration: "none", fontWeight: 700 }}
            >
              🏠 الرئيسية
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
