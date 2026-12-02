import React from "react";
import type { Metadata } from "next";
import styles from "@/styles/InnerPage.module.scss";
import PageBanner from "@/components/layout/PageBanner";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import WorkingProcess from "@/components/home/WorkingProcess";
import { PROCESS_CONFIG } from "@/data/process";
import { buildPageMetadata } from "@/lib/seo";
import { ArrowUpRightIcon } from "@/components/ui/Icons";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Development Process",
  description:
    "Explore Intexora Global's six-stage software and hardware engineering lifecycle: Discover, Design, Develop, Test, Deliver, and Support.",
  path: "/our-process",
});

export default function OurProcessPage() {
  return (
    <>
      <PageBanner
        title={PROCESS_CONFIG.heading}
        description={PROCESS_CONFIG.description}
        actions={
          <Button href="/request-quote" variant="primary">
            <span>Start Discovery</span>
            <ArrowUpRightIcon size={16} />
          </Button>
        }
      />

      <WorkingProcess />

      <section className={styles.section}>
        <Container>
          <div className={styles.ctaBanner}>
            <div>
              <h2 className={styles.ctaTitle}>Ready to Scope Your Project?</h2>
              <p className={styles.ctaText}>
                Begin with Phase 01 (Discover) by sharing your functional goals or hardware
                requirements with our team.
              </p>
            </div>
            <div className={styles.ctaActions}>
              <Button href="/request-quote" variant="white">
                <span>Request a Quote</span>
                <ArrowUpRightIcon size={16} />
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
