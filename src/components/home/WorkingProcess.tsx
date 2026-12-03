import React from "react";
import WorkflowSection from "@/components/sections/WorkflowSection";

export default function WorkingProcess() {
  return (
    <WorkflowSection
      variant="compact"
      showHeader={true}
      showExploreLink={true}
      showBottomCta={false}
      surface="muted"
      id="process"
    />
  );
}
