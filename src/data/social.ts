import { siteConfig } from "@/data/site";

export const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/yassine-fawzi-14036520b",
    external: true,
  },
  {
    label: "GitHub",
    href: "https://github.com/yassinefawzi",
    external: true,
  },
  {
    label: "Email",
    href: `mailto:${siteConfig.email}`,
    external: false,
  },
] as const;

export type SocialLink = (typeof socialLinks)[number];
