// Root layout: wraps every page. In the App Router, this file renders the
// <html> and <body> tags plus anything shared by all pages (header, footer).

import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/data/site";
import { Navigation } from "@/components/Navigation";
import { Contacts } from "@/components/Projects";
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
        <a className="skip" href="#main">Skip to content</a>
        <header>
          <div className="wrap row">
            <Link href="/" className="brand">
              <span aria-hidden="true">OL</span>{site.name}
            </Link>
            <Navigation />
          </div>
        </header>
        <main className="wrap" id="main" tabIndex={-1}>{children}</main>
        <footer>
          <div className="wrap row">
            <p>© {year} {site.name}</p>
            <Contacts />
          </div>
        </footer>
      </body>
    </html>
  );
}
