import React from "react";
import type { Metadata } from "next";
import styles from "@/styles/InnerPage.module.scss";
import PageBanner from "@/components/layout/PageBanner";
import Container from "@/components/ui/Container";
import Accordion from "@/components/ui/Accordion";
import Button from "@/components/ui/Button";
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
      <PageBanner
        title="Frequently Asked Questions"
        description="Structured answers covering our software & digital solutions, customized hardware engineering, project workflows, and quotation intake."
      />

      <section className={styles.section}>
        <Container>
          <div style={{ maxWidth: 880, display: "flex", flexDirection: "column", gap: 36 }}>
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

          <div className={styles.ctaBanner} style={{ marginTop: 56 }}>
            <div>
              <h2 className={styles.ctaTitle}>Need Additional Details?</h2>
              <p className={styles.ctaText}>
                Reach out to our team directly or submit a custom project quotation request.
              </p>
            </div>
            <div className={styles.ctaActions}>
              <Button href="/request-quote" variant="white">
                <span>Request a Quote</span>
                <ArrowUpRightIcon size={16} />
              </Button>
              <Button href="/contact" variant="dark">
                Contact Us
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
