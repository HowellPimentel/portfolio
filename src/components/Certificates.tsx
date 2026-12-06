import { site } from "@/data/site";
import { Section } from "./Section";

export function Certificates() {
  return (
    <Section id="certificates" title="Certificates" tone="surface">
      <div className="max-w-3xl divide-y divide-surface-2 border-y border-surface-2">
        {site.certificates.map((certificate) => (
          <article
            key={certificate.title}
            className="grid gap-6 py-6 sm:grid-cols-[1fr_auto] sm:items-center"
          >
            <div>
              <p className="text-sm font-medium text-accent-soft">Course completion</p>
              <h3 className="mt-2 text-xl font-semibold leading-snug text-fg">
                {certificate.title}
              </h3>
              <p className="mt-2 text-muted">{certificate.issuer}</p>
              <p className="mt-1 text-sm text-muted">Completed {certificate.completed}</p>
            </div>
            <a
              href={certificate.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 w-fit items-center border border-accent px-4 py-2 font-medium text-accent-soft transition-colors hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              View certificate PDF
            </a>
          </article>
        ))}
      </div>
    </Section>
  );
}
