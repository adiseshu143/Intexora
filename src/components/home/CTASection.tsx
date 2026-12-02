import React from "react";
import styles from "./CTASection.module.scss";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import MotionReveal from "@/components/ui/MotionReveal";
import { ArrowUpRightIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utilities";

interface CTASectionProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  surface?: "flush" | "white" | "muted";
}

export default function CTASection({
  title = "Have a Software or Hardware Requirement?",
  description = "Share your goals and technical scope to receive a tailored project quotation from our engineering and digital product teams.",
  primaryLabel = "Request a Quote",
  primaryHref = "/request-quote",
  secondaryLabel = "Explore Solutions",
  secondaryHref = "/solutions",
  surface = "flush",
}: CTASectionProps) {
  return (
    <section
      className={cn(
        styles.section,
        surface === "white" && styles.sectionSpacious,
        surface === "muted" && styles.sectionMuted
      )}
    >
      <Container>
        <MotionReveal>
          <div className={styles.banner}>
            <div>
              <h2 className={styles.title}>{title}</h2>
              <p className={styles.desc}>{description}</p>
            </div>
            <div className={styles.actions}>
              <Button href={primaryHref} variant="white" size="lg">
                <span>{primaryLabel}</span>
                <ArrowUpRightIcon size={17} />
              </Button>
              {secondaryLabel && secondaryHref && (
                <Button href={secondaryHref} variant="dark" size="lg">
                  {secondaryLabel}
                </Button>
              )}
            </div>
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
