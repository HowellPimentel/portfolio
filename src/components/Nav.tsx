"use client";

import { useEffect, useState } from "react";
import { navLinks, site } from "@/data/site";
import { ThemeToggle } from "./ThemeToggle";

// Client component: mobile menu toggle and active-section highlighting.
export function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);

    // A section counts as active while it crosses a band near the top of the viewport.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const linkClass = (href: string) =>
    href === active ? "text-accent-soft" : "text-muted hover:text-fg";

  return (
    <header className="sticky top-0 z-40 border-b border-surface-2 bg-canvas/90 backdrop-blur">
      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="font-semibold text-fg">
          {site.shortName}
        </a>

        <nav aria-label="Main" className="hidden md:ml-auto md:block">
          <ul className="flex items-center gap-8 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  aria-current={l.href === active ? "true" : undefined}
                  className={`transition-colors ${linkClass(l.href)}`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 md:ml-8">
          <ThemeToggle />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
            className="h-9 rounded-md border border-surface-2 px-3 text-sm text-fg md:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>

        {open && (
          <nav
            id="mobile-nav"
            aria-label="Mobile"
            className="absolute inset-x-0 top-full border-b border-surface-2 bg-surface px-4 py-2 md:hidden"
          >
            <ul>
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    aria-current={l.href === active ? "true" : undefined}
                    onClick={() => setOpen(false)}
                    className={`block py-3 ${linkClass(l.href)}`}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
