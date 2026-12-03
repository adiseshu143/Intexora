import React from "react";
import Timeline from "@/components/ui/timeline-01-utils/timeline";
import { WORKFLOW_STAGES } from "@/data/workflow";

export interface Timeline01Props {
  variant?: "compact" | "detailed";
  className?: string;
}

export default function Timeline01({
  variant = "compact",
  className,
}: Timeline01Props) {
  return <Timeline items={WORKFLOW_STAGES} variant={variant} className={className} />;
}
