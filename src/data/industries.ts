import { IndustryItem } from "@/types/company";

export const INDUSTRIES_CONFIG = {
  eyebrow: "INDUSTRIES & APPLICATIONS",
  heading: "Practical Applications Across Sectors",
  description:
    "Discover how our software and engineering capabilities address practical requirements across different industries.",
};

export const INDUSTRIES: IndustryItem[] = [
  {
    id: "ind-it",
    number: "01",
    name: "Information Technology & Digital Business",
    shortTitle: "IT & Digital Business",
    description:
      "Responsive corporate websites, custom web portals, and visual identity systems built for modern service organizations.",
    imageSrc: "/images/industries/digital-business.webp",
    imageAlt:
      "3D orange-and-white composition of desktop interfaces, laptop portal screens, and web wireframe windows for digital business",
    icon: "monitor",
    relatedSolutionHref: "/solutions/software/website-development",
    relatedSolutionLabel: "Website Development",
  },
  {
    id: "ind-smart-homes",
    number: "02",
    name: "Smart Homes & Residential Spaces",
    shortTitle: "Smart Homes",
    description:
      "Intuitive home automation controllers, smart switches, and companion mobile interfaces for connected living.",
    imageSrc: "/images/industries/smart-home.webp",
    imageAlt:
      "3D smart home control panel, smart wireless switches, and ambient automation sensor hardware in orange and white",
    icon: "home",
    relatedSolutionHref: "/solutions/hardware/home-automation",
    relatedSolutionLabel: "Home Automation",
  },
  {
    id: "ind-electronics",
    number: "03",
    name: "Electronics & Product Prototyping",
    shortTitle: "Electronics & Prototyping",
    description:
      "Embedded microcontroller boards, custom circuit modules, and PCB design support for electronic product teams.",
    imageSrc: "/images/industries/electronics-prototyping.webp",
    imageAlt:
      "3D orange-and-white electronic circuit boards, embedded microcontroller unit, and hardware prototyping visualization",
    icon: "cpu",
    relatedSolutionHref: "/solutions/hardware/embedded-systems",
    relatedSolutionLabel: "Embedded Systems",
  },
  {
    id: "ind-manufacturing",
    number: "04",
    name: "Manufacturing & Mechanical Engineering",
    shortTitle: "Mechanical Engineering",
    description:
      "Customized mechanical enclosures, brackets, CAD models, and precision hardware assemblies.",
    imageSrc: "/images/industries/mechanical-engineering.webp",
    imageAlt:
      "3D orange-anodized precision gears, CNC mounting brackets, and CAD wireframe enclosure assembly",
    icon: "factory",
    relatedSolutionHref: "/solutions/hardware/custom-mechanical",
    relatedSolutionLabel: "Customized Mechanical",
  },
  {
    id: "ind-automation",
    number: "05",
    name: "Connected Monitoring & Automation",
    shortTitle: "IoT & Monitoring",
    description:
      "IoT sensor deployments, telemetry gateways, and integrated monitoring applications for operational visibility.",
    imageSrc: "/images/industries/iot-monitoring.webp",
    imageAlt:
      "3D industrial IoT gateway router connected with wireless monitoring sensor nodes and antennas",
    icon: "zap",
    relatedSolutionHref: "/solutions/hardware/iot",
    relatedSolutionLabel: "IoT Solutions",
  },
  {
    id: "ind-business-ops",
    number: "06",
    name: "Business Operations & Brand Communication",
    shortTitle: "Business Operations",
    description:
      "Tailored internal applications, brand guidelines, and brochure/graphic collateral that unify company communications.",
    imageSrc: "/images/industries/business-communication.webp",
    imageAlt:
      "3D mobile application dashboards and connected enterprise brand interface screens in orange and white",
    icon: "briefcase",
    relatedSolutionHref: "/solutions/software/application-development",
    relatedSolutionLabel: "Application Development",
  },
];
