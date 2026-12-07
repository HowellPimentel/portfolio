import { site } from "@/data/site";
import { ContactForm } from "./ContactForm";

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
        <div className="mt-10 grid gap-12 md:grid-cols-[minmax(0,1.2fr)_minmax(16rem,0.8fr)]">
          <ContactForm />
          <aside className="border-l-2 border-signal pl-6">
            <h3 className="text-xl font-semibold">Prefer email?</h3>
            <a
              href={`mailto:${site.email}`}
              className="mt-4 inline-block break-all text-lg font-medium text-accent-soft underline underline-offset-4"
            >
              {site.email}
            </a>
            <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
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
          </aside>
        </div>
        <p className="mt-16 border-t border-surface-2 pt-6 text-sm text-muted">
          &copy; {site.copyrightYear} {site.name}
        </p>
      </div>
    </footer>
  );
}
