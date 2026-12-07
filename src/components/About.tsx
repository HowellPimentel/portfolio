import { site } from "@/data/site";
import { Section } from "./Section";

export function About() {
  return (
    <Section id="about" title="About">
      <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-muted">
        {site.about.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </Section>
  );
}
