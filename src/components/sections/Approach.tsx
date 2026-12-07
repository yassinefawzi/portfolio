import { approach } from "@/data/expertise";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Approach() {
  return (
    <section className="section-pad border-t border-border">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Process"
            title="Development Approach"
            description="A clear path from problem definition to a reliable shipped product."
          />
        </Reveal>

        <div className="mt-14 grid gap-0 md:grid-cols-4">
          {approach.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.06}>
              <article className="relative h-full border border-border bg-bg-secondary/30 p-6 md:-ml-px md:first:ml-0">
                <p className="mono text-xs tracking-[0.18em] text-accent">
                  {step.number}
                </p>
                <h3 className="mt-8 font-display text-2xl tracking-[-0.03em]">
                  {step.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-text-secondary">
                  {step.description}
                </p>
                {index < approach.length - 1 ? (
                  <span className="absolute top-8 right-4 hidden h-px w-8 bg-border md:block" />
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
