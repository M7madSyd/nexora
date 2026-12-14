import type { MetadataRoute } from "next";
import { subjects } from "@/lib/content";
import { stories } from "@/lib/content/stories";
import { PHYSICS_CHAPTERS } from "@/lib/physicsChapters";
import { CHEM_LABS } from "@/lib/chemLabs";
import { MC_BOOK_CHAPTERS } from "@/lib/content/monte-cristo-book";
import lastmodData from "@/lib/content/lastmod.json";

const BASE = "https://hazakerm3ak.vercel.app";
/** احتياطي: أي صفحة ملهاش تاريخ حقيقي معروف بتفضل على نفس السلوك القديم. */
const LAST = new Date("2026-12-01");

// تواريخ آخر تعديل حقيقي، مولّدة من git بـ scripts/gen-lastmod.mjs (مش تواريخ مخترعة).
const ID_DATES: Record<string, string> = (lastmodData as { ids: Record<string, string> }).ids ?? {};
const PAGE_DATES: Record<string, string> = (lastmodData as { pages: Record<string, string> }).pages ?? {};

/** آخر تاريخ معروف لأي من المفاتيح دي؛ ولو مفيش، LAST زي الأول. */
function lastmodOf(...keys: string[]): Date {
  let best = "";
  for (const k of keys) {
    const d = ID_DATES[k] ?? PAGE_DATES[k];
    if (d && d > best) best = d;
  }
  return best ? new Date(`${best}T00:00:00.000Z`) : LAST;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const urls: MetadataRoute.Sitemap = [];

  const staticPages = [
    "",
    "/subjects",
    "/exams",
    "/summaries",
    "/labs",
    "/labs/physics",
    "/labs/chemistry",
    "/labs/chemistry/organic",
    "/stories",
    "/stories/al-ayyam/review",
    "/library",
    "/privacy",
    "/terms",
  ];
  for (const p of staticPages) {
    urls.push({
      url: `${BASE}${p}`,
      lastModified: lastmodOf(p === "" ? "/" : p),
      changeFrequency: p === "" ? "daily" : "weekly",
      priority: p === "" ? 1 : 0.8,
    });
  }

  for (const s of subjects) {
    urls.push({ url: `${BASE}/subjects/${s.id}`, lastModified: lastmodOf(s.id), changeFrequency: "weekly", priority: 0.9 });
    urls.push({ url: `${BASE}/exams/${s.id}`, lastModified: lastmodOf(s.id), changeFrequency: "weekly", priority: 0.8 });
    for (const l of s.lessons) {
      urls.push({
        url: `${BASE}/subjects/${s.id}/${l.id}`,
        lastModified: lastmodOf(l.id, s.id),
        changeFrequency: "weekly",
        priority: 0.7,
      });
    }
  }

  for (const ch of PHYSICS_CHAPTERS) {
    urls.push({ url: `${BASE}/labs/physics/${ch.id}`, lastModified: lastmodOf(ch.id), changeFrequency: "monthly", priority: 0.7 });
    for (const lab of ch.labs) {
      urls.push({ url: `${BASE}/labs/physics/${ch.id}/${lab}`, lastModified: lastmodOf(ch.id), changeFrequency: "monthly", priority: 0.6 });
    }
  }

  for (const l of CHEM_LABS) {
    urls.push({ url: `${BASE}/labs/chemistry/${l.id}`, lastModified: lastmodOf(l.id), changeFrequency: "monthly", priority: 0.6 });
  }

  for (const c of MC_BOOK_CHAPTERS) {
    urls.push({ url: `${BASE}/stories/monte-cristo/${c.id}`, lastModified: lastmodOf(c.id), changeFrequency: "monthly", priority: 0.6 });
  }

  for (const st of stories) {
    urls.push({ url: `${BASE}/stories/${st.id}`, lastModified: lastmodOf(st.id), changeFrequency: "monthly", priority: 0.6 });
    for (const c of st.chapters) {
      urls.push({
        url: `${BASE}/stories/${st.id}/${c.id}`,
        lastModified: lastmodOf(c.id, st.id),
        changeFrequency: "monthly",
        priority: 0.5,
      });
    }
  }

  return urls;
}
