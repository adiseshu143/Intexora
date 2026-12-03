export interface NavLinkItem {
  label: string;
  href: string;
}

export interface SocialLink {
  platform: "LinkedIn" | "Instagram" | "YouTube" | "X";
  href: string;
  label: string;
}

export interface PartnerLogo {
  id: string;
  name: string;
  logoUrl: string;
  href?: string;
  published: boolean;
}

export interface CompanyStat {
  id: string;
  value: number;
  suffix: string;
  label: string;
  published: boolean;
}

export interface TestimonialItem {
  id: string;
  customerName: string;
  companyName: string;
  designation: string;
  feedback: string;
  logoUrl?: string;
  published: boolean;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: "search" | "pen-tool" | "code" | "check-square" | "send" | "life-buoy";
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  icon: "layers" | "cpu" | "target" | "shield" | "check" | "message";
}

export interface IndustryItem {
  id: string;
  number: string;
  name: string;
  shortTitle: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  icon: "monitor" | "home" | "cpu" | "factory" | "zap" | "briefcase";
  relatedSolutionHref: string;
  relatedSolutionLabel: string;
}

export interface FAQItem {
  id: string;
  category:
    | "General Questions"
    | "Software Questions"
    | "Hardware Questions"
    | "Project Development Questions"
    | "Quotation and Enquiry Questions";
  question: string;
  answer: string;
}

export interface CompanyInfo {
  name: string;
  shortWordmark: string;
  officialWebsiteUrl: string;
  tagline: string;
  positioningStatement: string;
  description: string;
  footerDescription: string;
  copyrightText: string;
  verificationNotes: string[];
  contact: {
    email: string;
    phone: string | null;
    address: string | null;
    whatsappNumber: string | null;
    businessHours: string | null;
  };
  socialLinks: SocialLink[];
  hero: {
    eyebrow: string;
    headlinePrefix: string;
    headlineHighlight: string;
    headlineSuffix: string;
    description: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    capabilities: { title: string; subtitle: string; icon: "sparkles" | "cpu" | "layers" }[];
  };
  about: {
    label: string;
    heading: string;
    verifiedSummary: string;
    proposedPositioning: string;
    image: string;
    imageAlt: string;
    pillars: {
      id: string;
      title: string;
      description: string;
      statusNote?: string;
      icon: "target" | "eye" | "diamond";
    }[];
  };
}
