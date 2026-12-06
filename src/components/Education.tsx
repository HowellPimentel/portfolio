import { site } from "@/data/site";
import { Section } from "./Section";

export function Education() {
  return (
    <Section id="education" title="Education">
      <div className="max-w-3xl space-y-8">
        {site.education.map((item) => (
          <article key={item.degree}>
            <p className="text-sm text-muted">{item.period}</p>
            <h3 className="mt-1 text-lg font-semibold text-fg">{item.degree}</h3>
            <p className="text-muted">{item.institution}</p>
            <p className="mt-2 leading-relaxed text-muted">{item.summary}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
