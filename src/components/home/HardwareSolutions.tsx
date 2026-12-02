import React from "react";
import styles from "./HardwareSolutions.module.scss";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import MotionReveal from "@/components/ui/MotionReveal";
import SolutionCard from "@/components/solutions/SolutionCard";
import { HARDWARE_SOLUTIONS } from "@/data/hardware-solutions";
import { ArrowUpRightIcon } from "@/components/ui/Icons";

export default function HardwareSolutions() {
  const items = HARDWARE_SOLUTIONS.filter((s) => s.published);

  return (
    <section className={styles.section} id="hardware-solutions">
      <Container>
        <MotionReveal>
          <div className={styles.headerRow}>
            <SectionHeading
              align="left"
              title="Hardware & Engineering Solutions"
              description="Connected IoT deployments, home automation, embedded systems, customized electronics, mechanical components, and PCB design support."
            />
            <Button href="/solutions/hardware" variant="outlineOrange" size="sm">
              <span>All Hardware Solutions</span>
              <ArrowUpRightIcon size={16} />
            </Button>
          </div>

          <div className={styles.grid}>
            {items.map((solution) => (
              <SolutionCard key={solution.id} solution={solution} showQuoteButton />
            ))}
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
