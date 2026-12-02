export interface EnquiryPayload {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  category: "software" | "hardware";
  solutionSlug: string;
  solutionName: string;
  requirements: string;
  budget: string;
  timeline: string;
  additionalMessage: string;
  website?: string;
  submittedAt?: number;
}
