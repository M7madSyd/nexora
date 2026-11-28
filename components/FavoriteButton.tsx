"use client";

import { useEffect, useSyncExternalStore } from "react";
import { ensureSyncDown, isFavorite, toggleFavorite } from "@/lib/local";

const FAV_EVENT = "nexora:favorites";

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(FAV_EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(FAV_EVENT, cb);
  };
}

export default function FavoriteButton({ id }: { id: string }) {
  const fav = useSyncExternalStore(
    subscribe,
    () => isFavorite(id),
    () => false
  );
  useEffect(() => {
    ensureSyncDown().then((ok) => {
      if (ok) window.dispatchEvent(new Event(FAV_EVENT));
    });
  }, []);
  return (
    <button
      onClick={() => {
        toggleFavorite(id);
        window.dispatchEvent(new Event(FAV_EVENT));
      }}
      className="btn btn-ghost text-sm"
      aria-label="مفضلة"
    >
      {fav ? "⭐ في المفضلة" : "☆ ضيف للمفضلة"}
    </button>
  );
}
