"use client";

import React from "react";
import styles from "./SolutionCarousel.module.scss";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import MotionReveal from "@/components/ui/MotionReveal";
import SectionHeading from "@/components/ui/SectionHeading";
import SolutionCard from "@/components/solutions/SolutionCard";
import { ArrowUpRightIcon } from "@/components/ui/Icons";
import { Solution } from "@/types/solution";
import { cn } from "@/lib/utilities";

interface SolutionCarouselProps {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  items: Solution[];
  surface?: "white" | "muted";
  showQuoteButton?: boolean;
}

export default function SolutionCarousel({
  id,
  title,
  description,
  ctaLabel,
  ctaHref,
  items,
  surface = "white",
  showQuoteButton = false,
}: SolutionCarouselProps) {
  // Keep linear speed consistent (~48px/s) regardless of whether the row has 4 or 6 cards
  const durationSeconds = Math.max(28, items.length * 7.5);

  return (
    <section
      className={cn(styles.section, surface === "muted" && styles.sectionMuted)}
      id={id}
    >
      <Container>
        <MotionReveal>
          <div className={styles.headerRow}>
            <SectionHeading align="left" title={title} description={description} />
            <div className={styles.headerControls}>
              <Button href={ctaHref} variant="outlineOrange" size="sm">
                <span>{ctaLabel}</span>
                <ArrowUpRightIcon size={16} />
              </Button>
            </div>
          </div>

          <div
            className={styles.marqueeViewport}
            role="region"
            aria-label={`${title} scrolling showcase`}
          >
            <div
              className={styles.marqueeTrack}
              data-marquee-track
              style={
                {
                  "--marquee-duration": `${durationSeconds}s`,
                } as React.CSSProperties
              }
            >
              <div className={styles.marqueeGroup}>
                {items.map((solution) => (
                  <div key={solution.id} className={styles.slideItem}>
                    <SolutionCard
                      solution={solution}
                      variant="compact"
                      showQuoteButton={showQuoteButton}
                    />
                  </div>
                ))}
              </div>

              <div
                className={cn(styles.marqueeGroup, styles.marqueeClone)}
                aria-hidden="true"
                inert
              >
                {items.map((solution) => (
                  <div key={`${solution.id}-clone`} className={styles.slideItem}>
                    <SolutionCard
                      solution={solution}
                      variant="compact"
                      showQuoteButton={showQuoteButton}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
