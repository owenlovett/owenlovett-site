// Resume page: "/resume"
//
// The PDF file lives at public/resume.pdf. Next.js serves the public/ folder
// at the site root, so its URL is /resume.pdf (NOT /public/resume.pdf).

import { site } from "@/data/site";
import { NewTabLink } from "@/components/NewTabLink";
import { pageMetadata } from "@/lib/metadata";

const RESUME_URL = "/resume.pdf";

export const metadata = pageMetadata({
  title: "Resume",
  description: `Resume of ${site.name}. View online or download the PDF.`,
  path: "/resume",
});

export default function ResumePage() {
  return (
    <>
      <h1>Resume</h1>
      <ul className="actions">
        <li>
          <NewTabLink href={RESUME_URL}>View PDF</NewTabLink>
        </li>
        <li>
          {/* `download` asks the browser to save the file instead of opening it. */}
          <a className="button" href={RESUME_URL} download>
            Download PDF
          </a>
        </li>
      </ul>

      {/* Inline PDF viewer. The link inside is shown if the browser can't
          display PDFs (common on phones). */}
      <object data={RESUME_URL} type="application/pdf" aria-label="Resume PDF">
        <p>
          Your browser can&apos;t show the PDF here.{" "}
          <NewTabLink href={RESUME_URL}>Open the resume PDF</NewTabLink>.
        </p>
      </object>
    </>
  );
}
