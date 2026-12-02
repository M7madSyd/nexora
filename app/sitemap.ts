import type { MetadataRoute } from "next";
import { subjects } from "@/lib/content";
import { stories } from "@/lib/content/stories";
import { PHYSICS_CHAPTERS } from "@/lib/physicsChapters";
import { CHEM_LABS } from "@/lib/chemLabs";
import { MC_BOOK_CHAPTERS } from "@/lib/content/monte-cristo-book";

const BASE = "https://hazakerm3ak.vercel.app";
const LAST = new Date("2026-12-01");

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
      lastModified: LAST,
      changeFrequency: p === "" ? "daily" : "weekly",
      priority: p === "" ? 1 : 0.8,
    });
  }

  for (const s of subjects) {
    urls.push({ url: `${BASE}/subjects/${s.id}`, lastModified: LAST, changeFrequency: "weekly", priority: 0.9 });
    urls.push({ url: `${BASE}/exams/${s.id}`, lastModified: LAST, changeFrequency: "weekly", priority: 0.8 });
    for (const l of s.lessons) {
      urls.push({
        url: `${BASE}/subjects/${s.id}/${l.id}`,
        lastModified: LAST,
        changeFrequency: "weekly",
        priority: 0.7,
      });
    }
  }

  for (const ch of PHYSICS_CHAPTERS) {
    urls.push({ url: `${BASE}/labs/physics/${ch.id}`, lastModified: LAST, changeFrequency: "monthly", priority: 0.7 });
    for (const lab of ch.labs) {
      urls.push({ url: `${BASE}/labs/physics/${ch.id}/${lab}`, lastModified: LAST, changeFrequency: "monthly", priority: 0.6 });
    }
  }

  for (const l of CHEM_LABS) {
    urls.push({ url: `${BASE}/labs/chemistry/${l.id}`, lastModified: LAST, changeFrequency: "monthly", priority: 0.6 });
  }

  for (const c of MC_BOOK_CHAPTERS) {
    urls.push({ url: `${BASE}/stories/monte-cristo/${c.id}`, lastModified: LAST, changeFrequency: "monthly", priority: 0.6 });
  }

  for (const st of stories) {
    urls.push({ url: `${BASE}/stories/${st.id}`, lastModified: LAST, changeFrequency: "monthly", priority: 0.6 });
    for (const c of st.chapters) {
      urls.push({
        url: `${BASE}/stories/${st.id}/${c.id}`,
        lastModified: LAST,
        changeFrequency: "monthly",
        priority: 0.5,
      });
    }
  }

  return urls;
}
