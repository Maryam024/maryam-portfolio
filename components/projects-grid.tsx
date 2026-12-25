import { projects } from "@/lib/data";
import { ProjectCard } from "@/components/project-card";

const featured = ["safesight", "robustrag", "adagraphrag", "melanoma-ssl-nuclei"];

export function ProjectsGrid() {
  const groups = [
    ["Featured research and engineering", projects.filter((p) => featured.includes(p.slug))],
    ["More projects", projects.filter((p) => !featured.includes(p.slug))],
  ] as const;
  return (
    <div className="space-y-16">
      {groups.map(([title, list]) => (
        <div key={title}>
          <h2 className="text-xl font-semibold text-ink">{title}</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {list.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
