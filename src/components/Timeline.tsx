import { site } from "@/data/site";
import { Section } from "./Section";

export function Timeline() {
  return (
    <Section id="experience" title="Experience" tone="surface">
      <ol className="max-w-3xl space-y-10 border-l border-surface-2 pl-6">
        {site.experience.map((e) => (
          <li key={e.role + e.period} className="relative">
            <span
              aria-hidden="true"
              className="absolute top-2 -left-[29px] size-2.5 rounded-full bg-accent ring-4 ring-surface"
            />
            <p className="text-sm text-muted">{e.period}</p>
            <h3 className="mt-1 text-lg font-semibold text-fg">{e.role}</h3>
            <p className="text-muted">{e.org}</p>
            <p className="mt-2 leading-relaxed text-muted">{e.summary}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
