export const expertise = [
  {
    number: "01",
    title: "Frontend Engineering",
    description:
      "Modern interfaces with React, Next.js and Angular — TypeScript-first UI architecture and responsive product experiences.",
    technologies: [
      "React",
      "Next.js",
      "Angular",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
    ],
  },
  {
    number: "02",
    title: "Backend Engineering",
    description:
      "APIs and application logic with Java, Spring Boot and Node.js — secured REST services, JWT auth and solid data modeling.",
    technologies: [
      "Java",
      "Spring Boot",
      "Node.js",
      "Go",
      "C",
      "REST APIs",
      "JWT",
      "SQL",
    ],
  },
  {
    number: "03",
    title: "Data & Infrastructure",
    description:
      "Databases, containers and Linux environments for reliable local development and production deployment.",
    technologies: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "SQLite",
      "Docker",
      "Linux",
      "Nginx",
      "Git",
      "Postman",
    ],
  },
  {
    number: "04",
    title: "Professional Strengths",
    description:
      "Problem-solving, autonomy and clear communication — shipping maintainable software with attention to detail and continuous learning.",
    technologies: [
      "Problem solving",
      "Analytical thinking",
      "Teamwork",
      "Communication",
      "Autonomy",
      "Time management",
      "Adaptability",
      "Fast learning",
      "Attention to detail",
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
