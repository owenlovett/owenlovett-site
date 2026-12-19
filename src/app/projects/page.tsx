// Projects list: "/projects"

import type { Metadata } from "next";
import Link from "next/link";
import { getAllProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Projects by Owen Lovett.",
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <>
      <h1>Projects</h1>
      {projects.length === 0 ? (
        <p>No projects yet.</p>
      ) : (
        <ul>
          {projects.map((project) => (
            <li key={project.slug}>
              <article>
                <h2>
                  <Link href={`/projects/${project.slug}`}>
                    {project.title}
                  </Link>
                </h2>
                <p>{project.tagline}</p>
                <p>
                  Status: {project.status} · {project.year}
                </p>
              </article>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
