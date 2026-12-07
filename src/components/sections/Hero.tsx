"use client";

import { motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Hero() {
  const reduceMotion = useReducedMotion();

  const enter = (delay = 0) =>
    reduceMotion
      ? {
          initial: false as const,
          animate: { opacity: 1, y: 0 },
        }
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const, delay },
        };

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-end overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-32"
    >
      <div className="editorial-grid pointer-events-none absolute inset-0 opacity-70" />

      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[42%] lg:block">
        <div className="absolute inset-8 border border-border/80">
          <div className="absolute inset-6 border border-border/50" />
          <div className="absolute left-1/2 top-10 h-[calc(100%-5rem)] w-px -translate-x-1/2 bg-border" />
          <div className="absolute left-10 top-1/2 h-px w-[calc(100%-5rem)] -translate-y-1/2 bg-border" />
          <div className="absolute right-10 top-16 mono text-[0.65rem] tracking-[0.18em] text-text-secondary">
            SYS / 01
          </div>
          <div className="absolute bottom-16 left-10 max-w-[12rem]">
            <p className="mono text-[0.65rem] tracking-[0.16em] text-accent uppercase">
              Stack focus
            </p>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary">
              React · Angular · Next.js · TypeScript · Java · Spring Boot · Node.js · PostgreSQL
            </p>
          </div>
          <motion.div
            className="absolute right-14 bottom-24 h-24 w-24 border border-accent/40"
            animate={
              reduceMotion
                ? undefined
                : { rotate: [0, 90, 90, 180, 180, 270, 270, 360] }
            }
            transition={
              reduceMotion
                ? undefined
                : { duration: 18, repeat: Infinity, ease: "linear" }
            }
          />
        </div>
      </div>

      <Container className="relative z-10 w-full">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-end">
          <div className="max-w-4xl">
            <motion.p className="eyebrow mb-7" {...enter(0)}>
              {siteConfig.heroEyebrow}
            </motion.p>

            <motion.h1
              className="display text-[clamp(3.2rem,11vw,7.4rem)] text-text-primary"
              {...enter(0.08)}
            >
              <span className="block">{siteConfig.heroHeadline[0]}</span>
              <span className="block text-text-primary/92">
                {siteConfig.heroHeadline[1]}
              </span>
            </motion.h1>

            <motion.p
              className="mt-8 max-w-xl text-[1.08rem] leading-relaxed text-text-secondary"
              {...enter(0.16)}
            >
              {siteConfig.heroDescription}
            </motion.p>

            <motion.div
              className="mt-10 flex flex-wrap items-center gap-3"
              {...enter(0.24)}
            >
              <Button href="#work">Explore My Work</Button>
              <Button href="#contact" variant="secondary">
                Let&apos;s Talk
              </Button>
            </motion.div>
          </div>

          <motion.aside
            className="flex flex-col gap-6 border border-border bg-bg-secondary/70 p-6 backdrop-blur-sm"
            {...enter(0.28)}
          >
            <div className="flex items-center gap-3">
              <span className="status-dot" aria-hidden="true" />
              <p className="text-sm text-text-primary">
                {siteConfig.availability.label}
              </p>
            </div>

            <div className="hairline" />

            <div>
              <p className="eyebrow mb-2">Location</p>
              <p className="text-sm text-text-primary">{siteConfig.location}</p>
            </div>

            <div>
              <p className="eyebrow mb-2">Focus</p>
              <p className="text-sm leading-relaxed text-text-secondary">
                Modern web applications, backend systems and digital products.
              </p>
            </div>
          </motion.aside>
        </div>
      </Container>
    </section>
  );
}
