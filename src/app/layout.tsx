// Root layout: wraps every page. In the App Router, this file renders the
// <html> and <body> tags plus anything shared by all pages (header, footer).
//
// Markup is intentionally plain; Codex styles it in Phase 4.

import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/data/site";
import "./globals.css";

// Default metadata for every page. Pages can override `title` and
// `description`; the template turns "Projects" into "Projects | Owen Lovett".
export const metadata: Metadata = {
  // Base for turning relative URLs (e.g. Open Graph images) into absolute ones.
  metadataBase: new URL(site.url),
  title: {
    default: site.name,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    siteName: site.name,
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  // Evaluated at build time when pages are pre-rendered, so it updates on
  // each deploy.
  const year = new Date().getFullYear();

  return (
    <html lang="en">
      <body>
        <header>
          <nav aria-label="Main">
            <ul>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/projects">Projects</Link>
              </li>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/resume">Resume</Link>
              </li>
            </ul>
          </nav>
        </header>

        <main>{children}</main>

        <footer>
          <ul>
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
          <p>
            © {year} {site.name}
          </p>
        </footer>
      </body>
    </html>
  );
}
