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
  const { about } = site;

  const sections = [
    ["Education", about.education],
    ["Work", about.work],
    ["Interests", about.interests],
    ["What I’m looking for", about.lookingFor],
  ];

  return (
    <article className="reading">
      <h1>about</h1>
      {sections.map(([title, copy]) => ready(copy) && (
        <section key={title}><h2>{title}</h2><p>{copy}</p></section>
      ))}
      <div className="actions">
        <Link className="button" href="/resume">View resume →</Link>
        <Link href="/projects">All projects</Link>
      </div>
    </article>
  );
}
