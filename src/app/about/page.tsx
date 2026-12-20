import Link from "next/link";
import { ready } from "@/components/Projects";
// About page: "/about"

import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About",
  description: `About ${site.name}: education, work and what I'm looking for.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <article className="reading">
      <h1>about</h1>
      {/* space-y-6 adds a gap between paragraphs (Tailwind resets <p> margins). */}
      <div className="space-y-6">
        {site.about.filter(ready).map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <div className="actions">
        <Link className="button" href="/resume">View resume →</Link>
        <Link href="/projects">All projects</Link>
      </div>
    </article>
  );
}
