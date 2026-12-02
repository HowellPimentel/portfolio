import type { Project } from "@/data/site";
import { Badge } from "./Badge";
import { ProjectImage } from "./ProjectImage";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-surface-2">
      <ProjectImage title={project.title} image={project.image} />
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold tracking-tight">{project.title}</h3>
        <p className="mt-3 leading-relaxed text-muted">{project.problem}</p>
        <p className="mt-3 leading-relaxed text-fg">{project.result}</p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
          {project.tech.map((t) => (
            <li key={t}>
              <Badge>{t}</Badge>
            </li>
          ))}
        </ul>
        {project.links.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-5 pt-6">
            {project.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="font-medium text-accent-soft underline underline-offset-4"
              >
                {l.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
