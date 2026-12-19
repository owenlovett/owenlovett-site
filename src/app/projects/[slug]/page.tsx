import Image from "next/image";
import { ready, Status } from "@/components/Projects";
// One project's write-up: "/projects/<slug>"
//
// The [slug] folder name makes this a dynamic route: Next.js passes the slug
// from the URL in `params`. In this Next.js version `params` is a Promise, so
// it has to be awaited.

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllProjects, getProjectBySlug } from "@/lib/projects";

// Tells Next.js which slugs exist, so every project page is pre-rendered to
// static HTML at build time.
export function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

// Any slug not returned above gets a 404 instead of being rendered on demand.
export const dynamicParams = false;

// Per-project <title> and description.
export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.tagline,
  };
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
      <Status project={project} />
      {ready(project.tagline) && <p className="lead">{project.tagline}</p>}
      {(ready(repo) || ready(demo)) && (
        <div className="actions">
          {ready(repo) && <a className="button" href={repo}>Source code ↗</a>}
          {ready(demo) && <a href={demo}>Live demo ↗</a>}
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
          <ul className="tags">
            {stack.map(item => <li key={item}>{item}</li>)}
          </ul>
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
      {project.images.length > 0 && (
        <section>
          <h2>Screenshots</h2>
          {project.images.map(image => (
            <a className="shot" key={image.src} href={image.src}>
              <Image fill className="object-contain" src={image.src} alt={image.alt}
                sizes="(max-width: 768px) 90vw, 744px" />
              <span className="sr-only">Open full image</span>
            </a>
          ))}
        </section>
      )}
    </article>
  );
}
