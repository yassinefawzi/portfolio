import Image from "next/image";
import type { ReactNode } from "react";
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
  sizes,
}: {
  project: Project;
  index: number;
  variant: "cover" | "phone" | "wide" | "diagram";
  className?: string;
  sizes?: string;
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
        {image.dimensions ? (
          <Image
            src={image.src}
            alt={image.alt}
            width={image.dimensions.width}
            height={image.dimensions.height}
            sizes={sizes ?? "(max-width: 1023px) 100vw, 55vw"}
            className="block h-auto w-full"
          />
        ) : (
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
        )}
      </div>
    );
  }

  if (image?.src && image.dimensions) {
    const isPhone = variant === "phone";

    return (
      <figure
        className={cn(
          "project-frame w-full self-start overflow-hidden transition-transform duration-500 hover:-translate-y-1",
          isPhone && "max-w-[220px]",
          className,
        )}
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={image.dimensions.width}
          height={image.dimensions.height}
          sizes={isPhone ? "(max-width: 520px) 44vw, 220px" : "(max-width: 639px) 100vw, 50vw"}
          className="block h-auto w-full"
        />
        {image.caption ? (
          <figcaption className="border-t border-border bg-bg-elevated px-3 py-2 text-xs text-text-secondary">
            {image.caption}
          </figcaption>
        ) : null}
      </figure>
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

function ProjectMeta({ project, gallery, layers }: { project: Project; gallery: ReactNode; layers?: string[] }) {
  const hasPlannedWork = Boolean(project.planned?.length);

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-x-12">
      <div className="space-y-4 lg:col-span-2">
        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge status={project.status} />
          <span className="text-sm text-text-secondary">{project.role}</span>
        </div>
        <h3 className="display text-[clamp(1.8rem,3.4vw,2.8rem)]">
          {project.name}
        </h3>
        <p className="max-w-3xl text-[1.02rem] leading-relaxed text-text-secondary">
          {project.description}
        </p>
      </div>

      <div className="min-w-0 lg:col-span-2">{gallery}</div>

      <div className="lg:col-span-2">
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

      <div className={cn("grid gap-6", hasPlannedWork && "sm:grid-cols-2")}>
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

      {layers?.length ? (
        <div className="lg:col-span-2">
          <p className="eyebrow mb-3">System layers</p>
          <ul className="flex flex-wrap gap-2">
            {layers.map((layer) => (
              <li key={layer} className="mono border border-border bg-bg-elevated px-3 py-2 text-xs text-text-secondary">
                {layer}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="flex flex-wrap gap-3 pt-2 lg:col-span-2">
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

function ProjectGallery({ project }: { project: Project }) {
  return (
    <div className="space-y-4 border border-accent/25 bg-linear-to-br from-accent/15 via-accent/5 to-bg-main p-3 sm:p-5 lg:p-6">
      <p className="eyebrow flex items-center gap-3 text-accent">
        <span className="h-px w-5 bg-accent/70" aria-hidden="true" />
        Project gallery
      </p>
      {project.id === "dentisflow" ? (
        <div className="space-y-4">
          <MediaSlot
            project={project}
            index={0}
            variant="cover"
            sizes="(max-width: 1280px) 100vw, 1200px"
          />
          <div className="grid min-w-0 gap-4 sm:grid-cols-2">
            <MediaSlot project={project} index={1} variant="wide" />
            <MediaSlot project={project} index={2} variant="wide" />
          </div>
        </div>
      ) : project.id === "dima" ? (
        <div className="grid items-center gap-4 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
          <MediaSlot project={project} index={0} variant="cover" sizes="(max-width: 1023px) 100vw, 60vw" />
          <div className="mx-auto grid w-full max-w-[456px] grid-cols-2 items-start gap-3 sm:gap-4">
            <MediaSlot project={project} index={1} variant="phone" className="mx-auto" />
            <MediaSlot project={project} index={2} variant="phone" className="mx-auto" />
          </div>
        </div>
      ) : (
        <div className={cn("grid items-start gap-4", project.images.length > 1 && "sm:grid-cols-2")}>
          {project.images.map((image, index) => (
            <MediaSlot key={image.alt} project={project} index={index} variant="wide" />
          ))}
        </div>
      )}
    </div>
  );
}

export function ProjectShowcase({ project, index }: { project: Project; index: number }) {
  const layers = project.id === "java-localserver" ? ["NIO", "HTTP", "Router", "CGI"] : undefined;

  return (
    <Reveal>
      <article className="min-w-0 border border-border bg-bg-secondary/60 p-4 sm:p-6 lg:p-10">
        <p className="mono mb-6 text-xs tracking-[0.18em] text-text-secondary">
          {String(index + 1).padStart(2, "0")}
        </p>
        <ProjectMeta project={project} gallery={<ProjectGallery project={project} />} layers={layers} />
      </article>
    </Reveal>
  );
}
