import { expertise } from "@/data/expertise";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TechIcon } from "@/components/ui/TechIcon";

export function Expertise() {
  return (
    <section id="expertise" className="section-pad border-t border-border bg-bg-secondary/40">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Capabilities"
            title="Engineering Across the Stack"
            description="Languages, frameworks and practices from day-to-day product work — spanning frontend, backend, data and delivery."
          />
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden border border-border bg-border md:grid-cols-2">
          {expertise.map((item, index) => (
            <Reveal key={item.number} delay={index * 0.05}>
              <article className="flex h-full flex-col bg-bg-main p-7 sm:p-9">
                <div className="flex items-start justify-between gap-4">
                  <p className="mono text-xs tracking-[0.18em] text-accent">
                    {item.number}
                  </p>
                  <span className="h-px w-12 bg-border mt-2" />
                </div>
                <h3 className="mt-8 font-display text-2xl tracking-[-0.03em] sm:text-[1.75rem]">
                  {item.title}
                </h3>
                <p className="mt-4 text-[0.98rem] leading-relaxed text-text-secondary">
                  {item.description}
                </p>
                <div className="mt-8 flex flex-wrap gap-2">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1.5 border border-border px-2.5 py-1 text-xs text-text-secondary"
                    >
                      <TechIcon name={tech} />
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
