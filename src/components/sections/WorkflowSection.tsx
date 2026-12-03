import React from "react";
import Link from "next/link";
import styles from "./WorkflowSection.module.scss";
import Container from "@/components/ui/Container";
import Timeline01 from "@/components/ui/Timeline01";
import Button from "@/components/ui/Button";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/ui/Icons";
import { WORKFLOW_CONFIG } from "@/data/workflow";
import { cn } from "@/lib/utilities";

export interface WorkflowTimelineProps {
  variant?: "compact" | "detailed";
  className?: string;
  showHeader?: boolean;
  showExploreLink?: boolean;
  showBottomCta?: boolean;
  surface?: "white" | "muted";
  id?: string;
}

export default function WorkflowSection({
  variant = "compact",
  className,
  showHeader = true,
  showExploreLink = true,
  showBottomCta = false,
  surface = "muted",
  id = "process",
}: WorkflowTimelineProps) {
  return (
    <section
      className={cn(
        styles.section,
        surface === "white" ? styles.surfaceWhite : styles.surfaceMuted,
        className
      )}
      id={id}
    >
      <Container>
        {showHeader && (
          <header className={styles.headerBlock}>
            <span className={styles.eyebrow}>{WORKFLOW_CONFIG.eyebrow}</span>
            <h2 className={styles.heading}>
              {WORKFLOW_CONFIG.headingPrefix}{" "}
              <span className={styles.headingHighlight}>
                {WORKFLOW_CONFIG.headingHighlight}
              </span>
            </h2>
            <p className={styles.description}>{WORKFLOW_CONFIG.description}</p>
          </header>
        )}

        <Timeline01 variant={variant} />

        {showExploreLink && (
          <div className={styles.exploreRow}>
            <Link href="/our-process" className={styles.exploreLink}>
              <span>Explore Our Process</span>
              <ArrowRightIcon size={16} className={styles.exploreArrow} />
            </Link>
          </div>
        )}

        {showBottomCta && (
          <div className={styles.bottomCtaBox}>
            <div className={styles.bottomCtaText}>
              <h3 className={styles.bottomCtaHeading}>Ready to Bring Your Idea to Life?</h3>
              <p className={styles.bottomCtaDesc}>
                Let&apos;s discuss your requirements and explore the right digital or engineering solution for your business.
              </p>
            </div>
            <Button href="/request-quote" variant="primary" size="md">
              <span>Discuss Your Project</span>
              <ArrowUpRightIcon size={16} />
            </Button>
          </div>
        )}
      </Container>
    </section>
  );
}
