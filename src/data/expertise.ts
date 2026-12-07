export const expertise = [
  {
    number: "01",
    title: "Frontend Engineering",
    description:
      "React, Next.js, TypeScript, responsive interfaces and frontend architecture.",
    technologies: ["React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS"],
  },
  {
    number: "02",
    title: "Backend Engineering",
    description:
      "Java, Spring Boot, REST APIs, application logic and PostgreSQL.",
    technologies: ["Java", "Spring Boot", "REST APIs", "PostgreSQL"],
  },
  {
    number: "03",
    title: "Systems & Infrastructure",
    description:
      "Linux, Docker, Nginx, deployment and server administration.",
    technologies: ["Docker", "Linux", "Nginx", "Deployment", "Server management"],
  },
  {
    number: "04",
    title: "Product Development",
    description:
      "Turning requirements into functional software, integrating systems and maintaining applications.",
    technologies: [
      "Requirements analysis",
      "System integration",
      "Application maintenance",
    ],
  },
] as const;

export const approach = [
  {
    number: "01",
    title: "Understand",
    description:
      "Understand the problem, requirements and desired outcome.",
  },
  {
    number: "02",
    title: "Architect",
    description:
      "Plan the system structure, technologies and implementation.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "Develop, integrate and refine the application.",
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "Test, deploy and maintain the finished product.",
  },
] as const;

export const aboutContent = {
  title: "More Than Just Writing Code.",
  introduction:
    "I enjoy working across the entire development process: understanding the problem, designing the architecture, building the interface, implementing the backend and getting the application running reliably.",
  points: [
    {
      title: "Practical engineering",
      description:
        "I focus on solutions that are maintainable, reliable and aligned with real product needs.",
    },
    {
      title: "Problem solving",
      description:
        "I break down complex requirements into clear technical decisions and workable systems.",
    },
    {
      title: "Full-stack development",
      description:
        "I work across frontend, backend and infrastructure to deliver cohesive digital products.",
    },
    {
      title: "Continuous learning",
      description:
        "I keep refining how I design, build and ship software as tools and requirements evolve.",
    },
  ],
} as const;
