"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";

export function Navigation() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <nav aria-label="Main"
      onBlur={e => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={e => {
        if (open && e.key === "Escape") {
          toggle.current?.focus();
          setOpen(false);
        }
      }}>
      <button ref={toggle} aria-expanded={open} aria-controls="routes"
        onClick={() => setOpen(!open)}>
        {open ? "Close ×" : "Menu ☰"}
      </button>
      <ul id="routes" className={open ? "expanded" : ""}>
        {["Home", "Projects", "About", "Resume"].map(label => {
          const href = label === "Home" ? "/" : "/" + label.toLowerCase();
          const current = path === href ? "page" : path.startsWith(href + "/") ? "location" : undefined;
          return (
            <li key={href}>
              <Link href={href} aria-current={current} onClick={() => setOpen(false)}>
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
