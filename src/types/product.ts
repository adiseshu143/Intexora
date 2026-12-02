export interface Product {
  id: string;
  slug: string;
  name: string;
  category: "software" | "hardware";
  solutionId: string;
  shortDescription: string;
  description: string;
  images: string[];
  manufacturer?: string;
  modelNumber?: string;
  features?: string[];
  specifications?: {
    label: string;
    value: string;
  }[];
  applications?: string[];
  documents?: {
    title: string;
    url: string;
  }[];
  relatedProducts?: string[];
  featured: boolean;
  published: boolean;
  seoTitle: string;
  seoDescription: string;
}
