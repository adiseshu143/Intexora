import React from "react";
import type { Metadata } from "next";
import styles from "@/styles/InnerPage.module.scss";
import PageHero from "@/components/layout/PageHero";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import CTASection from "@/components/home/CTASection";
import InteractiveIndustryExplorer from "@/components/industries/InteractiveIndustryExplorer";
import { buildPageMetadata } from "@/lib/seo";
import { ArrowUpRightIcon } from "@/components/ui/Icons";

export const metadata: Metadata = buildPageMetadata({
  title: "Industries & Applications",
  description:
    "Explore application sectors across Intexora Global's software platforms, connected IoT devices, and customized hardware engineering.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        label="INDUSTRIES & APPLICATIONS"
        titlePrefix="Practical Technology Across"
        titleHighlight="Real Sectors."
        description="Select a sector below to see how Intexora Global aligns web interfaces, custom applications, connected IoT hardware, and tailored engineering to real operational demands."
        imageSrc="/images/industries/industries-hero-3d.png"
        imageAlt="3D connected technologies across industrial, smart home, software, and engineering domains"
        actions={
          <>
            <Button href="/solutions" variant="primary">
              <span>Explore Solutions</span>
              <ArrowUpRightIcon size={16} />
            </Button>
            <Button href="/request-quote" variant="outline">
              Let&apos;s Talk
            </Button>
          </>
        }
      />

      <section className={styles.section}>
        <Container>
          <div style={{ marginBottom: 28 }}>
            <p
              style={{
                fontSize: "0.75rem",
                fontWeight: 800,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--color-primary-dark)",
                marginBottom: 8,
              }}
            >
              SECTOR EXPLORER
            </p>
            <h2 style={{ fontSize: "clamp(1.5rem, 2.5vw, 2.125rem)", fontWeight: 800 }}>
              Select an Industry Domain to Inspect Aligned Capabilities
            </h2>
          </div>

          <InteractiveIndustryExplorer />
        </Container>
      </section>

      <CTASection
        title="Have a Specialized Sector Requirement?"
        description="Our software and hardware engineering teams scope practical systems tailored directly to your environment and workflow."
        primaryLabel="Let's Talk"
        primaryHref="/request-quote"
        secondaryLabel="Contact Us"
        secondaryHref="/contact"
        surface="muted"
      />
    </>
  );
}
