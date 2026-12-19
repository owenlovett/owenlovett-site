import Link from "next/link";
import type { Project } from "@/data/projects";
import { site } from "@/data/site";
import Image from "next/image";

export function ready(value?: string): value is string {
  return !!value?.trim() && !value.trimStart().startsWith("TODO");
}

export function Contacts() {
  const { github, linkedin, email } = site.links;
  return (
    <div className="contacts">
      {ready(github) && <a href={github}>github</a>}
      {ready(linkedin) && <a href={linkedin}>linkedin</a>}
      {ready(email) && <a href={`mailto:${email}`}>email</a>}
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
          {project.images[0] && (
            <div className="preview">
              <Image fill src={project.images[0].src} alt={project.images[0].alt}
                sizes="(max-width: 767px) 90vw, (max-width: 1100px) 45vw, 480px" />
            </div>
          )}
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
