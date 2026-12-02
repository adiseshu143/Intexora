import React from "react";
import styles from "./WorkingProcess.module.scss";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import MotionReveal from "@/components/ui/MotionReveal";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  CodeIcon,
  LifeBuoyIcon,
  PenToolIcon,
  SearchIcon,
  SendIcon,
} from "@/components/ui/Icons";
import { PROCESS_CONFIG, PROCESS_STEPS } from "@/data/process";
import { ProcessStep } from "@/types/company";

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

export default function WorkingProcess() {
  return (
    <section className={styles.section} id="process">
      <Container>
        <MotionReveal>
          <SectionHeading
            title={PROCESS_CONFIG.heading}
            description={PROCESS_CONFIG.description}
          />

          <div className={styles.timeline}>
            {PROCESS_STEPS.map((step, index) => (
              <div key={step.number} className={styles.stepCard}>
                <div className={styles.topRow}>
                  <span className={styles.iconCircle}>
                    <StepIcon icon={step.icon} />
                  </span>
                  <span className={styles.stepNum}>Step {step.number}</span>
                </div>

                <div>
                  <span className={styles.mobileNum}>Step {step.number}</span>
                  <h3 className={styles.title}>{step.title}</h3>
                  <p className={styles.desc}>{step.description}</p>
                </div>

                {index < PROCESS_STEPS.length - 1 && (
                  <span className={styles.connector} aria-hidden="true">
                    <ArrowRightIcon size={12} />
                  </span>
                )}
              </div>
            ))}
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
