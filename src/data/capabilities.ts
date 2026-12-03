export type CapabilityGridArea =
  | "customized"
  | "integration"
  | "customer"
  | "cross"
  | "quality"
  | "communication";

export type CapabilityVariant = "tall" | "wide" | "compact";

export type CapabilityTheme =
  | "white"
  | "orange"
  | "light-orange"
  | "soft-peach"
  | "light-gray";

export interface CapabilityCardProps {
  id: string;
  number: string;
  kicker: string;
  title: string;
  description: string;
  footnote?: string;
  gridArea: CapabilityGridArea;
  variant: CapabilityVariant;
  theme: CapabilityTheme;
  typoLayout?: "display-top" | "split" | "accent-bar" | "corner-numeral";
  emailHighlight?: string;
}

export const CAPABILITIES_CONFIG = {
  eyebrow: "WHY INTEXORA",
  heading: "Unified Digital Craft & Practical Engineering",
  description:
    "A disciplined technology approach centered around clear requirements, combined software-hardware execution, and transparent communication.",
};

export const CAPABILITY_CARDS: CapabilityCardProps[] = [
  {
    id: "custom-fit",
    number: "01",
    kicker: "CUSTOM FIT",
    title: "Customized Solutions",
    description:
      "Both software interfaces and hardware assemblies are scoped directly around your operational workflow rather than rigid one-size templates.",
    footnote: "SOFTWARE & HARDWARE ARCHITECTURE",
    gridArea: "customized",
    variant: "tall",
    theme: "light-orange",
    typoLayout: "display-top",
  },
  {
    id: "unified-domains",
    number: "02",
    kicker: "UNIFIED SYSTEMS",
    title: "Digital & Engineering Integration",
    description:
      "Connect physical IoT devices, embedded systems, and custom electronics seamlessly with web portals and mobile applications.",
    footnote: "CONNECTED DEVICE ECOSYSTEMS",
    gridArea: "integration",
    variant: "wide",
    theme: "orange",
    typoLayout: "split",
  },
  {
    id: "requirement-led",
    number: "03",
    kicker: "REQUIREMENT LED",
    title: "Customer-Focused Development",
    description:
      "Every milestone starts from documented business and technical requirements, giving stakeholders clear visibility at each review stage.",
    gridArea: "customer",
    variant: "compact",
    theme: "white",
    typoLayout: "accent-bar",
  },
  {
    id: "technical-breadth",
    number: "04",
    kicker: "FULL SPECTRUM",
    title: "Cross-Disciplinary Capabilities",
    description:
      "From brand identity and responsive websites to embedded microcontrollers, mechanical enclosures, and PCB design support.",
    gridArea: "cross",
    variant: "compact",
    theme: "soft-peach",
    typoLayout: "corner-numeral",
  },
  {
    id: "quality-minded",
    number: "05",
    kicker: "TEST & VALIDATION",
    title: "Quality-Focused Implementation",
    description:
      "Structured testing across UI responsiveness, application flows, and hardware prototypes before final handover.",
    footnote: "STRUCTURED PRE-HANDOVER QA",
    gridArea: "quality",
    variant: "wide",
    theme: "light-gray",
    typoLayout: "split",
  },
  {
    id: "clear-communication",
    number: "06",
    kicker: "DIRECT CHANNEL",
    title: "Direct, Reliable Communication",
    description:
      "Single-point enquiry and quotation workflows via contact@intexoraglobal.com for straightforward technical collaboration.",
    emailHighlight: "contact@intexoraglobal.com",
    gridArea: "communication",
    variant: "compact",
    theme: "light-orange",
    typoLayout: "accent-bar",
  },
];
