// Root layout: wraps every page. In the App Router, this file renders the
// <html> and <body> tags plus anything shared by all pages (header, footer).

import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import { siteUrl } from "@/lib/url";
import { Navigation } from "@/components/Navigation";
import { Contacts } from "@/components/Projects";
import localFont from "next/font/local";
import "./globals.css";

const mono = localFont({
  src: "./fonts/JetBrainsMono.ttf",
  weight: "100 800",
  variable: "--jetbrains",
});

// Run before first paint. CSS follows the OS when no override is stored.
const initTheme = `
  try {
    const theme = localStorage.getItem("theme");
    if (theme === "light" || theme === "dark") {
      document.documentElement.dataset.theme = theme;
    }
  } catch {}
`;

// Default metadata for every page. Each page also exports its own via
// pageMetadata() in src/lib/metadata.ts; these defaults cover anything that
// doesn't (e.g. the 404 page). The template turns "Projects" into
// "Projects | Owen Lovett".
export const metadata: Metadata = {
  // Base for turning relative URLs (canonical links, the Open Graph image)
  // into absolute ones. siteUrl is the address this build is served from.
  metadataBase: new URL(siteUrl),
  ...pageMetadata({ path: "/" }),
  title: {
    default: site.name,
    template: `%s | ${site.name}`,
  },
  // Inherited by pages that don't set their own canonical (the 404 page).
  alternates: undefined,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  // Evaluated at build time when pages are pre-rendered, so it updates on
  // each deploy.
  const year = new Date().getFullYear();

  return (
    <html lang="en" className={mono.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initTheme }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header>
          <div className="wrap row">
            <Link href="/" className="brand">
              <span>~/</span>owen-lovett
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
