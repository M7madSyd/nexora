"use client";

import { useEffect } from "react";
import { getSupabase } from "@/lib/supabase/client";
import { ensureSyncDown, resetSyncDown } from "@/lib/local";
import { ensureUserDataSync, resetUserDataSync } from "@/lib/userdata";
import { snapKeys } from "@/lib/canonical";

const KEYS = ["nexora:scores", "nexora:favorites", "nexora:al-ayyam-progress", "nexora:monte-cristo-progress", "nexora:theme", "nexora:al-ayyam-night", "nexora:monte-cristo-reader", "nexora:chem-lab"];

// The merge rewrites localStorage, so the page may be showing pre-merge values.
// One reload fixes that; a second one never does. The guard is kept for the whole
// tab session and is only cleared by a real sign-in on /login or /reset, because
// Supabase reports a recovered session as SIGNED_IN on every page load — clearing
// it there is what turned a single reload into an endless reload loop.
const GUARD = "nexora:synced-reload";
const COUNT = "nexora:synced-reload-count";
const MAX_RELOADS = 1;

/** Runs the account merge on load and right after sign-in. Reloads at most once if the merge changed what the page shows. */
export default function AccountSync() {
  useEffect(() => {
    const sb = getSupabase();
    if (!sb) return;
    async function run() {
      const before = snapKeys(KEYS);
      await Promise.all([ensureSyncDown(), ensureUserDataSync()]);
      if (snapKeys(KEYS) === before) return;
      if (sessionStorage.getItem(GUARD)) return;
      // On auth pages a reload would cancel the post-sign-in navigation to
      // the requested destination (window.location.href = next). The merge
      // has already landed in localStorage, so the next page reads it fresh.
      if (window.location.pathname.startsWith("/login") || window.location.pathname.startsWith("/reset")) return;
      const done = Number(sessionStorage.getItem(COUNT) || 0);
      if (done >= MAX_RELOADS) return;
      sessionStorage.setItem(GUARD, "1");
      sessionStorage.setItem(COUNT, String(done + 1));
      window.location.reload();
    }
    void run();
    const { data } = sb.auth.onAuthStateChange((ev) => {
      if (ev !== "SIGNED_IN") return;
      // A sign-in that lands on an auth page is the real thing: allow the one
      // reload for the new session. Everywhere else this is just the stored
      // session being recovered, so leave the guard alone.
      if (window.location.pathname.startsWith("/login") || window.location.pathname.startsWith("/reset")) {
        sessionStorage.removeItem(GUARD);
        sessionStorage.removeItem(COUNT);
      }
      resetUserDataSync();
      resetSyncDown();
      void run();
    });
    return () => data.subscription.unsubscribe();
  }, []);
  return null;
}
