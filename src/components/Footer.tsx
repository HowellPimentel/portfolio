import { site } from "@/data/site";

export function Footer() {
  return (
    <footer id="contact" aria-labelledby="contact-title" className="scroll-mt-16">
      <div className="mx-auto max-w-6xl px-4 pt-24 pb-10 sm:px-6 md:pt-32">
        <h2 id="contact-title" className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Contact
        </h2>
        <p className="mt-4 max-w-xl text-lg text-muted">
          Get in touch about an internship, entry-level IT opportunity, or collaboration.
        </p>
        <a
          href={`mailto:${site.email}`}
          className="mt-8 inline-block text-2xl font-medium text-accent-soft underline underline-offset-8 sm:text-3xl"
        >
          {site.email}
        </a>
        <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3">
          {site.socials.map((s) => (
            <li key={s.href}>
              <a
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="text-fg underline-offset-4 hover:underline"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-16 border-t border-surface-2 pt-6 text-sm text-muted">
          &copy; {site.copyrightYear} {site.name}
        </p>
      </div>
    </footer>
  );
}
