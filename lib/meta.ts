import type { Metadata } from "next";
import type { Project } from "./projects";
import { projectHref } from "./projects";
import { site } from "./site";

export function projectMeta(p: Project): Metadata {
  const url = `${site.url}${projectHref(p) === "/" ? "" : projectHref(p)}`;
  const image = p.hero.image || "/images/nl-cover.webp";
  return {
    title: p.seo.title,
    description: p.seo.description,
    keywords: p.seo.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: p.seo.title,
      description: p.seo.description,
      url,
      siteName: site.brand,
      locale: "ar_EG",
      type: "website",
      images: [{ url: image, width: 1600, height: 900, alt: p.nameAr }],
    },
    twitter: { card: "summary_large_image", title: p.seo.title, description: p.seo.description, images: [image] },
  };
}
