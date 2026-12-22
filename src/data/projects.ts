export type ProjectStatus = "shipped" | "in-progress" | "concept";

export type ProjectImage = {
  src: string | null;
  alt: string;
  kind: "cover" | "screen" | "placeholder";
  caption?: string;
  dimensions?: { width: number; height: number };
};

export type Project = {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  role: string;
  status: ProjectStatus;
  technologies: string[];
  contributions: string[];
  implemented: string[];
  planned?: string[];
  images: ProjectImage[];
  liveUrl?: string | null;
  githubUrl?: string | null;
  layout: "featured" | "split" | "technical";
};

export const projects: Project[] = [
  {
    id: "dentisflow",
    name: "DentisFlow Pro — Clinic Management SaaS",
    shortName: "DentisFlow",
    tagline: "Multi-tenant dental clinic platform",
    description:
      "A multi-tenant SaaS for dental and orthodontic clinics covering patients, appointments, waiting room, consultations, billing, stock, prescriptions and role-based access — with cabinet isolation and a dedicated super-admin console.",
    role: "Full-Stack SaaS Development",
    status: "shipped",
    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "Docker",
      "Nginx",
    ],
    contributions: [
      "Built the React clinic workspace for patients, appointments, billing and stock",
      "Designed multi-tenant Spring Boot APIs with JWT auth and cabinet-scoped data",
      "Modeled PostgreSQL schemas and migrations for clinics, users and clinical workflows",
      "Shipped Docker + Nginx deployment for production hosting",
    ],
    implemented: [
      "Multi-tenant cabinets with dentist, secretary and super-admin roles",
      "Patients, appointments, waiting room, consultations and treatment plans",
      "Billing, quotes, payments and inventory / stock management",
      "Prescriptions, medical acts catalog and cabinet subscription controls",
    ],
    images: [
      {
        src: "/images/projects/dentisflow/dashboard-v2.jpg",
        dimensions: { width: 1800, height: 1125 },
        alt: "DentisFlow Pro clinic dashboard",
        kind: "cover",
        caption: "Clinic dashboard",
      },
      {
        src: "/images/projects/dentisflow/billing-v2.jpg",
        dimensions: { width: 1800, height: 1125 },
        alt: "DentisFlow Pro billing module",
        kind: "screen",
        caption: "Billing & invoices",
      },
      {
        src: "/images/projects/dentisflow/stock-v2.jpg",
        dimensions: { width: 1800, height: 1125 },
        alt: "DentisFlow Pro stock management",
        kind: "screen",
        caption: "Stock & inventory",
      },
    ],
    liveUrl: null,
    githubUrl: "https://github.com/yassinefawzi/dentis-flow-pro.",
    layout: "featured",
  },
  {
    id: "dima",
    name: "DIMA — Movement & Lifestyle Platform",
    shortName: "DIMA",
    tagline: "Movement-focused digital platform",
    description:
      "A movement-focused digital platform combining fitness tracking, social experiences, group challenges and a rewards ecosystem.",
    role: "Full-Stack Development",
    status: "in-progress",
    technologies: [
      "React Native",
      "Expo",
      "TypeScript",
      "Java",
      "Spring Boot",
      "PostgreSQL",
    ],
    contributions: [
      "Cross-platform mobile application architecture with React Native and Expo",
      "Backend API design and implementation with Java and Spring Boot",
      "PostgreSQL data modeling for users, activities and social features",
      "Integration between mobile client and REST services",
    ],
    implemented: [
      "Core mobile application foundation",
      "Backend service structure and REST API endpoints",
      "Database schema for core domain entities",
      "Authentication and session handling foundations",
    ],
    planned: [
      "Expanded social experiences and group challenges",
      "Rewards ecosystem refinements",
      "Additional fitness tracking capabilities",
    ],
    images: [
      {
        src: "/images/projects/dima/website-hero.jpg",
        dimensions: { width: 1836, height: 960 },
        alt: "DIMA marketing website landing page",
        kind: "cover",
        caption: "Marketing website landing page",
      },
      {
        src: "/images/projects/dima/screen-home.png",
        dimensions: { width: 407, height: 886 },
        alt: "DIMA home dashboard mobile screen",
        kind: "screen",
        caption: "Home dashboard",
      },
      {
        src: "/images/projects/dima/screen-profile.png",
        dimensions: { width: 407, height: 886 },
        alt: "DIMA profile mobile screen",
        kind: "screen",
        caption: "Profile",
      },
    ],
    liveUrl: null,
    githubUrl: null,
    layout: "featured",
  },
  {
    id: "01blog",
    name: "01Blog — Social Blogging Platform",
    shortName: "01Blog",
    tagline: "Social blogging for learning communities",
    description:
      "A social blogging platform where users share posts, follow peers, like and comment, receive notifications and report content — with an admin dashboard for moderation and user management.",
    role: "Full-Stack Development",
    status: "shipped",
    technologies: [
      "Angular",
      "TypeScript",
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "Docker",
    ],
    contributions: [
      "Angular frontend with Material UI for feed, profiles, auth and admin flows",
      "Spring Boot REST API with JWT authentication and role-based access",
      "PostgreSQL data model for users, posts, likes, comments, subscriptions and reports",
      "Docker Compose setup for PostgreSQL, backend and frontend services",
    ],
    implemented: [
      "User registration, login and JWT-secured sessions",
      "Post creation with media, infinite-scroll feed, likes and comments",
      "Follow / unfollow, notifications and content reporting",
      "Admin dashboard for users, posts and report moderation",
    ],
    images: [
      {
        src: "/images/projects/01blog/login-cover.jpg",
        dimensions: { width: 1440, height: 900 },
        alt: "01Blog login and marketing landing screen",
        kind: "cover",
        caption: "Auth landing",
      },
      {
        src: "/images/projects/01blog/feed-interface.jpg",
        dimensions: { width: 1440, height: 900 },
        alt: "01Blog social feed interface",
        kind: "screen",
        caption: "Social feed",
      },
    ],
    liveUrl: null,
    githubUrl: "https://github.com/yassinefawzi/01Blog",
    layout: "split",
  },
  {
    id: "java-localserver",
    name: "LocalServer — Java NIO HTTP Engine",
    shortName: "LocalServer",
    tagline: "Single-threaded HTTP/1.1 from scratch",
    description:
      "A zero-dependency HTTP/1.1 web server built from scratch in Java with a single-threaded Reactor loop, non-blocking NIO multiplexing, virtual hosts, CGI, uploads, sessions and a live metrics dashboard.",
    role: "Systems & Backend Engineering",
    status: "shipped",
    technologies: ["Java", "NIO", "HTTP/1.1", "CGI", "Makefile"],
    contributions: [
      "Built a single-threaded Reactor event loop with java.nio Selector (epoll)",
      "Implemented a streaming HTTP/1.1 parser with Keep-Alive and chunked bodies",
      "Added multi-port virtual hosting, Nginx-style config, uploads and autoindex",
      "Shipped async multi-engine CGI and a live /status telemetry dashboard",
    ],
    implemented: [
      "GET, POST and DELETE with persistent connections and Host header routing",
      "Multipart uploads, directory listing, redirects and custom error pages",
      "CGI for Python, Perl, Bash and compiled executables",
      "Path-traversal protection, body limits and crash-isolated connections",
    ],
    images: [
      {
        src: "/images/projects/localserver/home-v2.jpg",
        dimensions: { width: 1800, height: 1125 },
        alt: "LocalServer homepage demo",
        kind: "cover",
        caption: "Server demo home",
      },
      {
        src: "/images/projects/localserver/status-v2.jpg",
        dimensions: { width: 1800, height: 1125 },
        alt: "LocalServer live metrics dashboard",
        kind: "screen",
        caption: "Live /status metrics",
      },
    ],
    liveUrl: null,
    githubUrl: "https://github.com/yassinefawzi/java-localserver",
    layout: "technical",
  },
];
