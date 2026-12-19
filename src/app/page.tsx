// Home page: "/"

import Link from "next/link";
import { site } from "@/data/site";
import { getFeaturedProjects } from "@/lib/projects";

export default function HomePage() {
  const featured = getFeaturedProjects();

  return (
    <>
      <section>
        <h1>{site.name}</h1>
        <p>{site.intro}</p>
        <ul>
          <li>
            <Link href="/resume">Resume</Link>
          </li>
          {site.links.github && (
            <li>
              <a href={site.links.github}>GitHub</a>
            </li>
          )}
          {site.links.linkedin && (
            <li>
              <a href={site.links.linkedin}>LinkedIn</a>
            </li>
          )}
          {site.links.email && (
            <li>
              <a href={`mailto:${site.links.email}`}>Email</a>
            </li>
          )}
        </ul>
      </section>

      {/* Hidden entirely when no project is featured (PLAN.md §4). */}
      {featured.length > 0 && (
        <section aria-labelledby="featured-heading">
          <h2 id="featured-heading">Featured projects</h2>
          <ul>
            {featured.map((project) => (
              <li key={project.slug}>
                <article>
                  <h3>
                    <Link href={`/projects/${project.slug}`}>
                      {project.title}
                    </Link>
                  </h3>
                  <p>{project.tagline}</p>
                </article>
              </li>
            ))}
          </ul>
          <p>
            <Link href="/projects">All projects</Link>
          </p>
        </section>
      )}
    </>
  );
}
