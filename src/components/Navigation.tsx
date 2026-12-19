"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";

function switchTheme() {
  const root = document.documentElement;
  const current = root.dataset.theme ??
    (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  const theme = current === "dark" ? "light" : "dark";
  root.dataset.theme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Storage may be disabled. Keep the choice for this page.
  }
}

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
      <button className="menu" ref={toggle} aria-expanded={open} aria-controls="routes"
        onClick={() => setOpen(!open)}>
        {open ? "close ×" : "menu ☰"}
      </button>
      <ul id="routes" className={open ? "expanded" : ""}>
        {["Home", "Projects", "About", "Resume"].map(label => {
          const href = label === "Home" ? "/" : "/" + label.toLowerCase();
          const current = path === href ? "page" : path.startsWith(href + "/") ? "location" : undefined;
          return (
            <li key={href}>
              <Link href={href} aria-current={current} onClick={() => setOpen(false)}>
                {label.toLowerCase()}
              </Link>
            </li>
          );
        })}
      </ul>
      <button className="theme" onClick={switchTheme} type="button">
        <span className="moon">
          <span className="sr-only">Switch to dark mode</span>
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M21 13A9 9 0 1 1 11 3a8 8 0 0 0 10 10Z" />
          </svg>
        </span>
        <span className="sun">
          <span className="sr-only">Switch to light mode</span>
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
          </svg>
        </span>
      </button>
    </nav>
  );
}
