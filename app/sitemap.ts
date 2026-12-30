import type { MetadataRoute } from "next";
import { DESIGN_PLATFORMS } from "@/lib/data/platforms";
import { DEVELOPMENT_PLATFORMS } from "@/lib/data/development";
import { getAllArticles } from "@/lib/data/insights";
import { getAllProjects } from "@/lib/data/projects";
// Translation routes are static strings below (pairs are content, not routes).

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

/** Only published, indexable public routes. Draft legal pages and private areas stay out. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getAllArticles();
  const projects = await getAllProjects();
  const lastModified = new Date();
  const routes = [
    "",
    "/about",
    "/experience",
    "/services",
    "/portfolio",
    "/insights",
    ...articles.map((article) => `/insights/${article.slug}`),
    "/contact",
    "/design",
    "/design/work",
    ...DESIGN_PLATFORMS.map((platform) => `/design/platforms/${platform.slug}`),
    "/development",
    "/development/work",
    ...DEVELOPMENT_PLATFORMS.map((platform) => `/development/platforms/${platform.slug}`),
    "/translation",
    "/translation/language-pairs",
    "/translation/samples",
    ...projects.map((project) => `/work/${project.slug}`),
  ] as const;

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified,
    changeFrequency: route === "" ? "monthly" : "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
