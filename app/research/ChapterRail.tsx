"use client";

import { useEffect, useState } from "react";

type RailItem = { id: string; label: string };

/**
 * A quiet "you are here" marker for wide screens (2xl, where the gutter is wide enough): chapter numbers pinned to the
 * right edge, the one being read in the chartreuse. Hidden until a chapter is on
 * screen, so it never sits over the page header.
 */
export default function ChapterRail({ items }: { items: RailItem[] }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    // The band across the middle of the screen decides which chapter is current.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          if (entry.isIntersecting) setActive(id);
          // Leaving the chapters, above the first or below the last, clears the marker.
          else setActive((prev) => (prev === id ? null : prev));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav
      aria-label="Chapters on this page"
      className={`fixed right-4 top-1/2 z-[var(--z-raised)] hidden -translate-y-1/2 transition-opacity duration-300 2xl:block ${
        active ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <ol className="flex flex-col gap-1 border-r border-rule pr-3 text-right">
        {items.map((item, i) => {
          const current = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                title={item.label}
                aria-current={current ? "location" : undefined}
                className="figure block px-1 py-1 text-[length:var(--text-lg)] no-underline transition-colors"
                style={{ color: current ? "var(--color-accent)" : "var(--color-muted)" }}
              >
                {String(i + 1).padStart(2, "0")}
                <span className="visually-hidden"> {item.label}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
