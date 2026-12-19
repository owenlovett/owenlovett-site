import { Assembly } from "@/components/Artwork";
import { Contacts, Grid, ready } from "@/components/Projects";
// Home page: "/"

import Link from "next/link";
import { site } from "@/data/site";
import { getFeaturedProjects } from "@/lib/projects";

export default function HomePage() {
  const featured = getFeaturedProjects();

  return (
    <>
      <section className="hero">
        <div>
          <h1>{site.name}<span>.</span></h1>
          <p>{ready(site.intro) ? site.intro : site.about.education}</p>
          <div className="actions">
            <Link className="button" href="/resume">View resume <span aria-hidden="true">→</span></Link>
            <Link href="/about">About me</Link>
            <Contacts />
          </div>
        </div>
        <Assembly />
      </section>
      {featured.length > 0 && (
        <section aria-labelledby="featured-heading">
          <div className="row featured">
            <h2 id="featured-heading">Featured projects</h2>
            <Link href="/projects">All projects <span aria-hidden="true">→</span></Link>
          </div>
          <Grid projects={featured} heading="h3" />
        </section>
      )}
    </>
  );
}
