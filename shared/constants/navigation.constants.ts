import type { NavItem, SocialLink } from "@/shared/types/navigation.types";

export const navItems: readonly NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const socialLinks: readonly SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/mch-fauzy",
    target: "_blank",
    rel: "noreferrer",
    icon: "/icons/github.svg",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mch-fauzy-11b1471a5fa/",
    target: "_blank",
    rel: "noreferrer",
    icon: "/icons/linkedin.svg",
  },
  { label: "Email", href: "mailto:mufa.work@gmail.com", icon: "/icons/gmail.svg" },
];
