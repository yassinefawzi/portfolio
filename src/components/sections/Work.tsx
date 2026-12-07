import { projects } from "@/data/projects";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectShowcase } from "@/components/projects/ProjectShowcase";
import { Reveal } from "@/components/ui/Reveal";

export function Work() {
  return (
    <section id="work" className="section-pad border-t border-border">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Selected Work"
            title="Selected Work"
            description="A selection of products and engineering work I've contributed to."
          />
        </Reveal>

        <div className="mt-14 space-y-16 lg:mt-20 lg:space-y-24">
          {projects.map((project, index) => (
            <ProjectShowcase
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
