import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/reset", "/search", "/favorites", "/login"],
    },
    sitemap: "https://hazakerm3ak.vercel.app/sitemap.xml",
  };
}
