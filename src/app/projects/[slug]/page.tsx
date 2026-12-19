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

  return (
    <article>
      <h1>{project.title}</h1>
      <p>{project.tagline}</p>
      <p>
        Status: {project.status} · {project.year}
      </p>

      <section aria-labelledby="problem-heading">
        <h2 id="problem-heading">Problem</h2>
        <p>{project.problem}</p>
      </section>

      {project.stack.length > 0 && (
        <section aria-labelledby="stack-heading">
          <h2 id="stack-heading">Stack</h2>
          <ul>
            {project.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      )}

      {project.built.length > 0 && (
        <section aria-labelledby="built-heading">
          <h2 id="built-heading">What I built</h2>
          <ul>
            {project.built.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      )}

      {project.learned && (
        <section aria-labelledby="learned-heading">
          <h2 id="learned-heading">What I learned</h2>
          <p>{project.learned}</p>
        </section>
      )}

      {project.images.length > 0 && (
        <section aria-labelledby="images-heading">
          <h2 id="images-heading">Screenshots</h2>
          <ul>
            {project.images.map((image) => (
              <li key={image.src}>
                {/* Plain <img> for now: next/image needs width/height, which
                    the data shape doesn't have yet. See Requests in PLAN.md. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={image.src} alt={image.alt} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {(repo || demo) && (
        <section aria-labelledby="links-heading">
          <h2 id="links-heading">Links</h2>
          <ul>
            {repo && (
              <li>
                <a href={repo}>Source code</a>
              </li>
            )}
            {demo && (
              <li>
                <a href={demo}>Live demo</a>
              </li>
            )}
          </ul>
        </section>
      )}

      <p>
        <Link href="/projects">Back to all projects</Link>
      </p>
    </article>
  );
}
