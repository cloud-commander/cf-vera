import type { NavItem } from "@/types";

export const MAIN_NAV: NavItem[] = [
  { label: "Narrative", href: "/about" },
  { label: "Wealth", href: "#", isDemo: true },
  { label: "Corporate", href: "#", isDemo: true },
  { label: "Private Banking", href: "#", isDemo: true },
  { label: "Insights", href: "#", isDemo: true },
];

export const FOOTER_SECTIONS = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "#", isDemo: true },
      { label: "Careers", href: "#", isDemo: true },
      { label: "Press & Media", href: "#", isDemo: true },
      { label: "Investor Relations", href: "#", isDemo: true },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Wealth Management", href: "#", isDemo: true },
      { label: "Corporate Advisory", href: "#", isDemo: true },
      { label: "Private Banking", href: "#", isDemo: true },
      { label: "Fintech Integration", href: "#", isDemo: true },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "#", isDemo: true },
      { label: "Terms of Service", href: "#", isDemo: true },
      { label: "Cookie Settings", href: "#", isDemo: true },
      { label: "Security", href: "#", isDemo: true },
    ],
  },
];
