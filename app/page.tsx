import Shell from "@/components/Shell";
import { home } from "@/lib/projects";
import { projectMeta } from "@/lib/meta";

export const metadata = projectMeta(home);

export default function Page() {
  return <Shell p={home} />;
}
