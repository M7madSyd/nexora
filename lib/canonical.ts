"use client";

// Canonical JSON helpers: two values that mean the same thing must compare equal
// even when their keys were written in a different order. The account merge
// rewrites localStorage on load; without this, a harmless re-serialisation looks
// like a change and the page reloads in a loop.

function sortDeep(v: unknown): unknown {
  if (Array.isArray(v)) return v.map(sortDeep);
  if (v && typeof v === "object") {
    const o = v as Record<string, unknown>;
    const out: Record<string, unknown> = {};
    for (const k of Object.keys(o).sort()) out[k] = sortDeep(o[k]);
    return out;
  }
  return v;
}

/** Stable string form of any JSON value (object keys sorted). */
export function canonical(v: unknown): string {
  try {
    return JSON.stringify(sortDeep(v)) ?? "";
  } catch {
    return "";
  }
}

/** Write only when the value actually changed (semantically, not just byte-wise). */
export function writeIfChanged(key: string, value: unknown): boolean {
  try {
    const next = JSON.stringify(value);
    const cur = localStorage.getItem(key);
    if (cur === next) return false;
    if (cur) {
      try {
        if (canonical(JSON.parse(cur)) === canonical(value)) return false;
      } catch {
        /* stored value is not JSON: fall through and overwrite */
      }
    }
    localStorage.setItem(key, next);
    return true;
  } catch {
    return false;
  }
}

/** One string that changes only when the content of the listed keys changes. */
export function snapKeys(keys: string[]): string {
  return keys
    .map((k) => {
      const raw = localStorage.getItem(k);
      if (!raw) return `${k}=`;
      try {
        return `${k}=${canonical(JSON.parse(raw))}`;
      } catch {
        return `${k}=${raw}`;
      }
    })
    .join("|");
}
