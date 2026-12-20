"use client";

import Image from "next/image";
import { useState } from "react";
import type { Project } from "@/data/projects";

export function ProjectImages({ images, preview = false }: {
  images: Project["images"];
  preview?: boolean;
}) {
  const [failed, setFailed] = useState<string[]>([]);
  const visible = images.filter(({ src }) =>
    src.startsWith("/") && !src.startsWith("//") && !failed.includes(src)
  );
  if (!visible.length) return null;

  function screenshot({ src, alt }: Project["images"][number]) {
    return (
      <Image
        key={src}
        fill
        className="object-contain"
        src={src}
        alt={alt}
        sizes={preview
          ? "(max-width: 767px) 90vw, (max-width: 1100px) 45vw, 480px"
          : "(max-width: 768px) 90vw, 744px"}
        onError={() => setFailed(previous => [...previous, src])}
      />
    );
  }

  if (preview) return <div className="preview">{screenshot(visible[0])}</div>;

  return (
    <section>
      <h2>Screenshots</h2>
      {visible.map(image => (
        <a className="shot" key={image.src} href={image.src}>
          {screenshot(image)}
          <span className="sr-only">Open full image</span>
        </a>
      ))}
    </section>
  );
}
