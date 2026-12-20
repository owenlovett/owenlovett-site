import { Contacts, Grid } from "@/components/Projects";
// Home page: "/"

import Link from "next/link";
import { site } from "@/data/site";
import { getFeaturedProjects } from "@/lib/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ path: "/" });

export default function HomePage() {
  const featured = getFeaturedProjects();

  return (
    <>
      <section className="hero">
        <div>
          <span className="prompt">$ whoami</span>
          <h1>{site.name}</h1>
          <p>{site.intro}</p>
          <div className="actions">
            <Link className="button" href="/resume">View resume <span aria-hidden="true">→</span></Link>
            <Link href="/about">About me</Link>
          </div>
          <Contacts />
        </div>
      </section>
      {featured.length > 0 && (
        <section aria-labelledby="featured-heading">
          <div className="row featured">
            <h2 id="featured-heading">featured projects</h2>
            <Link href="/projects">all projects <span aria-hidden="true">→</span></Link>
          </div>
          <Grid projects={featured} heading="h3" />
        </section>
      )}
    </>
  );
}
