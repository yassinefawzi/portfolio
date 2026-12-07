export const siteConfig = {
  name: "Yassine",
  monogram: "Y",
  title: "Full-Stack Developer | Building Modern Digital Products",
  description:
    "Full-Stack Developer specializing in React, Next.js, TypeScript, Java and Spring Boot. Building modern web applications and reliable software systems.",
  url: "https://portfolio-lime-phi-76.vercel.app",
  location: "Morocco",
  availability: {
    status: "available" as "available" | "limited" | "unavailable",
    label: "Available for new projects",
  },
  headline: "Engineering Digital Products. Building What Matters.",
  heroEyebrow: "FULL-STACK DEVELOPER · SOFTWARE ENGINEERING",
  heroHeadline: ["Engineering", "Digital Products."],
  heroDescription:
    "I build modern web applications, robust backend systems and digital products that solve real problems.",
  supportingDescription:
    "I design and develop modern digital experiences, scalable backend systems and reliable web applications. From the first architectural decision to the final deployment, I turn ideas into working software.",
  email: "fawziyassine0@gmail.com",
  /** Local Morocco number; WhatsApp uses E.164 without +. */
  phone: "0613601000",
  whatsappE164: "212613601000",
  portrait: "/images/portrait.webp" as string | null,
  /** Update once per year, or wire to your deploy pipeline. */
  copyrightYear: 2026,
} as const;

export type SiteConfig = typeof siteConfig;
