/**
 * Shared TypeScript types
 */

export interface NavItem {
  label: string;
  href: string;
  isDemo?: boolean;
}

export interface Stat {
  label: string;
  value: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
  delay?: number;
}
