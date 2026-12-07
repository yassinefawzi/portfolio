import type { SimpleIcon } from "simple-icons";
import {
  siCss,
  siDocker,
  siHtml5,
  siJavascript,
  siLinux,
  siNextdotjs,
  siNginx,
  siOpenjdk,
  siPostgresql,
  siReact,
  siSpringboot,
  siTypescript,
} from "simple-icons";

type TechIconProps = {
  name: string;
};

function BrandIcon({ icon }: { icon: SimpleIcon }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-3.5 w-3.5 shrink-0"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d={icon.path} />
    </svg>
  );
}

function PathIcon({ d }: { d: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-3.5 w-3.5 shrink-0"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

const brandIcons: Record<string, SimpleIcon> = {
  React: siReact,
  "Next.js": siNextdotjs,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  HTML: siHtml5,
  CSS: siCss,
  Java: siOpenjdk,
  "Spring Boot": siSpringboot,
  PostgreSQL: siPostgresql,
  Docker: siDocker,
  Linux: siLinux,
  Nginx: siNginx,
};

const fallbackPaths: Record<string, string> = {
  "REST APIs":
    "M4 6h16v2H4zm0 5h16v2H4zm0 5h10v2H4zm11.5-.5L20 12l-4.5-3.5V10h-3v4h3z",
  Deployment:
    "M12 2 3 7v10l9 5 9-5V7l-9-5zm0 2.18 6.72 3.73v.04L12 11.68 5.28 7.95v-.04L12 4.18zM4.8 9.52l6 3.33v6.97l-6-3.33V9.52zm8.4 10.3v-6.97l6-3.33v6.97l-6 3.33z",
  "Server management":
    "M3 4h18v5H3V4zm0 7h18v5H3v-5zm0 7h18v5H3v-5zm3 1.75a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zm0-7a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zm0-7a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5z",
  "Requirements analysis":
    "M6 2h9l5 5v15H6V2zm8 1.5V8h4.5L14 3.5zM8 11h8v1.5H8V11zm0 3.5h8V16H8v-1.5zm0 3.5h5.5V18H8v-1.5z",
  "System integration":
    "M3 7h6v2H5v6h4v2H3V7zm12 0h6v10h-6v-2h4V9h-4V7zM9.5 11h5v2h-5v-2z",
  "Application maintenance":
    "M19.14 12.94c.04-.31.06-.63.06-.94s-.02-.63-.06-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96a7.1 7.1 0 0 0-1.63-.94l-.36-2.54a.48.48 0 0 0-.48-.41h-3.84a.48.48 0 0 0-.48.41l-.36 2.54c-.59.24-1.13.55-1.63.94l-2.39-.96a.49.49 0 0 0-.59.22L2.74 8.87a.48.48 0 0 0 .12.61l2.03 1.58c-.04.31-.06.63-.06.94s.02.63.06.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.10.0.1.2.59.22l2.39-.96c.5.39 1.04.7 1.63.94l.36 2.54c.10.0.0.5.48.41h3.84c.24 0 .44-.17.48-.41l.36-2.54c.59-.24 1.13-.55 1.63-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32a.49.49 0 0 0-.12-.61l-2.03-1.58zM12 15.6A3.6 3.6 0 1 1 12 8.4a3.6 3.6 0 0 1 0 7.2z",
};

export function TechIcon({ name }: TechIconProps) {
  const brand = brandIcons[name];
  if (brand) return <BrandIcon icon={brand} />;

  const path = fallbackPaths[name];
  if (path) return <PathIcon d={path} />;

  return null;
}
