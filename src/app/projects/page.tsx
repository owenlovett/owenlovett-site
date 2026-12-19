// Projects list: "/projects"

import type { Metadata } from "next";
import { Grid } from "@/components/Projects";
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
        <Grid projects={projects} heading="h2" />
      )}
    </>
  );
}
