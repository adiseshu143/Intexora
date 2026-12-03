export interface WorkflowStage {
  id: string;
  step: number;
  stepLabel: string;
  label: string;
  title: string;
  description: string;
  compactDescription: string;
  activities: string[];
  icon: "search" | "pen-tool" | "code" | "shield-check" | "rocket" | "headset";
  image: string;
  imageAlt: string;
}

export const WORKFLOW_CONFIG = {
  eyebrow: "OUR DEVELOPMENT PROCESS",
  headingPrefix: "From Concept to",
  headingHighlight: "Practical Delivery",
  description:
    "A structured approach that transforms your ideas into reliable digital experiences and intelligent engineering solutions through discovery, design, development, validation, delivery, and ongoing support.",
};

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    id: "workflow-discover",
    step: 1,
    stepLabel: "STEP 01",
    label: "Discover",
    title: "Understand Your Vision",
    description:
      "We begin by understanding your business objectives, technical requirements, target users, and project constraints to establish a clear foundation for development.",
    compactDescription:
      "Map your business goals, technical requirements, and operational constraints into a clear build foundation.",
    activities: [
      "Requirement gathering",
      "Business and technical analysis",
      "Project scope definition",
      "Solution feasibility assessment",
    ],
    icon: "search",
    image: "/images/workflow/discover.webp",
    imageAlt:
      "3D orange-and-white composition depicting requirement discovery, blueprint planning cube, and technical scope assessment",
  },
  {
    id: "workflow-design",
    step: 2,
    stepLabel: "STEP 02",
    label: "Design",
    title: "Design the Right Solution",
    description:
      "We transform your requirements into thoughtful digital interfaces, visual concepts, technical schematics, and engineering designs aligned with your objectives.",
    compactDescription:
      "Translate project requirements into UI/UX wireframes, visual identity concepts, and hardware system schematics.",
    activities: [
      "UI/UX design",
      "Brand and visual design",
      "System architecture",
      "Hardware and PCB design concepts",
    ],
    icon: "pen-tool",
    image: "/images/workflow/design.webp",
    imageAlt:
      "3D orange-and-white composition displaying web application wireframes, layout blueprints, and system architecture cards",
  },
  {
    id: "workflow-develop",
    step: 3,
    stepLabel: "STEP 03",
    label: "Develop",
    title: "Bring Ideas to Life",
    description:
      "We build customized software applications, websites, connected IoT systems, embedded products, and hardware prototypes based on the approved design.",
    compactDescription:
      "Build responsive websites, custom applications, embedded firmware, IoT nodes, and integrated hardware prototypes.",
    activities: [
      "Website and application development",
      "Embedded system development",
      "IoT integration",
      "Hardware prototyping",
    ],
    icon: "code",
    image: "/images/workflow/develop.webp",
    imageAlt:
      "3D orange-and-white illustration with software development laptop, mobile UI, embedded circuit board, and IoT module",
  },
  {
    id: "workflow-test",
    step: 4,
    stepLabel: "STEP 04",
    label: "Test",
    title: "Validate Every Detail",
    description:
      "We evaluate functionality, usability, system behavior, and technical performance to identify issues and improve the reliability of the solution before delivery.",
    compactDescription:
      "Verify software usability, functional behavior, hardware telemetry signals, and system performance before handover.",
    activities: [
      "Functional testing",
      "Software quality assurance",
      "Hardware validation",
      "Performance optimization",
    ],
    icon: "shield-check",
    image: "/images/workflow/test.webp",
    imageAlt:
      "3D orange-and-white hardware diagnostics workstation, circuit testing monitor, and quality validation equipment",
  },
  {
    id: "workflow-deliver",
    step: 5,
    stepLabel: "STEP 05",
    label: "Deliver",
    title: "Deliver with Confidence",
    description:
      "We prepare the completed solution for deployment or physical handover, ensuring that the agreed requirements and deliverables are addressed.",
    compactDescription:
      "Complete production software deployment or validated physical hardware handover with clear project documentation.",
    activities: [
      "Software deployment",
      "Hardware handover",
      "Documentation",
      "Final project review",
    ],
    icon: "rocket",
    image: "/images/workflow/deliver.webp",
    imageAlt:
      "3D orange-and-white deployment scene showing cloud upload, finished application interface, and delivery modules",
  },
  {
    id: "workflow-support",
    step: 6,
    stepLabel: "STEP 06",
    label: "Support",
    title: "Support Beyond Delivery",
    description:
      "We provide agreed post-delivery assistance, technical guidance, maintenance, and improvements to support the continued operation of your solution.",
    compactDescription:
      "Provide ongoing technical guidance, agreed software updates, maintenance, and continuous system improvements.",
    activities: [
      "Technical assistance",
      "Software updates",
      "Maintenance support",
      "Continuous improvements",
    ],
    icon: "headset",
    image: "/images/workflow/support.webp",
    imageAlt:
      "3D orange-and-white communication tablet with message bubbles representing ongoing technical support and collaboration",
  },
];
