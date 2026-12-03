export type SolutionCategory = "software" | "hardware";

export type SolutionIconName =
  | "code"
  | "smartphone"
  | "bezier"
  | "palette"
  | "network"
  | "home-signal"
  | "cpu"
  | "bolt"
  | "gears"
  | "diagram"
  | "globe"
  | "sparkles"
  | "layers"
  | "wifi"
  | "home"
  | "zap"
  | "cog"
  | "circuit";

export interface Solution {
  id: string;
  slug: string;
  name: string;
  category: SolutionCategory;
  categoryLabel: string;
  shortDescription: string;
  description: string;
  heroImage: string;
  heroImageAlt: string;
  gallery?: string[];
  icon: SolutionIconName;
  capabilities: string[];
  features: string[];
  benefits: string[];
  applications: string[];
  specifications?: {
    label: string;
    value: string;
  }[];
  documents?: {
    title: string;
    url: string;
  }[];
  faq?: {
    question: string;
    answer: string;
  }[];
  relatedSolutions: string[];
  provisionalNote?: string;
  featured: boolean;
  published: boolean;
  seoTitle: string;
  seoDescription: string;
}

export interface PrimaryCategoryOverview {
  id: SolutionCategory;
  title: string;
  eyebrow: string;
  description: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  href: string;
}
