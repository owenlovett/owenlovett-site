import Link from "next/link";
import { ready } from "@/components/Projects";
// About page: "/about"

import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name}.`,
};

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
      <h1>About me</h1>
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
