import { Solution } from "@/types/solution";

export const HARDWARE_SOLUTIONS: Solution[] = [
  {
    id: "hw-iot",
    slug: "iot",
    name: "Internet of Things (IoT)",
    category: "hardware",
    categoryLabel: "Hardware & Engineering",
    shortDescription:
      "Intelligent connected systems designed to support device communication, monitoring, and automation.",
    description:
      "We architect practical IoT solutions connecting field sensors, gateways, and cloud or local monitoring interfaces—engineered around real operational monitoring and automation requirements.",
    heroImage: "/images/hardware/iot/iot-solutions.png",
    heroImageAlt: "3D industrial IoT gateway unit surrounded by wireless sensor nodes and connectivity rings",
    icon: "network",
    capabilities: [
      "Connected sensor & node integration",
      "Device-to-dashboard telemetry workflows",
      "Custom monitoring & alert interfaces",
      "End-to-end IoT architecture scoping",
    ],
    features: [
      "Requirement-led architecture combining hardware nodes and software dashboards",
      "Modular design supporting future sensor or site expansion",
      "Structured data presentation for operational monitoring",
      "Compatible with custom web and mobile companion applications",
    ],
    benefits: [
      "Improves visibility across distributed environments and equipment",
      "Bridges physical sensing hardware with actionable digital reporting",
      "Tailored to specific site and project constraints rather than rigid off-the-shelf bundles",
    ],
    applications: [
      "Environmental & Facility Monitoring",
      "Smart Infrastructure & Utility Tracking",
      "Connected Equipment Telemetry",
      "Commercial & Residential Automation Nodes",
    ],
    relatedSolutions: ["home-automation", "embedded-systems", "application-development"],
    provisionalNote:
      "Illustrative capabilities shown pending technical scope confirmation with Intexora Global. Specific wireless protocols and hardware specs are defined per project requirements.",
    featured: true,
    published: true,
    seoTitle: "Internet of Things (IoT) Solutions | Hardware & Engineering",
    seoDescription:
      "Intelligent connected IoT systems for device communication, monitoring, and automation by Intexora Global.",
  },
  {
    id: "hw-home-automation",
    slug: "home-automation",
    name: "Home Automation",
    category: "hardware",
    categoryLabel: "Hardware & Engineering",
    shortDescription:
      "Smart automation solutions designed to improve convenience, control, and efficiency within home environments.",
    description:
      "We design customized home automation systems combining smart switches, environmental sensors, and intuitive control interfaces for modern residential spaces.",
    heroImage: "/images/hardware/home-automation/smart-home.png",
    heroImageAlt: "3D smart home wall control panel, automation relay hub, and wireless controller node",
    icon: "home-signal",
    capabilities: [
      "Smart lighting & appliance control concepts",
      "Wall-panel & mobile control integration",
      "Automated scheduling & scene workflows",
      "Residential sensor & switch customization",
    ],
    features: [
      "Unified local and companion-app control experience",
      "Clean architectural hardware aesthetics matching modern interiors",
      "Tailored automation rules built around occupant routines",
      "Scalable from single rooms to full residential deployments",
    ],
    benefits: [
      "Centralizes control of lighting, comfort, and connected home systems",
      "Supports energy-conscious scheduling and everyday convenience",
      "Integrates hardware controls cleanly with custom application UI",
    ],
    applications: [
      "Modern Residential Apartments & Villas",
      "Smart Lighting & Switchboard Retrofits",
      "Automated Climate & Scene Control",
      "Connected Home Security Integration",
    ],
    relatedSolutions: ["iot", "embedded-systems", "application-development"],
    provisionalNote:
      "Illustrative visual and scope overview; actual automation hardware units and integrations are confirmed per project.",
    featured: true,
    published: true,
    seoTitle: "Home Automation Solutions | Hardware & Engineering",
    seoDescription:
      "Smart home automation controllers, switches, and connected residential control systems by Intexora Global.",
  },
  {
    id: "hw-embedded",
    slug: "embedded-systems",
    name: "Embedded System Products",
    category: "hardware",
    categoryLabel: "Hardware & Engineering",
    shortDescription:
      "Specialized embedded solutions designed for dedicated electronic and engineering applications.",
    description:
      "We develop dedicated microcontroller-based embedded systems and custom hardware modules tailored to deterministic control, sensing, and industrial or commercial product functions.",
    heroImage: "/images/hardware/embedded-systems/embedded-board.jpg",
    heroImageAlt: "Illustrative microcontroller embedded system circuit board diagram",
    icon: "cpu",
    capabilities: [
      "Dedicated microcontroller system development",
      "Sensor, actuator & interface integration",
      "Embedded firmware & hardware co-design",
      "Prototype validation & functional testing",
    ],
    features: [
      "Purpose-built embedded architectures aligned to functional requirements",
      "Clean hardware-software interface boundaries for reliable operation",
      "Adaptable form factors for integration inside custom enclosures",
      "Structured debugging and validation before handover",
    ],
    benefits: [
      "Delivers reliable, dedicated control tailored to your exact product function",
      "Avoids bloated general-purpose hardware costs",
      "Establishes a clear foundation for product iteration and manufacturing",
    ],
    applications: [
      "Dedicated Industrial & Commercial Controllers",
      "Smart Appliance Control Boards",
      "Data Acquisition & Monitoring Modules",
      "Automated Test & Instrumentation Devices",
    ],
    relatedSolutions: ["custom-electronics", "pcb-design-manufacturing", "iot"],
    provisionalNote:
      "MCU families, memory sizing, and interface protocols are specified strictly according to confirmed client requirements.",
    featured: true,
    published: true,
    seoTitle: "Embedded System Products | Hardware & Engineering",
    seoDescription:
      "Specialized embedded systems, microcontroller boards, and dedicated electronic solutions by Intexora Global.",
  },
  {
    id: "hw-custom-electronics",
    slug: "custom-electronics",
    name: "Customized Electronic Products",
    category: "hardware",
    categoryLabel: "Hardware & Engineering",
    shortDescription:
      "Customized electronic solutions developed according to specific technical and operational requirements.",
    description:
      "When standard off-the-shelf hardware does not fit, we engineer customized electronic assemblies and functional prototypes built around your operational environment, interfaces, and enclosure constraints.",
    heroImage: "/images/hardware/electronics/custom-electronics.jpg",
    heroImageAlt: "Illustrative customized electronic module and prototype enclosure diagram",
    icon: "bolt",
    capabilities: [
      "Requirement-driven electronic system design",
      "Custom circuit module prototyping",
      "Power & signal interface integration",
      "Functional bench validation",
    ],
    features: [
      "Engineered from functional specifications and operating conditions",
      "Seamless coordination with custom mechanical enclosures and PCB layouts",
      "Clear documentation of interfaces and operational behavior",
      "Iterative prototyping for rapid stakeholder review",
    ],
    benefits: [
      "Solves specialized technical challenges not covered by generic catalog parts",
      "Aligns electronics, firmware, and enclosure geometry from day one",
      "Supports controlled progression from prototype to finished assembly",
    ],
    applications: [
      "Custom Commercial & Retail Hardware Devices",
      "Specialized Control & Interface Units",
      "Proof-of-Concept & Functional Prototypes",
      "Electronic Retrofits & Legacy System Bridges",
    ],
    relatedSolutions: ["embedded-systems", "pcb-design-manufacturing", "custom-mechanical"],
    provisionalNote:
      "Technical specifications and compliance criteria are defined collaboratively with each client requirement.",
    featured: false,
    published: true,
    seoTitle: "Customized Electronic Products | Hardware & Engineering",
    seoDescription:
      "Customized electronic assemblies and engineering prototypes built to technical specifications by Intexora Global.",
  },
  {
    id: "hw-custom-mechanical",
    slug: "custom-mechanical",
    name: "Customized Mechanical Products",
    category: "hardware",
    categoryLabel: "Hardware & Engineering",
    shortDescription:
      "Customized mechanical components and engineering solutions designed around specific application requirements.",
    description:
      "We design customized mechanical assemblies, protective product enclosures, brackets, and precision hardware components tailored to fit your electronic systems and physical deployment environments.",
    heroImage: "/images/hardware/mechanical/custom-mechanical.jpg",
    heroImageAlt: "Illustrative CAD mechanical assembly and precision component engineering diagram",
    icon: "gears",
    capabilities: [
      "3D mechanical CAD modeling & assemblies",
      "Custom electronic & IoT product enclosures",
      "Precision structural brackets & fixtures",
      "Mechanical fit & tolerance alignment",
    ],
    features: [
      "Designed to match exact PCB mounting points, connectors, and thermal needs",
      "Clean industrial form factors ready for prototype evaluation",
      "Clear engineering drawings and dimensional documentation",
      "Coordinated alongside custom electronic and embedded product builds",
    ],
    benefits: [
      "Ensures electronic hardware is cleanly housed, protected, and mountable",
      "Eliminates mismatches between mechanical enclosures and internal boards",
      "Accelerates physical product readiness with unified electronics + mechanical design",
    ],
    applications: [
      "Custom Hardware Enclosures & Housings",
      "Mounting Brackets & Industrial Fixtures",
      "Precision Mechanical Assemblies",
      "Integrated Product Packaging Prototypes",
    ],
    relatedSolutions: ["custom-electronics", "pcb-design-manufacturing", "iot"],
    provisionalNote:
      "Materials, fabrication methods, and tolerances are scoped per project requirements.",
    featured: false,
    published: true,
    seoTitle: "Customized Mechanical Products | Hardware & Engineering",
    seoDescription:
      "Customized mechanical components, CAD modeling, and product enclosures by Intexora Global.",
  },
  {
    id: "hw-pcb",
    slug: "pcb-design-manufacturing",
    name: "PCB Design & Manufacturing",
    category: "hardware",
    categoryLabel: "Hardware & Engineering",
    shortDescription:
      "Printed circuit board design and manufacturing coordination tailored to electronic product requirements.",
    description:
      "We support schematic capture, printed circuit board layout, and manufacturing coordination tailored to your custom electronic and embedded hardware designs.",
    heroImage: "/images/hardware/pcb/pcb-design.jpg",
    heroImageAlt: "Illustrative printed circuit board layout and copper routing diagram",
    icon: "diagram",
    capabilities: [
      "Schematic capture & circuit layout design",
      "Component placement & routing organization",
      "Design-for-manufacturability (DFM) review",
      "Prototype board build coordination",
    ],
    features: [
      "Clean board layouts aligned to mechanical outline and connector constraints",
      "Coordinated with embedded firmware and electronic prototype validation",
      "Structured documentation outputs for board fabrication review",
      "Scalable support from early validation boards to refined revisions",
    ],
    benefits: [
      "Translates validated circuit concepts into clean, repeatable board layouts",
      "Keeps electrical, embedded, and mechanical design teams aligned",
      "Reduces integration friction during physical product assembly",
    ],
    applications: [
      "Custom Microcontroller & IoT Carrier Boards",
      "Sensor & Power Distribution Modules",
      "Smart Automation Control PCBs",
      "Prototype & Revision Validation Boards",
    ],
    relatedSolutions: ["embedded-systems", "custom-electronics", "custom-mechanical"],
    provisionalNote:
      "Provisional interpretation: Originally supplied as 'PCD Design and Manufacturing'; labeled as PCB Design & Manufacturing pending final company confirmation of scope and production capabilities.",
    featured: false,
    published: true,
    seoTitle: "PCB Design & Manufacturing | Hardware & Engineering",
    seoDescription:
      "Printed circuit board design, layout, and manufacturing coordination tailored to electronic requirements by Intexora Global.",
  },
];
