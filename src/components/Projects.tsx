import Link from "next/link";
import { NewTabLink } from "./NewTabLink";
import type { Project } from "@/data/projects";
import { site } from "@/data/site";
import { ProjectImages } from "./ProjectImages";

export function ready(value?: string): value is string {
  return !!value?.trim() && !value.trimStart().startsWith("TODO");
}

export function Contacts() {
  const { github, linkedin } = site.links;
  return (
    <div className="contacts">
      {ready(github) && <NewTabLink href={github}>github</NewTabLink>}
      {ready(linkedin) && <NewTabLink href={linkedin}>linkedin</NewTabLink>}
    </div>
  );
}

export function Tags({ stack }: { stack: string[] }) {
  if (!stack.length) return null;
  return (
    <ul className="tags">
      {stack.map(item => <li key={item}>{item}</li>)}
    </ul>
  );
}

export function Grid({ projects, heading: Heading }: {
  projects: Project[];
  heading: "h2" | "h3";
}) {
  return (
    <ul className="grid gap-6 md:grid-cols-2">
      {projects.map(project => (
        <li key={project.slug} className="card">
          {project.images.length > 0 && <ProjectImages images={project.images} preview />}
          <div className="caption">
            <Heading>
              <Link href={`/projects/${project.slug}`}>
                {project.title}<span aria-hidden="true">→</span>
              </Link>
            </Heading>
            <p>{ready(project.tagline) ? project.tagline : "Project details coming soon."}</p>
            <Tags stack={project.stack.filter(ready)} />
          </div>
        </li>
      ))}
    </ul>
  );
}
