import { ProjectImages } from "@/components/ProjectImages";
import { NewTabLink } from "@/components/NewTabLink";
import { ready, Tags } from "@/components/Projects";
// One project's write-up: "/projects/<slug>"
//
// The [slug] folder name makes this a dynamic route: Next.js passes the slug
// from the URL in `params`. In this Next.js version `params` is a Promise, so
// it has to be awaited.

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllProjects, getProjectBySlug } from "@/lib/projects";
import { pageMetadata, projectDescription } from "@/lib/metadata";

// Tells Next.js which slugs exist, so every project page is pre-rendered to
// static HTML at build time.
export function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

// Any slug not returned above gets a 404 instead of being rendered on demand.
export const dynamicParams = false;

// Per-project <title>, description and social preview tags. The description
// falls back to the title while the tagline is still a TODO placeholder.
export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return pageMetadata({
    title: project.title,
    description: projectDescription(project),
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  // Shows src/app/not-found.tsx with a 404 status.
  if (!project) notFound();

  const { repo, demo } = project.links;

  const stack = project.stack.filter(ready);
  const built = project.built.filter(ready);

  return (
    <article className="reading">
      <Link href="/projects">← All projects</Link>
      <h1>{project.title}</h1>
      {project.year > 0 && <time>{project.year}</time>}
      {ready(project.tagline) && <p className="lead">{project.tagline}</p>}
      {(ready(repo) || ready(demo)) && (
        <div className="actions">
          {ready(repo) && <NewTabLink className="button" href={repo}>Source code</NewTabLink>}
          {ready(demo) && <NewTabLink href={demo}>Live demo</NewTabLink>}
        </div>
      )}
      {!ready(project.problem) && !built.length && !ready(project.learned) && (
        <p className="notice">Project write-up coming soon.</p>
      )}
      {ready(project.problem) && (
        <section><h2>Problem</h2><p>{project.problem}</p></section>
      )}
      {stack.length > 0 && (
        <section>
          <h2>Stack</h2>
          <Tags stack={stack} />
        </section>
      )}
      {built.length > 0 && (
        <section>
          <h2>What I built</h2>
          <ul className="list-disc pl-5 space-y-2">
            {built.map(item => <li key={item}>{item}</li>)}
          </ul>
        </section>
      )}
      {ready(project.learned) && (
        <section><h2>What I learned</h2><p>{project.learned}</p></section>
      )}
      {project.images.length > 0 && <ProjectImages images={project.images} />}
    </article>
  );
}
