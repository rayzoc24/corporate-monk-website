export const siteName = "Corporate Monk";
export const frameworkName = "Coherence";
export const productName = "TSE: The Karma Explorer";
export const tagline =
  "Understand yourself. Understand your environment. Discover your coherence.";

export const navItems = [
  { label: "Home", href: "/" },
  { label: "The Philosophy", href: "/philosophy" },
  { label: "The Framework", href: "/framework" },
  { label: "Applications", href: "/applications" },
  { label: "Assessment", href: "/assessment" },
  { label: "Research", href: "/research" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export type NavItem = (typeof navItems)[number];
