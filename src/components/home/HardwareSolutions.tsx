import React from "react";
import SolutionCarousel from "@/components/solutions/SolutionCarousel";
import { HARDWARE_SOLUTIONS } from "@/data/hardware-solutions";

export default function HardwareSolutions() {
  const items = HARDWARE_SOLUTIONS.filter((s) => s.published);

  return (
    <SolutionCarousel
      id="hardware-solutions"
      title="Hardware & Engineering Solutions"
      description="Connected IoT deployments, home automation, embedded systems, customized electronics, mechanical components, and PCB design support."
      ctaLabel="All Hardware Solutions"
      ctaHref="/solutions/hardware"
      items={items}
      surface="muted"
      showQuoteButton
    />
  );
}
