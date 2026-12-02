import React from "react";
import type { Metadata } from "next";
import styles from "./SoftwareCategoryPage.module.scss";
import PageHero from "@/components/layout/PageHero";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Accordion from "@/components/ui/Accordion";
import SolutionCard from "@/components/solutions/SolutionCard";
import CTASection from "@/components/home/CTASection";
import { SOFTWARE_SOLUTIONS } from "@/data/software-solutions";
import { PROCESS_STEPS } from "@/data/process";
import { FAQ_ITEMS } from "@/data/faq";
import { buildPageMetadata } from "@/lib/seo";
import {
  ArrowUpRightIcon,
  GlobeIcon,
  LayersIcon,
  SmartphoneIcon,
  SparklesIcon,
} from "@/components/ui/Icons";

export const metadata: Metadata = buildPageMetadata({
  title: "Software & Digital Solutions",
  description:
    "Explore Intexora Global software & digital capabilities: Website Development, Application Development, Logo & Brand Identity Design, and Creative & Graphic Design.",
  path: "/solutions/software",
});

const SOFTWARE_PILLARS = [
  {
    icon: "globe" as const,
    title: "Responsive Web Engineering",
    text: "Clean semantic websites structured around clarity, accessibility, and buyer conversion.",
  },
  {
    icon: "smartphone" as const,
    title: "Custom App Interfaces",
    text: "Web portals and mobile companion applications tailored around operational workflows.",
  },
  {
    icon: "sparkles" as const,
    title: "Memorable Brand Identity",
    text: "Scalable logo marks, visual typography systems, and unified brand style guidelines.",
  },
  {
    icon: "layers" as const,
    title: "Cohesive Visual Collateral",
    text: "Corporate brochures, product sheets, and marketing assets built for technical clarity.",
  },
];

export default function SoftwareSolutionsCategoryPage() {
  const solutions = SOFTWARE_SOLUTIONS.filter((s) => s.published);
  const faqs = FAQ_ITEMS.filter(
    (f) =>
      f.category === "Software Questions" ||
      f.category === "General Questions" ||
      f.category === "Quotation and Enquiry Questions"
  );

  return (
    <>
      <PageHero
        label="SOFTWARE & DIGITAL"
        titlePrefix="Software &"
        titleHighlight="Digital Solutions."
        description="Modern websites, custom web and mobile applications, brand identity design, and visual communication collateral crafted around clarity and customer conversion."
        imageSrc="/images/software/software-overview.png"
        imageAlt="Software interfaces, mobile apps, and brand design systems visual composition"
        actions={
          <>
            <Button
              href="/request-quote?category=software&solution=website-development"
              variant="primary"
            >
              <span>Discuss a Software Project</span>
              <ArrowUpRightIcon size={16} />
            </Button>
            <Button href="/solutions/hardware" variant="outline">
              Explore Hardware Solutions
            </Button>
          </>
        }
      />

      <section className={styles.sectionWhite}>
        <Container>
          <div className={styles.pillarBar}>
            {SOFTWARE_PILLARS.map((pillar) => (
              <div key={pillar.title} className={styles.pillarItem}>
                <span className={styles.pillarIcon}>
                  {pillar.icon === "globe" && <GlobeIcon size={20} />}
                  {pillar.icon === "smartphone" && <SmartphoneIcon size={20} />}
                  {pillar.icon === "sparkles" && <SparklesIcon size={20} />}
                  {pillar.icon === "layers" && <LayersIcon size={20} />}
                </span>
                <div>
                  <h2 className={styles.pillarTitle}>{pillar.title}</h2>
                  <p className={styles.pillarText}>{pillar.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.sectionHead}>
            <p className={styles.sectionLabel}>SOFTWARE OFFERINGS</p>
            <h2 className={styles.sectionTitle}>Digital Capabilities Built Around Your Goals</h2>
          </div>

          <div className={styles.asymmetricGrid}>
            {solutions.map((sol, idx) => {
              const isWide = idx === 0 || idx === 3;
              return (
                <div key={sol.id} className={isWide ? styles.spanWide : styles.spanNarrow}>
                  <SolutionCard
                    solution={sol}
                    variant={isWide ? "bentoLarge" : "standard"}
                    showCapabilities
                    showQuoteButton
                  />
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <section className={styles.sectionMuted}>
        <Container>
          <div className={styles.sectionHead}>
            <p className={styles.sectionLabel}>DELIVERY WORKFLOW</p>
            <h2 className={styles.sectionTitle}>Structured Digital Delivery Lifecycle</h2>
          </div>

          <div className={styles.lifecycleGrid}>
            {PROCESS_STEPS.map((step) => (
              <div key={step.number} className={styles.lifecycleCard}>
                <span className={styles.lifecycleStep}>Stage {step.number}</span>
                <h3 className={styles.lifecycleTitle}>{step.title}</h3>
                <p className={styles.lifecycleDesc}>{step.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className={styles.sectionWhite}>
        <Container>
          <div className={styles.faqWrap}>
            <div className={styles.sectionHead}>
              <p className={styles.sectionLabel}>COMMON QUESTIONS</p>
              <h2 className={styles.sectionTitle}>Software &amp; Design FAQ</h2>
            </div>
            <Accordion items={faqs} defaultOpenIndex={0} />
          </div>
        </Container>
      </section>

      <CTASection
        title="Start Your Website, App, or Brand Identity Project"
        description="Select your digital solution and share your requirements for a tailored proposal and development plan."
        primaryLabel="Request a Quote"
        primaryHref="/request-quote?category=software&solution=website-development"
        secondaryLabel="Contact Our Team"
        secondaryHref="/contact"
        surface="muted"
      />
    </>
  );
}
