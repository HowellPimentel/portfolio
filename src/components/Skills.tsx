import { site } from "@/data/site";
import { Badge } from "./Badge";
import { Section } from "./Section";

export function Skills() {
  return (
    <Section id="skills" title="Skills" tone="surface">
      <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {site.skills.map((g) => (
          <div key={g.category}>
            <h3 className="border-b border-surface-2 pb-3 font-semibold text-fg">{g.category}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {g.items.map((s) => (
                <li key={s}>
                  <Badge>{s}</Badge>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
