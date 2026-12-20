// Projects list: "/projects"

import { Grid } from "@/components/Projects";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import { getAllProjects } from "@/lib/projects";

export const metadata = pageMetadata({
  title: "Projects",
  description: `Projects by ${site.name}.`,
  path: "/projects",
});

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
