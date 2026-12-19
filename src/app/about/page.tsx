// About page: "/about"

import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name}.`,
};

export default function AboutPage() {
  const { about } = site;

  return (
    <>
      <h1>About</h1>

      <section aria-labelledby="education-heading">
        <h2 id="education-heading">Education</h2>
        <p>{about.education}</p>
      </section>

      <section aria-labelledby="work-heading">
        <h2 id="work-heading">Work</h2>
        <p>{about.work}</p>
      </section>

      <section aria-labelledby="interests-heading">
        <h2 id="interests-heading">Interests</h2>
        <p>{about.interests}</p>
      </section>

      <section aria-labelledby="looking-heading">
        <h2 id="looking-heading">What I&apos;m looking for</h2>
        <p>{about.lookingFor}</p>
      </section>
    </>
  );
}
