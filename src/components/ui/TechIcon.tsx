import type { SimpleIcon } from "simple-icons";
import {
  siAngular,
  siC,
  siCss,
  siDocker,
  siGit,
  siGo,
  siHtml5,
  siJavascript,
  siJsonwebtokens,
  siLinux,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNginx,
  siNodedotjs,
  siOpenjdk,
  siPostgresql,
  siPostman,
  siReact,
  siSpringboot,
  siSqlite,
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
  Angular: siAngular,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  HTML: siHtml5,
  HTML5: siHtml5,
  CSS: siCss,
  CSS3: siCss,
  Java: siOpenjdk,
  "Spring Boot": siSpringboot,
  "Node.js": siNodedotjs,
  Go: siGo,
  C: siC,
  PostgreSQL: siPostgresql,
  MySQL: siMysql,
  MongoDB: siMongodb,
  SQLite: siSqlite,
  Docker: siDocker,
  Linux: siLinux,
  Nginx: siNginx,
  Git: siGit,
  Postman: siPostman,
  JWT: siJsonwebtokens,
};

const fallbackPaths: Record<string, string> = {
  "REST APIs":
    "M4 6h16v2H4zm0 5h16v2H4zm0 5h10v2H4zm11.5-.5L20 12l-4.5-3.5V10h-3v4h3z",
  SQL: "M4 5h16v3H4V5zm0 5h16v3H4v-3zm0 5h10v3H4v-3z",
  "Problem solving":
    "M12 2a7 7 0 0 1 7 7c0 2.6-1.4 4.8-3.5 6l-.5 3h-6l-.5-3A7 7 0 0 1 5 9a7 7 0 0 1 7-7zm-2 18h4v2h-4v-2z",
  "Analytical thinking":
    "M4 19h16v2H4v-2zm2-3 3-7 3 4 3-6 3 9H6z",
  Teamwork:
    "M8 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm8 0a3 3 0 1 1 0-6 3 3 0 0 1 0 6zM4 20v-1a5 5 0 0 1 8-4 5 5 0 0 1 8 4v1H4z",
  Communication:
    "M4 4h16v12H7l-3 3V4zm3 4v2h10V8H7zm0 4v2h7v-2H7z",
  Autonomy:
    "M12 2 4 6v6c0 5 3.4 9.4 8 10 4.6-.6 8-5 8-10V6l-8-4zm0 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6z",
  "Time management":
    "M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm1 5h-2v6l5 3 1-1.7-4-2.3V7z",
  Adaptability:
    "M7 7h5l-1.5-1.5L12 4l4 4-4 4-1.5-1.5L12 9H7V7zm10 8h-5l1.5 1.5L12 20l-4-4 4-4 1.5 1.5L12 15h5v2z",
  "Fast learning":
    "M5 4h14v2H5V4zm2 4h10v2H7V8zm-2 4h14v2H5v-2zm2 4h10v2H7v-2zm7 3-3 3-3-3h6z",
  "Attention to detail":
    "M10 4h4v2h-4V4zm-6 4h16v2H4V8zm2 4h12v2H6v-2zm2 4h8v2H8v-2zm2 4h4v2h-4v-2z",
};

export function TechIcon({ name }: TechIconProps) {
  const brand = brandIcons[name];
  if (brand) return <BrandIcon icon={brand} />;

  const path = fallbackPaths[name];
  if (path) return <PathIcon d={path} />;

  return null;
}
