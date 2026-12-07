import { cn } from "@/lib/utils";

type ProjectPlaceholderProps = {
  title: string;
  caption?: string;
  variant?: "cover" | "phone" | "wide" | "diagram";
  className?: string;
};

export function ProjectPlaceholder({
  title,
  caption,
  variant = "cover",
  className,
}: ProjectPlaceholderProps) {
  return (
    <div
      className={cn(
        "placeholder-screen relative flex flex-col justify-between p-5",
        variant === "phone" && "aspect-[9/16] max-w-[240px]",
        variant === "cover" && "aspect-[16/10] min-h-[240px]",
        variant === "wide" && "aspect-[21/9] min-h-[200px]",
        variant === "diagram" && "aspect-[16/11] min-h-[260px]",
        className,
      )}
      role="img"
      aria-label={`${title} placeholder composition`}
    >
      <div className="relative z-10 flex items-start justify-between gap-4">
        <div>
          <p className="mono text-[0.65rem] tracking-[0.16em] text-accent uppercase">
            Placeholder
          </p>
          <p className="mt-2 max-w-[14rem] text-sm text-text-primary">{title}</p>
        </div>
        <span className="mono text-[0.65rem] text-text-secondary">IMG</span>
      </div>

      {variant === "diagram" ? (
        <div className="relative z-10 grid grid-cols-3 gap-3">
          {["Client", "API", "Data"].map((label) => (
            <div
              key={label}
              className="border border-border bg-bg-main/50 px-3 py-4 text-center"
            >
              <p className="mono text-[0.65rem] tracking-[0.14em] text-text-secondary uppercase">
                {label}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="relative z-10 space-y-2">
          <div className="h-2 w-2/5 bg-white/10" />
          <div className="h-2 w-3/5 bg-white/6" />
          <div className="h-2 w-1/3 bg-white/8" />
        </div>
      )}

      {caption ? (
        <p className="relative z-10 mt-4 text-xs text-text-secondary">{caption}</p>
      ) : null}
    </div>
  );
}
