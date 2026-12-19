import Link from "next/link";
import type { Project } from "@/data/projects";
import { site } from "@/data/site";
import { Cover } from "./Artwork";

export function ready(value?: string): value is string {
  return !!value?.trim() && !value.trimStart().startsWith("TODO");
}

export function Contacts() {
  const { github, linkedin, email } = site.links;
  return (
    <>
      {ready(github) && <a href={github}>GitHub</a>}
      {ready(linkedin) && <a href={linkedin}>LinkedIn</a>}
      {ready(email) && <a href={`mailto:${email}`}>Email</a>}
    </>
  );
}

export function Status({ project }: { project: Project }) {
  return (
    <div className="status">
      <span className={project.status}>
        {{ live: "Live", archived: "Archived", "in-progress": "In progress" }[project.status]}
      </span>
      {project.year > 0 && project.year}
    </div>
  );
}

export function Grid({ projects, heading: Heading }: {
  projects: Project[];
  heading: "h2" | "h3";
}) {
  return (
    <ul className="grid gap-6 md:grid-cols-2">
      {projects.map((project, index) => (
        <li key={project.slug} className="card">
          <Cover index={index} />
          <div className="caption">
            <Status project={project} />
            <Heading>
              <Link href={`/projects/${project.slug}`}>
                {project.title}<span aria-hidden="true">↗</span>
              </Link>
            </Heading>
            <p>{ready(project.tagline) ? project.tagline : "Project details coming soon."}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
