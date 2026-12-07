import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? <p className="eyebrow mb-5">{eyebrow}</p> : null}
      <h2 className="display text-[clamp(2.4rem,5vw,4.4rem)] text-text-primary">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 max-w-2xl text-[1.05rem] leading-relaxed text-text-secondary">
          {description}
        </p>
      ) : null}
    </div>
  );
}
