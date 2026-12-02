"use client";

import React, { useState } from "react";
import styles from "./InteractiveProcessExplorer.module.scss";
import Button from "@/components/ui/Button";
import {
  ArrowUpRightIcon,
  CheckCircleIcon,
  CodeIcon,
  LifeBuoyIcon,
  PenToolIcon,
  SearchIcon,
  SendIcon,
} from "@/components/ui/Icons";
import { PROCESS_STEPS } from "@/data/process";
import { ProcessStep } from "@/types/company";
import { cn } from "@/lib/utilities";

interface StageDetails {
  summary: string;
  activities: string[];
  deliverables: string[];
}

const STAGE_DETAILS: Record<string, StageDetails> = {
  "01": {
    summary:
      "Every software platform or hardware assembly starts by mapping your functional objectives, user workflows, physical constraints, and commercial goals.",
    activities: [
      "Stakeholder goals and functional scope alignment",
      "Technical feasibility across web, mobile, IoT, or electronics",
      "Clear milestone plan and commercial quotation scoping",
    ],
    deliverables: ["Requirements Brief", "Scope Outline", "Timeline Estimate"],
  },
  "02": {
    summary:
      "We translate functional requirements into structured UI/UX wireframes, visual identity concepts, or hardware architecture schematics and CAD outlines.",
    activities: [
      "Interface hierarchy, brand color application, and UX flows",
      "System architecture for IoT, embedded MCUs, or circuit schematics",
      "Mechanical dimensions and enclosure mounting compatibility review",
    ],
    deliverables: ["UI Wireframes / Brand Drafts", "System Architecture", "Hardware Concept"],
  },
  "03": {
    summary:
      "Software engineers build clean, scalable applications while hardware engineers coordinate electronic circuits, firmware, mechanical fixtures, and prototype boards.",
    activities: [
      "Responsive web, mobile app, and visual collateral production",
      "Embedded microcontroller firmware and IoT gateway integration",
      "Custom electronic module and mechanical prototype assembly",
    ],
    deliverables: ["Software Application Build", "Embedded Prototype", "Enclosure Sample"],
  },
  "04": {
    summary:
      "Structured validation verifies responsive browser compatibility, form & API reliability, device telemetry accuracy, and physical hardware operation.",
    activities: [
      "Cross-viewport UI responsiveness and accessibility testing",
      "Server validation, error handling, and security checks",
      "Functional hardware bench validation and interface verification",
    ],
    deliverables: ["QA Checklist Verification", "Hardware Test Sign-Off", "Revision Notes"],
  },
  "05": {
    summary:
      "Finalized digital builds, brand asset packages, and validated physical prototypes or documentation are prepared for seamless operational handover.",
    activities: [
      "Production deployment and domain configuration guidance",
      "Organized vector, print, and digital creative asset delivery",
      "Hardware handover with clear operational and setup notes",
    ],
    deliverables: ["Production Deployment", "Asset & Documentation Kit", "Prototype Handover"],
  },
  "06": {
    summary:
      "Following handover, our team remains available for agreed maintenance, iterative refinements, feature expansions, and engineering follow-up.",
    activities: [
      "Technical support and post-launch troubleshooting assistance",
      "Iterative UX, web content, or firmware enhancements",
      "Guidance on scaling prototype designs for broader rollout",
    ],
    deliverables: ["Ongoing Technical Guidance", "Agreed Update Cycles", "Scaling Support"],
  },
};

function StageIcon({ icon, size = 20 }: { icon: ProcessStep["icon"]; size?: number }) {
  switch (icon) {
    case "search":
      return <SearchIcon size={size} />;
    case "pen-tool":
      return <PenToolIcon size={size} />;
    case "code":
      return <CodeIcon size={size} />;
    case "check-square":
      return <CheckCircleIcon size={size} />;
    case "send":
      return <SendIcon size={size} />;
    case "life-buoy":
      return <LifeBuoyIcon size={size} />;
  }
}

export default function InteractiveProcessExplorer() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeStep = PROCESS_STEPS[selectedIndex] || PROCESS_STEPS[0];
  const details = STAGE_DETAILS[activeStep.number];

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % PROCESS_STEPS.length);
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + PROCESS_STEPS.length) % PROCESS_STEPS.length);
    }
  };

  return (
    <div className={styles.explorer}>
      <div
        className={styles.stepList}
        role="tablist"
        aria-label="Development lifecycle stages"
        onKeyDown={handleKeyDown}
      >
        {PROCESS_STEPS.map((step, idx) => {
          const isActive = idx === selectedIndex;
          return (
            <button
              key={step.number}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`process-panel-${step.number}`}
              id={`process-tab-${step.number}`}
              onClick={() => setSelectedIndex(idx)}
              className={cn(styles.stepButton, isActive && styles.stepButtonActive)}
            >
              <span className={styles.stepBadge}>{step.number}</span>
              <span className={styles.stepMeta}>
                <span className={styles.stepTitle}>{step.title}</span>
                <span className={styles.stepShort}>{step.description}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div
        id={`process-panel-${activeStep.number}`}
        role="tabpanel"
        aria-labelledby={`process-tab-${activeStep.number}`}
        className={styles.detailCard}
      >
        <div className={styles.detailHeader}>
          <span className={styles.detailIcon}>
            <StageIcon icon={activeStep.icon} size={24} />
          </span>
          <div>
            <p className={styles.detailLabel}>Stage {activeStep.number} of 06</p>
            <h3 className={styles.detailTitle}>{activeStep.title}</h3>
          </div>
        </div>

        <p className={styles.detailSummary}>{details.summary}</p>

        <div className={styles.subGrid}>
          <div>
            <h4 className={styles.subTitle}>Core Focus Activities</h4>
            <ul className={styles.activityList}>
              {details.activities.map((item) => (
                <li key={item} className={styles.activityItem}>
                  <CheckCircleIcon size={17} className={styles.checkIcon} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.deliverablesBox}>
            <h4 className={styles.subTitle}>Typical Stage Outputs</h4>
            <div className={styles.pillGroup}>
              {details.deliverables.map((del) => (
                <span key={del} className={styles.deliverableTag}>
                  {del}
                </span>
              ))}
            </div>

            <div className={styles.ctaWrap}>
              <Button href="/request-quote" variant="primary" size="sm">
                <span>Discuss Your Project</span>
                <ArrowUpRightIcon size={15} />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
