import Image from "next/image";
import { site } from "@/data/site";
import { Workbench } from "./Workbench";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="scroll-mt-16 border-b border-surface-2 bg-surface/50"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2 lg:gap-16">
        <div className="grid items-center gap-7 sm:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)]">
          <Image
            src={site.profileImage.src}
            alt={site.profileImage.alt}
            width={320}
            height={400}
            sizes="(min-width: 640px) 176px, 128px"
            className="profile-portrait mx-auto aspect-[4/5] w-32 object-cover object-top sm:mx-0 sm:w-36 md:w-40"
          />
          <div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium text-muted">
              <span>{site.role}</span>
              <span className="border-l-2 border-signal pl-4">{site.location}</span>
            </div>
            <h1
              id="hero-title"
              className="mt-7 max-w-[13ch] text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
            >
              {site.name}
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-fg sm:text-xl">
              {site.valueStatement}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={`mailto:${site.email}`}
                className="border border-accent bg-accent px-5 py-3 font-medium text-canvas transition-colors hover:bg-accent-soft"
              >
                Email me
              </a>
              <a
                href="#projects"
                className="border border-surface-2 bg-canvas px-5 py-3 font-medium text-fg transition-colors hover:border-accent"
              >
                Explore projects
              </a>
              {site.cv && (
                <a
                  href={site.cv}
                  download
                  className="px-3 py-3 font-medium text-accent-soft underline underline-offset-4"
                >
                  Download CV
                </a>
              )}
            </div>
          </div>
        </div>
        <Workbench />
      </div>
    </section>
  );
}
