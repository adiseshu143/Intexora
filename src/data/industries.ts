import { IndustryItem } from "@/types/company";

export const INDUSTRIES_CONFIG = {
  eyebrow: "Industries & Applications",
  heading: "Practical Applications Across Sectors",
  description:
    "Suggested application domains where Intexora's software and hardware engineering capabilities align with real operational needs. (Domain applicability confirmed per project.)",
};

export const INDUSTRIES: IndustryItem[] = [
  {
    id: "ind-it",
    name: "Information Technology & Digital Business",
    description:
      "Responsive corporate websites, custom web portals, and visual identity systems built for modern service organizations.",
    icon: "monitor",
    relatedSolutionHref: "/solutions/software/website-development",
    relatedSolutionLabel: "Website Development",
  },
  {
    id: "ind-smart-homes",
    name: "Smart Homes & Residential Spaces",
    description:
      "Intuitive home automation controllers, smart switches, and companion mobile interfaces for connected living.",
    icon: "home",
    relatedSolutionHref: "/solutions/hardware/home-automation",
    relatedSolutionLabel: "Home Automation",
  },
  {
    id: "ind-electronics",
    name: "Electronics & Product Prototyping",
    description:
      "Embedded microcontroller boards, custom circuit modules, and PCB design support for electronic product teams.",
    icon: "cpu",
    relatedSolutionHref: "/solutions/hardware/embedded-systems",
    relatedSolutionLabel: "Embedded Systems",
  },
  {
    id: "ind-manufacturing",
    name: "Manufacturing & Mechanical Engineering",
    description:
      "Customized mechanical enclosures, brackets, CAD models, and precision hardware assemblies.",
    icon: "factory",
    relatedSolutionHref: "/solutions/hardware/custom-mechanical",
    relatedSolutionLabel: "Customized Mechanical",
  },
  {
    id: "ind-automation",
    name: "Connected Monitoring & Automation",
    description:
      "IoT sensor deployments, telemetry gateways, and integrated monitoring applications for operational visibility.",
    icon: "zap",
    relatedSolutionHref: "/solutions/hardware/iot",
    relatedSolutionLabel: "IoT Solutions",
  },
  {
    id: "ind-business-ops",
    name: "Business Operations & Brand Communication",
    description:
      "Tailored internal applications, brand guidelines, and brochure/graphic collateral that unify company communications.",
    icon: "briefcase",
    relatedSolutionHref: "/solutions/software/application-development",
    relatedSolutionLabel: "Application Development",
  },
];
