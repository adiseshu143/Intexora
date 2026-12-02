import { PrimaryCategoryOverview } from "@/types/solution";

export const PRIMARY_CATEGORIES: PrimaryCategoryOverview[] = [
  {
    id: "software",
    eyebrow: "Category 01",
    title: "Software & Digital Solutions",
    description:
      "Modern websites, custom web and mobile applications, distinctive brand identities, and visual communication assets designed around user experience and business clarity.",
    image: "/images/software/software-overview.jpg",
    imageAlt: "Websites, mobile applications, and brand identity visual composition",
    ctaLabel: "Explore Software Solutions",
    href: "/solutions/software",
  },
  {
    id: "hardware",
    eyebrow: "Category 02",
    title: "Hardware & Engineering Solutions",
    description:
      "Connected IoT deployments, home automation, embedded systems, customized electronics, mechanical components, and PCB design & manufacturing solutions.",
    image: "/images/hardware/hardware-overview.jpg",
    imageAlt: "IoT modules, embedded circuit boards, smart home controls, and precision mechanical hardware",
    ctaLabel: "Explore Hardware Solutions",
    href: "/solutions/hardware",
  },
];
