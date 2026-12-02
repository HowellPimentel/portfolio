import { site } from "@/data/site";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="scroll-mt-16 border-b border-surface-2">
      <div className="mx-auto max-w-6xl px-4 pt-20 pb-20 sm:px-6 md:pt-32 md:pb-28">
        <p className="text-lg text-muted">{site.role}</p>
        <h1
          id="hero-title"
          className="mt-3 max-w-4xl text-5xl font-semibold leading-[1.02] tracking-tight sm:text-7xl"
        >
          {site.name}
        </h1>
        <p className="mt-8 max-w-2xl text-xl leading-relaxed text-fg">{site.valueStatement}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href={`mailto:${site.email}`}
            className="rounded-md bg-accent px-5 py-2.5 font-medium text-canvas transition-colors hover:bg-accent-soft"
          >
            Email me
          </a>
          <a
            href="#projects"
            className="rounded-md border border-surface-2 px-5 py-2.5 font-medium text-fg transition-colors hover:border-muted"
          >
            See projects
          </a>
          {site.cv && (
            <a
              href={site.cv}
              download
              className="rounded-md px-3 py-2.5 font-medium text-accent-soft underline underline-offset-4"
            >
              Download CV
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
