import React from "react";
import type { Metadata } from "next";
import styles from "./OurProcess.module.scss";
import PageHero from "@/components/layout/PageHero";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import CTASection from "@/components/home/CTASection";
import InteractiveProcessExplorer from "@/components/process/InteractiveProcessExplorer";
import { PROCESS_STEPS } from "@/data/process";
import { ProcessStep } from "@/types/company";
import { buildPageMetadata } from "@/lib/seo";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckCircleIcon,
  CodeIcon,
  CpuIcon,
  LayersIcon,
  LifeBuoyIcon,
  PenToolIcon,
  SearchIcon,
  SendIcon,
} from "@/components/ui/Icons";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Development Process",
  description:
    "Explore Intexora Global's six-stage software and hardware engineering lifecycle: Discover, Design, Develop, Test, Deliver, and Support.",
  path: "/our-process",
});

function StepIcon({ icon }: { icon: ProcessStep["icon"] }) {
  switch (icon) {
    case "search":
      return <SearchIcon size={20} />;
    case "pen-tool":
      return <PenToolIcon size={20} />;
    case "code":
      return <CodeIcon size={20} />;
    case "check-square":
      return <CheckCircleIcon size={20} />;
    case "send":
      return <SendIcon size={20} />;
    case "life-buoy":
      return <LifeBuoyIcon size={20} />;
  }
}

const SOFTWARE_PHASES = [
  {
    step: "01",
    title: "Requirements",
    detail: "Align user journeys, business rules, content structure, and functional scope.",
  },
  {
    step: "02",
    title: "Interface Design",
    detail: "Craft responsive wireframes, typography hierarchy, and solid brand UI systems.",
  },
  {
    step: "03",
    title: "Development",
    detail: "Build fast front-end applications, forms, and scalable API-ready components.",
  },
  {
    step: "04",
    title: "Testing",
    detail: "Audit accessibility, viewport responsiveness, validation, and build quality.",
  },
  {
    step: "05",
    title: "Deployment",
    detail: "Launch cleanly to production with SEO metadata and maintenance guidance.",
  },
];

const HARDWARE_PHASES = [
  {
    step: "01",
    title: "Requirements",
    detail: "Define sensor needs, power budget, enclosure footprint, and operating conditions.",
  },
  {
    step: "02",
    title: "Technical Design",
    detail: "Prepare circuit schematics, microcontroller selection, and 3D mechanical CAD.",
  },
  {
    step: "03",
    title: "Prototyping",
    detail: "Assemble initial electronic boards, embedded firmware, and housing samples.",
  },
  {
    step: "04",
    title: "Validation",
    detail: "Test bench stability, telemetry signals, fit tolerance, and operational reliability.",
  },
  {
    step: "05",
    title: "Delivery",
    detail: "Hand over validated prototypes, PCB files, and deployment support documentation.",
  },
];

export default function OurProcessPage() {
  return (
    <>
      <PageHero
        label="OUR APPROACH"
        titlePrefix="From Ideas to"
        titleHighlight="Real-World Solutions."
        description="A structured software and engineering lifecycle designed around clear requirements, iterative validation, and dependable handover."
        imageSrc="/images/process/process-hero-3d.png"
        imageAlt="3D composition representing software planning, schematic design, embedded module, and progressive execution"
        actions={
          <>
            <Button href="/request-quote" variant="primary">
              <span>Start a Project</span>
              <ArrowUpRightIcon size={16} />
            </Button>
            <Button href="/solutions" variant="outline">
              Explore Solutions
            </Button>
          </>
        }
      />

      <section className={styles.section}>
        <Container>
          <div className={styles.sectionHead}>
            <p className={styles.sectionLabel}>EXECUTION TIMELINE</p>
            <h2 className={styles.sectionTitle}>Six Connected Stages Across Every Build</h2>
          </div>

          <div className={styles.connectedGrid}>
            {PROCESS_STEPS.map((step, index) => (
              <div key={step.number} className={styles.milestoneCard}>
                <div className={styles.milestoneTop}>
                  <span className={styles.milestoneIcon}>
                    <StepIcon icon={step.icon} />
                  </span>
                  <span className={styles.milestoneNum}>Stage {step.number}</span>
                  {index % 3 !== 2 && index < PROCESS_STEPS.length - 1 && (
                    <span className={styles.horizontalConnector} aria-hidden="true">
                      <ArrowRightIcon size={14} />
                    </span>
                  )}
                </div>
                <h3 className={styles.milestoneTitle}>{step.title}</h3>
                <p className={styles.milestoneDesc}>{step.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className={styles.sectionMuted}>
        <Container>
          <div className={styles.sectionHead}>
            <p className={styles.sectionLabel}>STAGE EXPLORER</p>
            <h2 className={styles.sectionTitle}>Inspect Activities &amp; Deliverables by Stage</h2>
          </div>
          <InteractiveProcessExplorer />
        </Container>
      </section>

      <section className={styles.section}>
        <Container>
          <div className={styles.sectionHead}>
            <p className={styles.sectionLabel}>DOMAIN WORKFLOWS</p>
            <h2 className={styles.sectionTitle}>Software &amp; Hardware Execution Tracks</h2>
          </div>

          <div className={styles.tracksGrid}>
            <div className={styles.softwareTrack}>
              <div className={styles.trackHeader}>
                <span className={styles.trackIcon}>
                  <LayersIcon size={20} />
                </span>
                <div>
                  <h3 className={styles.trackTitle}>Software &amp; Digital Approach</h3>
                  <p className={styles.trackSub}>Web platforms, apps &amp; visual identity</p>
                </div>
              </div>
              <ol className={styles.phaseList}>
                {SOFTWARE_PHASES.map((phase) => (
                  <li key={phase.step} className={styles.phaseRow}>
                    <span className={styles.phaseNum}>{phase.step}</span>
                    <div>
                      <div className={styles.phaseName}>{phase.title}</div>
                      <div className={styles.phaseDetail}>{phase.detail}</div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className={styles.hardwareTrack}>
              <div className={styles.trackHeader}>
                <span className={styles.trackIcon}>
                  <CpuIcon size={20} />
                </span>
                <div>
                  <h3 className={styles.trackTitle}>Hardware &amp; Engineering Approach</h3>
                  <p className={styles.trackSub}>IoT, embedded boards, mechanical &amp; PCB</p>
                </div>
              </div>
              <ol className={styles.phaseList}>
                {HARDWARE_PHASES.map((phase) => (
                  <li key={phase.step} className={styles.phaseRow}>
                    <span className={styles.phaseNum}>{phase.step}</span>
                    <div>
                      <div className={styles.phaseName}>{phase.title}</div>
                      <div className={styles.phaseDetail}>{phase.detail}</div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </section>

      <CTASection
        title="Ready to Begin With Stage 01 — Discovery?"
        description="Share your product requirements, technical constraints, or visual goals to schedule an engineering scoping review."
        primaryLabel="Let's Talk"
        primaryHref="/request-quote"
        secondaryLabel="View Solutions"
        secondaryHref="/solutions"
        surface="muted"
      />
    </>
  );
}
