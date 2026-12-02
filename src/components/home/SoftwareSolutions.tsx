import React from "react";
import SolutionCarousel from "@/components/solutions/SolutionCarousel";
import { SOFTWARE_SOLUTIONS } from "@/data/software-solutions";

export default function SoftwareSolutions() {
  const items = SOFTWARE_SOLUTIONS.filter((s) => s.published);

  return (
    <SolutionCarousel
      id="software-solutions"
      title="Software & Digital Solutions"
      description="Websites, custom applications, brand identity systems, and visual communications tailored around user clarity."
      ctaLabel="All Software Solutions"
      ctaHref="/solutions/software"
      items={items}
      surface="white"
    />
  );
}
