import { notFound } from "next/navigation";
import Shell from "@/components/Shell";
import { getProject, subProjects } from "@/lib/projects";
import { projectMeta } from "@/lib/meta";

export const dynamicParams = false;

export function generateStaticParams() {
  return subProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  return p ? projectMeta(p) : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p || !slug) notFound();
  return <Shell p={p} />;
}
