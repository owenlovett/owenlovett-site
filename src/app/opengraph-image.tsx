// Generates the social preview image (1200x630 PNG) shown when a link to the
// site is shared on LinkedIn, Slack, iMessage, etc.
//
// Next.js file convention: an `opengraph-image.tsx` in src/app applies to
// every page. It's rendered once at build time, not on each request.
// Colors match the dark theme in src/app/globals.css; the font is the same
// JetBrains Mono the site uses.

import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/data/site";
import { toStaticFont } from "@/lib/font";
import { hasContent, ogImage } from "@/lib/metadata";

// Size and alt text live in src/lib/metadata.ts so pages can reference them.
export const alt = ogImage.alt;
export const size = { width: ogImage.width, height: ogImage.height };
export const contentType = "image/png";

// Dark-theme colors from globals.css.
const colors = {
  paper: "#111111",
  ink: "#f5f5f5",
  muted: "#b3b3b3",
  line: "#393939",
  accent: "#A78BFA",
};

export default async function Image() {
  // The site's font is a variable font, which next/og can't read; toStaticFont
  // converts it to a plain Regular-weight font in memory. See src/lib/font.ts.
  const font = toStaticFont(
    await readFile(join(process.cwd(), "src/app/fonts/JetBrainsMono.ttf")),
  );
  const tagline = hasContent(site.intro) ? site.intro : "Projects and resume";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: colors.paper,
          color: colors.ink,
          fontFamily: "JetBrains Mono",
          borderTop: `12px solid ${colors.accent}`,
        }}
      >
        <div style={{ display: "flex", fontSize: 34, color: colors.muted }}>
          <span style={{ color: colors.accent }}>~/</span>owen-lovett
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 36, color: colors.accent }}>
            $ whoami
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: 104,
              lineHeight: 1.1,
              marginTop: 16,
            }}
          >
            {site.name}
            {/* Block cursor, like a terminal prompt. */}
            <div
              style={{
                width: 48,
                height: 96,
                marginLeft: 20,
                background: colors.accent,
              }}
            />
          </div>
          <div style={{ display: "flex", fontSize: 40, color: colors.muted, marginTop: 20 }}>
            {tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 28,
            color: colors.muted,
            borderTop: `2px solid ${colors.line}`,
            paddingTop: 28,
          }}
        >
          <span>projects · resume</span>
          <span style={{ color: colors.accent }}>owenlovett.com</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "JetBrains Mono", data: font, style: "normal", weight: 400 }],
    },
  );
}
