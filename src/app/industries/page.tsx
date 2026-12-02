import React from "react";
import type { Metadata } from "next";
import styles from "@/styles/InnerPage.module.scss";
import PageBanner from "@/components/layout/PageBanner";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import IndustriesSection from "@/components/home/IndustriesSection";
import { INDUSTRIES_CONFIG } from "@/data/industries";
import { buildPageMetadata } from "@/lib/seo";
import { ArrowUpRightIcon } from "@/components/ui/Icons";

export const metadata: Metadata = buildPageMetadata({
  title: "Industries & Applications",
  description:
    "Explore suggested industries and technical application areas across Intexora Global's software and hardware engineering solutions.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageBanner
        title={INDUSTRIES_CONFIG.heading}
        description={INDUSTRIES_CONFIG.description}
        actions={
          <Button href="/solutions" variant="primary">
            <span>Explore Solutions</span>
            <ArrowUpRightIcon size={16} />
          </Button>
        }
      />

      <IndustriesSection />

      <section className={styles.sectionMuted}>
        <Container>
          <div className={styles.ctaBanner}>
            <div>
              <h2 className={styles.ctaTitle}>Have a Specialized Industry Use Case?</h2>
              <p className={styles.ctaText}>
                Our software and customized hardware engineering teams scope solutions directly
                around your sector requirements.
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
