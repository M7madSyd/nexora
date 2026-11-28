"use client";

import { useEffect } from "react";

// يثبّت r في الرابط عشان الريفريش يرجّع نفس الأسئلة (السحب محدد بالـ seed)
export default function KeepRunId({ runId }: { runId: string }) {
  useEffect(() => {
    const url = new URL(window.location.href);
    if (url.searchParams.get("r") !== runId) {
      url.searchParams.set("r", runId);
      window.history.replaceState(null, "", url.toString());
    }
  }, [runId]);
  return null;
}
