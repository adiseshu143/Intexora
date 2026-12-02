import React from "react";
import Image from "next/image";
import styles from "@/styles/InnerPage.module.scss";
import Container from "@/components/ui/Container";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Accordion from "@/components/ui/Accordion";
import ProductSpecifications from "@/components/products/ProductSpecifications";
import SolutionCard from "@/components/solutions/SolutionCard";
import { Solution } from "@/types/solution";
import { PROCESS_STEPS } from "@/data/process";
import { FAQ_ITEMS } from "@/data/faq";
import { ArrowUpRightIcon, CheckCircleIcon, DownloadIcon, SolutionIcon } from "@/components/ui/Icons";

interface SolutionDetailTemplateProps {
  solution: Solution;
  related: Solution[];
}

export default function SolutionDetailTemplate({
  solution,
  related,
}: SolutionDetailTemplateProps) {
  const quoteHref = `/request-quote?category=${solution.category}&solution=${solution.slug}`;

  const matchingFaqs =
    solution.faq && solution.faq.length > 0
      ? solution.faq.map((f, idx) => ({
          id: `${solution.id}-faq-${idx}`,
          category: "General Questions" as const,
          question: f.question,
          answer: f.answer,
        }))
      : FAQ_ITEMS.filter((f) =>
          solution.category === "software"
            ? f.category === "Software Questions" ||
              f.category === "Quotation and Enquiry Questions"
            : f.category === "Hardware Questions" ||
              f.category === "Quotation and Enquiry Questions"
        );

  return (
    <>
      <section className={styles.section}>
        <Container>
          <div className={styles.twoCol}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                <span
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "var(--radius-sm)",
                    backgroundColor: "var(--color-primary-light)",
                    color: "var(--color-primary)",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <SolutionIcon name={solution.icon} size={22} />
                </span>
                <h1 style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", margin: 0 }}>
                  {solution.name}
                </h1>
              </div>

              <p style={{ fontSize: "1.0625rem", marginBottom: 20 }}>{solution.description}</p>

              {solution.provisionalNote && (
                <div className={styles.noticeBanner} style={{ marginBottom: 24 }}>
                  {solution.provisionalNote}
                </div>
              )}

              <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                <Button href={quoteHref} variant="primary" size="md">
                  <span>Request a Quote</span>
                  <ArrowUpRightIcon size={16} />
                </Button>
                <Button
                  href={`/contact?category=${solution.category}&solution=${solution.slug}`}
                  variant="outline"
                  size="md"
                >
                  Contact Our Team
                </Button>
              </div>
            </div>

            <div className={styles.imageBox}>
              <Image
                src={solution.heroImage}
                alt={solution.heroImageAlt}
                fill
                priority
                sizes="(max-width: 960px) 100vw, 580px"
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.sectionMuted}>
        <Container>
          <div className={styles.twoCol}>
            <div className={styles.panel}>
              <h2 className={styles.blockTitle}>
                {solution.category === "software"
                  ? "Digital Capabilities & Deliverables"
                  : "Engineering Capabilities"}
              </h2>
              <ul className={styles.checkList}>
                {solution.capabilities.map((cap) => (
                  <li key={cap} className={styles.checkItem}>
                    <CheckCircleIcon size={18} className={styles.checkIcon} />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>

              <h3 style={{ marginTop: 24, marginBottom: 12, fontSize: "1.0625rem" }}>
                Key Features
              </h3>
              <ul className={styles.checkList}>
                {solution.features.map((feat) => (
                  <li key={feat} className={styles.checkItem}>
                    <CheckCircleIcon size={18} className={styles.checkIcon} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.panel}>
              <h2 className={styles.blockTitle}>Business Benefits</h2>
              <ul className={styles.checkList}>
                {solution.benefits.map((benefit) => (
                  <li key={benefit} className={styles.checkItem}>
                    <CheckCircleIcon size={18} className={styles.checkIcon} />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              <h3 style={{ marginTop: 24, marginBottom: 12, fontSize: "1.0625rem" }}>
                Applications &amp; Use Cases
              </h3>
              <div className={styles.tagRow}>
                {solution.applications.map((app) => (
                  <Badge key={app} variant="orangeSoft">
                    {app}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {solution.specifications && solution.specifications.length > 0 && (
        <section className={styles.section}>
          <Container>
            <h2 className={styles.blockTitle}>Technical Specifications</h2>
            <ProductSpecifications specifications={solution.specifications} />
          </Container>
        </section>
      )}

      {solution.documents && solution.documents.length > 0 && (
        <section className={styles.section}>
          <Container>
            <h2 className={styles.blockTitle}>Documentation</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {solution.documents.map((doc) => (
                <div key={doc.title} className={styles.docCard}>
                  <span style={{ fontWeight: 700, color: "var(--color-heading)" }}>
                    {doc.title}
                  </span>
                  <Button href={doc.url} download variant="outlineOrange" size="sm">
                    <DownloadIcon size={15} />
                    <span>Download</span>
                  </Button>
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className={styles.section}>
        <Container>
          <h2 className={styles.blockTitle} style={{ marginBottom: 20 }}>
            Development &amp; Delivery Lifecycle
          </h2>
          <div className={styles.grid3}>
            {PROCESS_STEPS.map((step) => (
              <div key={step.number} className={styles.panelMuted} style={{ padding: 20 }}>
                <span
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 800,
                    color: "var(--color-primary-accessible)",
                  }}
                >
                  Step {step.number}
                </span>
                <h3 style={{ marginTop: 6, marginBottom: 6, fontSize: "1.0625rem" }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: "0.875rem" }}>{step.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {related.length > 0 && (
        <section className={styles.sectionMuted}>
          <Container>
            <h2 className={styles.blockTitle} style={{ marginBottom: 24 }}>
              Related Solutions
            </h2>
            <div className={styles.grid3}>
              {related.map((item) => (
                <SolutionCard
                  key={item.id}
                  solution={item}
                  showQuoteButton={item.category === "hardware"}
                />
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className={styles.section}>
        <Container>
          <div style={{ maxWidth: 820, marginBottom: 48 }}>
            <h2 className={styles.blockTitle}>Solution Questions</h2>
            <Accordion items={matchingFaqs} />
          </div>

          <div className={styles.ctaBanner}>
            <div>
              <h2 className={styles.ctaTitle}>Discuss Your {solution.name} Project</h2>
              <p className={styles.ctaText}>
                Share your technical requirements and receive a customized quotation from Intexora
                Global.
              </p>
            </div>
            <div className={styles.ctaActions}>
              <Button href={quoteHref} variant="white">
                <span>Request a Quote</span>
                <ArrowUpRightIcon size={16} />
              </Button>
              <Button href="/contact" variant="dark">
                Contact Our Team
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
