"use client";

import { useEffect, useState } from "react";
import { isFavorite, toggleFavorite } from "@/lib/local";

export default function FavoriteButton({ id }: { id: string }) {
  const [fav, setFav] = useState(false);
  useEffect(() => setFav(isFavorite(id)), [id]);
  return (
    <button
      onClick={() => setFav(toggleFavorite(id).includes(id))}
      className="btn btn-ghost text-sm"
      aria-label="مفضلة"
    >
      {fav ? "⭐ في المفضلة" : "☆ ضيف للمفضلة"}
    </button>
  );
}
