import Image from "next/image";
import type { Project } from "@/data/projects";
import { Button } from "@/components/ui/Button";
import { ProjectPlaceholder } from "@/components/projects/ProjectPlaceholder";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

function StatusBadge({ status }: { status: Project["status"] }) {
  const labels = {
    shipped: "Shipped",
    "in-progress": "In progress",
    concept: "Editable entry",
  };

  return (
    <span className="mono inline-flex items-center border border-border px-2.5 py-1 text-[0.65rem] tracking-[0.14em] text-text-secondary uppercase">
      {labels[status]}
    </span>
  );
}

function MediaSlot({
  project,
  index,
  variant,
  className,
}: {
  project: Project;
  index: number;
  variant: "cover" | "phone" | "wide" | "diagram";
  className?: string;
}) {
  const image = project.images[index];

  if (image?.src && variant === "cover") {
    const hostLabel =
      project.id === "dentisflow"
        ? "dentisflow.pro"
        : project.id === "dima"
          ? "dimant7arko.tech"
          : project.id === "01blog"
            ? "01blog.app"
            : project.id === "java-localserver"
              ? "127.0.0.1:8080"
              : `${project.shortName.toLowerCase().replace(/\s+/g, "")}.app`;

    return (
      <div
        className={cn(
          "overflow-hidden border border-border bg-bg-main transition-transform duration-500 hover:-translate-y-1",
          className,
        )}
      >
        <div className="flex items-center gap-2 border-b border-border bg-bg-elevated px-3 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="ml-2 flex-1 truncate border border-border bg-bg-main px-3 py-1 mono text-[0.65rem] tracking-[0.08em] text-text-secondary">
            {hostLabel}
          </span>
        </div>
        <div className="relative aspect-[16/9] bg-bg-main">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
            priority={index === 0}
          />
        </div>
      </div>
    );
  }

  if (image?.src) {
    const frameClass =
      variant === "phone"
        ? "aspect-[9/16] max-w-[240px] bg-bg-main"
        : variant === "wide"
          ? "aspect-[16/10] min-h-[200px]"
          : "aspect-[16/11] min-h-[260px]";

    return (
      <div
        className={cn(
          "project-frame overflow-hidden transition-transform duration-500 hover:-translate-y-1",
          frameClass,
          className,
        )}
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={variant === "phone" ? 540 : 1440}
          height={variant === "phone" ? 960 : 900}
          className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <ProjectPlaceholder
      title={project.shortName}
      caption={image?.caption}
      variant={variant}
      className={cn("transition-transform duration-500 hover:-translate-y-1", className)}
    />
  );
}

function ProjectMeta({ project }: { project: Project }) {
  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge status={project.status} />
          <span className="text-sm text-text-secondary">{project.role}</span>
        </div>
        <h3 className="display text-[clamp(1.8rem,3.4vw,2.8rem)]">
          {project.name}
        </h3>
        <p className="max-w-xl text-[1.02rem] leading-relaxed text-text-secondary">
          {project.description}
        </p>
      </div>

      <div>
        <p className="eyebrow mb-3">Technology</p>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="border border-border bg-bg-elevated px-3 py-1.5 text-sm text-text-secondary"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div>
        <p className="eyebrow mb-3">Technical contributions</p>
        <ul className="space-y-2.5">
          {project.contributions.map((item) => (
            <li
              key={item}
              className="flex gap-3 text-sm leading-relaxed text-text-secondary"
            >
              <span className="mt-2 h-1 w-1 shrink-0 bg-accent" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <p className="eyebrow mb-3">Implemented</p>
          <ul className="space-y-2">
            {project.implemented.map((item) => (
              <li key={item} className="text-sm text-text-secondary">
                {item}
              </li>
            ))}
          </ul>
        </div>
        {project.planned?.length ? (
          <div>
            <p className="eyebrow mb-3">Planned</p>
            <ul className="space-y-2">
              {project.planned.map((item) => (
                <li key={item} className="text-sm text-text-secondary">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>

      <div className="flex flex-wrap gap-3 pt-2">
        {project.liveUrl ? (
          <Button href={project.liveUrl} target="_blank" rel="noopener noreferrer">
            View live
          </Button>
        ) : (
          <Button href="#contact" variant="secondary">
            Discuss this project
          </Button>
        )}
        {project.githubUrl ? (
          <Button
            href={project.githubUrl}
            variant="ghost"
            target="_blank"
            rel="noopener noreferrer"
          >
            View code →
          </Button>
        ) : null}
      </div>
    </div>
  );
}

export function ProjectShowcase({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  if (project.layout === "featured") {
    const secondaryVariant = project.id === "dentisflow" ? "wide" : "phone";

    return (
      <Reveal>
        <article className="border border-border bg-bg-secondary/60">
          <div className="grid gap-0 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="border-b border-border p-4 sm:p-6 lg:border-r lg:border-b-0">
              <MediaSlot project={project} index={0} variant="cover" />
              <div
                className={cn(
                  "mt-4 grid gap-4",
                  secondaryVariant === "phone" ? "grid-cols-2" : "grid-cols-1 sm:grid-cols-2",
                )}
              >
                <MediaSlot
                  project={project}
                  index={1}
                  variant={secondaryVariant}
                  className={secondaryVariant === "phone" ? "mx-auto" : undefined}
                />
                <MediaSlot
                  project={project}
                  index={2}
                  variant={secondaryVariant}
                  className={secondaryVariant === "phone" ? "mx-auto" : undefined}
                />
              </div>
            </div>
            <div className="p-6 sm:p-8 lg:p-10">
              <p className="mono mb-6 text-xs tracking-[0.18em] text-text-secondary">
                0{index + 1}
              </p>
              <ProjectMeta project={project} />
            </div>
          </div>
        </article>
      </Reveal>
    );
  }

  if (project.layout === "technical") {
    const layers =
      project.id === "java-localserver"
        ? ["NIO", "HTTP", "Router", "CGI"]
        : ["REST", "Auth", "DB", "Deploy"];

    return (
      <Reveal delay={0.05}>
        <article className="grid gap-8 border border-border bg-bg-secondary/40 p-6 sm:p-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 lg:p-10">
          <div>
            <p className="mono mb-6 text-xs tracking-[0.18em] text-text-secondary">
              0{index + 1}
            </p>
            <ProjectMeta project={project} />
          </div>
          <div className="flex flex-col justify-center gap-4">
            <MediaSlot
              project={project}
              index={0}
              variant={project.images[0]?.src ? "cover" : "diagram"}
            />
            {project.images[1]?.src ? (
              <MediaSlot project={project} index={1} variant="wide" />
            ) : null}
            <div className="grid grid-cols-2 gap-3">
              {layers.map((label) => (
                <div
                  key={label}
                  className="border border-border bg-bg-elevated px-4 py-5"
                >
                  <p className="mono text-[0.65rem] tracking-[0.16em] text-accent uppercase">
                    Layer
                  </p>
                  <p className="mt-2 text-sm text-text-primary">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </article>
      </Reveal>
    );
  }

  return (
    <Reveal delay={0.08}>
      <article className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div className={cn(index % 2 === 1 && "lg:order-2")}>
          <MediaSlot project={project} index={0} variant="wide" />
          <div className="mt-4">
            <MediaSlot project={project} index={1} variant="cover" />
          </div>
        </div>
        <div className={cn(index % 2 === 1 && "lg:order-1")}>
          <p className="mono mb-6 text-xs tracking-[0.18em] text-text-secondary">
            0{index + 1}
          </p>
          <ProjectMeta project={project} />
        </div>
      </article>
    </Reveal>
  );
}
