import { ProcessStep } from "@/types/company";

export const PROCESS_CONFIG = {
  eyebrow: "Our Development Process",
  heading: "From Concept to Practical Delivery",
  description:
    "A structured six-stage software and engineering lifecycle designed around clear requirements, iterative validation, and dependable handover. (Workflow subject to company confirmation.)",
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    description: "Understand customer requirements, technical constraints, and business objectives.",
    icon: "search",
  },
  {
    number: "02",
    title: "Design",
    description: "Prepare UI/UX concepts, brand visuals, or technical engineering schematics.",
    icon: "pen-tool",
  },
  {
    number: "03",
    title: "Develop",
    description: "Build the software application, web platform, or custom hardware prototype.",
    icon: "code",
  },
  {
    number: "04",
    title: "Test",
    description: "Validate usability, system behavior, functional performance, and quality.",
    icon: "check-square",
  },
  {
    number: "05",
    title: "Deliver",
    description: "Deploy and hand over the agreed digital or physical solution.",
    icon: "send",
  },
  {
    number: "06",
    title: "Support",
    description: "Provide agreed post-delivery guidance, updates, and technical assistance.",
    icon: "life-buoy",
  },
];
