import Header from "./Header";
import ProjectPage from "./ProjectPage";
import { projects, projectHref, type Project } from "@/lib/projects";

export default function Shell({ p }: { p: Project }) {
  const nav = projects.map((x) => ({ href: projectHref(x), nameAr: x.nameAr, nameEn: x.nameEn, kind: x.kind }));
  return (
    <>
      <Header current={{ nameEn: p.nameEn, href: projectHref(p) }} projects={nav} />
      <main>
        <ProjectPage p={p} />
      </main>
    </>
  );
}
