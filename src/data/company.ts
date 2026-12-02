import {
  CompanyInfo,
  CompanyStat,
  PartnerLogo,
  TestimonialItem,
  WhyChooseItem,
} from "@/types/company";

export const COMPANY_INFO: CompanyInfo = {
  name: "Intexora Global",
  shortWordmark: "INTEXORA",
  officialWebsiteUrl: "https://intexoraglobal.com",
  tagline: "Engineering Innovation. Designing Digital Experiences.",
  positioningStatement: "Digital Innovation Meets Intelligent Engineering.",
  description:
    "Intexora Global brings together software development, creative design, connected technologies, and customized engineering solutions to transform ideas into practical digital and physical products.",
  footerDescription:
    "Intexora Global delivers software & digital platforms alongside connected hardware & engineering solutions built around real-world business requirements.",
  copyrightText: "© 2026 INTEXORA Global. All rights reserved.",
  verificationNotes: [
    "Verified from intexoraglobal.com: Company name (INTEXORA Global), wordmark style (INTEXORA.), primary email (contact@intexoraglobal.com), and 2026 copyright notice.",
    "Not published on intexoraglobal.com: Physical office address, telephone/WhatsApp numbers, social media URLs, verified client logos, numerical impact records, and client testimonials.",
    "Pending confirmation: 'PCD Design and Manufacturing' (provisionally presented as PCB Design & Manufacturing) and scope of 'Designs' (presented under Logo & Brand Identity Design and Creative & Graphic Design).",
  ],
  contact: {
    email: "contact@intexoraglobal.com",
    phone: null,
    address: null,
    whatsappNumber: null,
    businessHours: null,
  },
  socialLinks: [],
  hero: {
    eyebrow: "DIGITAL INNOVATION & ENGINEERING EXCELLENCE",
    headlinePrefix: "Transforming Ideas into",
    headlineHighlight: "Intelligent Technology",
    headlineSuffix: "Solutions.",
    description:
      "Intexora combines digital creativity, software development, and intelligent engineering to deliver customized solutions for modern business requirements.",
    primaryCta: { label: "Explore Our Solutions", href: "/solutions" },
    secondaryCta: { label: "Discuss Your Project", href: "/request-quote" },
    capabilities: [
      { title: "Digital Innovation", subtitle: "Web, Apps & Brand Design", icon: "sparkles" },
      { title: "Intelligent Engineering", subtitle: "IoT, Embedded & Hardware", icon: "cpu" },
      { title: "Customized Solutions", subtitle: "Built to Requirements", icon: "layers" },
    ],
  },
  about: {
    label: "About Intexora",
    heading: "Digital Innovation Meets Intelligent Engineering",
    verifiedSummary:
      "INTEXORA Global operates at the intersection of creative digital product design and practical engineering—helping organizations bring customized websites, applications, connected IoT devices, and tailored hardware systems from concept to real-world deployment.",
    proposedPositioning:
      "Note: Proposed corporate overview aligned with company solution categories. Mission, vision, values, and founding milestones await official company sign-off.",
    image: "/images/company/about-architecture.jpg",
    imageAlt: "Modern corporate glass architecture representing Intexora Global",
    pillars: [
      {
        id: "mission",
        title: "Our Mission",
        description:
          "Deliver practical software platforms and customized engineering products tailored around clear client requirements and measurable utility.",
        statusNote: "Proposed draft — pending official company confirmation",
        icon: "target",
      },
      {
        id: "vision",
        title: "Our Vision",
        description:
          "Bridge creative digital experiences and intelligent hardware engineering under one reliable technology partner.",
        statusNote: "Proposed draft — pending official company confirmation",
        icon: "eye",
      },
      {
        id: "values",
        title: "Our Values",
        description:
          "Requirement Clarity, Engineering Discipline, Transparent Communication, and Purposeful Design.",
        statusNote: "Proposed draft — pending official company confirmation",
        icon: "diamond",
      },
    ],
  },
};

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: "custom-fit",
    title: "Customized Solutions",
    description:
      "Both software interfaces and hardware assemblies are scoped directly around your operational workflow rather than rigid one-size templates.",
    icon: "target",
  },
  {
    id: "unified-domains",
    title: "Digital & Engineering Integration",
    description:
      "Connect physical IoT devices, embedded systems, and custom electronics seamlessly with web portals and mobile applications.",
    icon: "layers",
  },
  {
    id: "requirement-led",
    title: "Customer-Focused Development",
    description:
      "Every milestone starts from documented business and technical requirements, giving stakeholders clear visibility at each review stage.",
    icon: "message",
  },
  {
    id: "technical-breadth",
    title: "Cross-Disciplinary Capabilities",
    description:
      "From brand identity and responsive websites to embedded microcontrollers, mechanical enclosures, and PCB design support.",
    icon: "cpu",
  },
  {
    id: "quality-minded",
    title: "Quality-Focused Implementation",
    description:
      "Structured testing across UI responsiveness, application flows, and hardware prototypes before final handover.",
    icon: "check",
  },
  {
    id: "clear-communication",
    title: "Direct, Reliable Communication",
    description:
      "Single-point enquiry and quotation workflows via contact@intexoraglobal.com for straightforward technical collaboration.",
    icon: "shield",
  },
];

// Optional sections governed strictly by verified data availability:
export const TRUSTED_PARTNERS: PartnerLogo[] = [];

export const IMPACT_STATS: CompanyStat[] = [];

export const TESTIMONIALS: TestimonialItem[] = [];
