"use client";

import { useEffect } from "react";
import { getSupabase } from "@/lib/supabase/client";
import { ensureSyncDown, resetSyncDown } from "@/lib/local";
import { ensureUserDataSync, resetUserDataSync } from "@/lib/userdata";

const KEYS = ["nexora:scores", "nexora:favorites", "nexora:al-ayyam-progress", "nexora:monte-cristo-progress", "nexora:theme", "nexora:al-ayyam-night", "nexora:monte-cristo-reader", "nexora:chem-lab"];
const snap = () => KEYS.map((k) => localStorage.getItem(k) ?? "").join("|");

/** Runs the account merge on load and right after sign-in. Reloads once if the merge changed what the page shows. */
export default function AccountSync() {
  useEffect(() => {
    const sb = getSupabase();
    if (!sb) return;
    async function run() {
      const before = snap();
      await Promise.all([ensureSyncDown(), ensureUserDataSync()]);
      if (snap() !== before && !sessionStorage.getItem("nexora:synced-reload")) {
        sessionStorage.setItem("nexora:synced-reload", "1");
        window.location.reload();
      }
    }
    void run();
    const { data } = sb.auth.onAuthStateChange((ev) => {
      if (ev === "SIGNED_IN") { sessionStorage.removeItem("nexora:synced-reload"); resetUserDataSync(); resetSyncDown(); void run(); }
    });
    return () => data.subscription.unsubscribe();
  }, []);
  return null;
}
