import { About } from "@/components/About";
import { Certificates } from "@/components/Certificates";
import { Education } from "@/components/Education";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { ProjectCard } from "@/components/ProjectCard";
import { Section } from "@/components/Section";
import { Skills } from "@/components/Skills";
import { Timeline } from "@/components/Timeline";
import { site } from "@/data/site";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <Hero />
        <About />
        <Skills />
        <Section id="projects" title="Featured projects">
          <div className="grid gap-6 md:grid-cols-2">
            {site.projects.map((p) => (
              <ProjectCard key={p.title} project={p} />
            ))}
          </div>
        </Section>
        <Timeline />
        <Education />
        <Certificates />
      </main>
      <Footer />
    </>
  );
}
