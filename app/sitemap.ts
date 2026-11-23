import type { MetadataRoute } from "next";
import { projects, projectHref } from "@/lib/projects";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return projects.map((p) => ({
    url: `${site.url}${projectHref(p) === "/" ? "" : projectHref(p)}`,
    changeFrequency: "weekly",
    priority: p.slug ? 0.8 : 1,
  }));
}
