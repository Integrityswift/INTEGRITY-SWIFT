import type { MetadataRoute } from "next";
import { DESIGN_PLATFORMS } from "@/lib/data/platforms";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

/** Only published, indexable public routes. Draft legal pages and private areas stay out. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const routes = [
    "",
    "/about",
    "/experience",
    "/services",
    "/work",
    "/insights",
    "/contact",
    "/design",
    "/design/work",
    ...DESIGN_PLATFORMS.map((platform) => `/design/platforms/${platform.slug}`),
  ] as const;

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified,
    changeFrequency: route === "" ? "monthly" : "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
