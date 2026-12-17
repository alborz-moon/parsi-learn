import type { MetadataRoute } from "next";
import { courses, news } from "@/lib/data";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://parsilearn.example";

export default function sitemap(): MetadataRoute.Sitemap {
  const fixed = ["", "/courses", "/news", "/pricing", "/support", "/verify", "/login", "/register", "/proposal"];
  return [
    ...fixed.map((p) => ({ url: `${base}${p}` })),
    ...courses.map((c) => ({ url: `${base}/courses/${c.id}` })),
    ...news.map((n) => ({ url: `${base}/news/${n.id}` })),
  ];
}
