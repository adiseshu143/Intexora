import React from "react";
import styles from "./SoftwareSolutions.module.scss";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import MotionReveal from "@/components/ui/MotionReveal";
import SolutionCard from "@/components/solutions/SolutionCard";
import { SOFTWARE_SOLUTIONS } from "@/data/software-solutions";
import { ArrowUpRightIcon } from "@/components/ui/Icons";

export default function SoftwareSolutions() {
  const items = SOFTWARE_SOLUTIONS.filter((s) => s.published);

  return (
    <section className={styles.section} id="software-solutions">
      <Container>
        <MotionReveal>
          <div className={styles.headerRow}>
            <SectionHeading
              align="left"
              title="Software & Digital Solutions"
              description="Websites, custom applications, brand identity systems, and visual communications tailored around user clarity."
            />
            <Button href="/solutions/software" variant="outlineOrange" size="sm">
              <span>All Software Solutions</span>
              <ArrowUpRightIcon size={16} />
            </Button>
          </div>

          <div className={styles.bentoGrid}>
            {items.map((solution, index) => {
              const isPrimary = index < 2;
              return (
                <div
                  key={solution.id}
                  className={isPrimary ? styles.bentoPrimary : styles.bentoSecondary}
                >
                  <SolutionCard
                    solution={solution}
                    variant={isPrimary ? "bentoLarge" : "standard"}
                    showCapabilities={isPrimary}
                  />
                </div>
              );
            })}
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
