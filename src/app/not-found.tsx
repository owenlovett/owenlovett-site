// 404 page. Next.js shows this for unknown URLs and whenever a page calls
// notFound().

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className="reading">
      <strong>404</strong>
      <h1>Page not found</h1>
      <p>Sorry, that page doesn&apos;t exist.</p>
      <p>
        <Link className="button mt-8" href="/">Go back home</Link>
      </p>
    </div>
  );
}
