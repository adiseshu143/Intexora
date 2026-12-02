export interface Project {
  id: string;
  title: string;
  slug: string;
  category: "software" | "hardware";
  categoryLabel: string;
  image: string;
  imageAlt: string;
  overview: string;
  customerRequirements: string;
  technologiesUsed: string[];
  implementationDetails: string;
  gallery: string[];
  verifiedOutcomes: string[];
  relatedSolutions: string[];
  published: boolean;
}

export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  industry: string;
  category: "software" | "hardware";
  image: string;
  imageAlt: string;
  challenge: string;
  proposedSolution: string;
  implementationProcess: string[];
  verifiedOutcomes: string[];
  relatedSolutions: string[];
  published: boolean;
}
