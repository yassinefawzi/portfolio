import { aboutContent } from "@/data/expertise";
import { siteConfig } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function About() {
  return (
    <section id="about" className="section-pad border-t border-border">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <div className="relative aspect-[4/5] max-w-md border border-border bg-bg-secondary">
              {siteConfig.portrait ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={siteConfig.portrait}
                  alt={`Portrait of ${siteConfig.name}`}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col justify-between p-7">
                  <p className="eyebrow">{siteConfig.name}</p>
                  <div>
                    <p className="display text-[clamp(3rem,8vw,5rem)] text-text-primary/90">
                      {siteConfig.monogram}
                    </p>
                    <p className="mt-4 max-w-[14rem] text-sm leading-relaxed text-text-secondary">
                      Full-Stack Developer based in {siteConfig.location}.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="eyebrow mb-5">About</p>
              <h2 className="display text-[clamp(2.4rem,5vw,4.2rem)]">
                {aboutContent.title}
              </h2>
              <p className="mt-6 max-w-2xl text-[1.08rem] leading-relaxed text-text-secondary">
                {aboutContent.introduction}
              </p>
            </Reveal>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {aboutContent.points.map((point, index) => (
                <Reveal key={point.title} delay={0.05 * index}>
                  <article className="border-t border-border pt-5">
                    <h3 className="font-display text-lg tracking-[-0.02em]">
                      {point.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                      {point.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
