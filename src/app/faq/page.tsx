import React from "react";
import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Container from "@/components/ui/Container";
import Accordion from "@/components/ui/Accordion";
import Button from "@/components/ui/Button";
import CTASection from "@/components/home/CTASection";
import styles from "@/styles/InnerPage.module.scss";
import { FAQ_ITEMS } from "@/data/faq";
import { buildPageMetadata } from "@/lib/seo";
import { ArrowUpRightIcon } from "@/components/ui/Icons";

export const metadata: Metadata = buildPageMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about Intexora Global software solutions, hardware engineering, custom development, and quotation requests.",
  path: "/faq",
});

const CATEGORY_ORDER = [
  "General Questions",
  "Software Questions",
  "Hardware Questions",
  "Project Development Questions",
  "Quotation and Enquiry Questions",
] as const;

export default function FAQPage() {
  return (
    <>
      <PageHero
        label="FREQUENTLY ASKED QUESTIONS"
        titlePrefix="Clear Answers for"
        titleHighlight="Every Requirement."
        description="Structured answers covering our Software & Digital Solutions, customized Hardware & Engineering capabilities, project workflow, and quotation requests."
        imageSrc="/images/company/faq-illustration.png"
        imageAlt="FAQ overview illustration covering software and hardware engineering support"
        actions={
          <Button href="/request-quote" variant="primary">
            <span>Let&apos;s Talk</span>
            <ArrowUpRightIcon size={16} />
          </Button>
        }
      />

      <section className={styles.section}>
        <Container>
          <div style={{ maxWidth: 880, display: "flex", flexDirection: "column", gap: 40 }}>
            {CATEGORY_ORDER.map((category) => {
              const items = FAQ_ITEMS.filter((item) => item.category === category);
              if (items.length === 0) return null;
              return (
                <div key={category}>
                  <h2 className={styles.blockTitle}>{category}</h2>
                  <Accordion items={items} />
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <CTASection
        title="Need Additional Project Details?"
        description="Reach out to our team directly or share your requirements for a tailored technical quotation."
        primaryLabel="Let's Talk"
        primaryHref="/request-quote"
        secondaryLabel="Contact Us"
        secondaryHref="/contact"
        surface="muted"
      />
    </>
  );
}
