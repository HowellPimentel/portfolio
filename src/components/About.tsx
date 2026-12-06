import Image from "next/image";
import { site } from "@/data/site";
import { Section } from "./Section";

export function About() {
  return (
    <Section id="about" title="About">
      <div className="grid items-center gap-10 md:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]">
        <figure className="mx-auto w-full max-w-56 sm:max-w-64 md:mx-0">
          <div className="relative aspect-[4/5]">
            <Image
              src={site.profileImage.src}
              alt={site.profileImage.alt}
              fill
              sizes="(min-width: 768px) 256px, 224px"
              className="profile-portrait object-cover object-top"
            />
          </div>
        </figure>
        <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-muted">
          {site.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </Section>
  );
}
