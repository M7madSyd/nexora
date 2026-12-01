"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * يلف تجربة المعمل ويصغّرها (scale) على الموبايل بالطول
 * بحيث التجربة كلها تدخل في ارتفاع الشاشة.
 */
export default function FitLab({ children }: { children: ReactNode }) {
  const inner = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [boxH, setBoxH] = useState<number | null>(null);

  useEffect(() => {
    const el = inner.current;
    if (!el) return;

    const apply = () => {
      const portraitPhone = window.innerWidth < 768 && window.innerWidth <= window.innerHeight;
      if (!portraitPhone) {
        setScale(1);
        setBoxH(null);
        return;
      }
      const natural = el.scrollHeight; // التحويل لا يؤثر على قياس التخطيط
      if (!natural) return;
      const avail = window.innerHeight - 8;
      const s = Math.min(1, Math.max(0.5, avail / natural));
      setScale(s);
      setBoxH(Math.ceil(natural * s));
    };

    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(el);
    window.addEventListener("resize", apply);
    window.addEventListener("orientationchange", apply);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", apply);
      window.removeEventListener("orientationchange", apply);
    };
  }, []);

  return (
    <div style={boxH ? { height: boxH, overflow: "hidden" } : undefined}>
      <div
        ref={inner}
        style={scale !== 1 ? { transform: `scale(${scale})`, transformOrigin: "top center" } : undefined}
      >
        {children}
      </div>
    </div>
  );
}
