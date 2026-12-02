import React from "react";
import styles from "./SolutionDetailTemplate.module.scss";
import PageHero from "@/components/layout/PageHero";
import Container from "@/components/ui/Container";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Accordion from "@/components/ui/Accordion";
import ProductSpecifications from "@/components/products/ProductSpecifications";
import SolutionCard from "@/components/solutions/SolutionCard";
import CTASection from "@/components/home/CTASection";
import { Solution } from "@/types/solution";
import { PROCESS_STEPS } from "@/data/process";
import { FAQ_ITEMS } from "@/data/faq";
import { ArrowUpRightIcon, CheckCircleIcon, DownloadIcon } from "@/components/ui/Icons";

interface SolutionDetailTemplateProps {
  solution: Solution;
  related: Solution[];
}

export default function SolutionDetailTemplate({
  solution,
  related,
}: SolutionDetailTemplateProps) {
  const quoteHref = `/request-quote?category=${solution.category}&solution=${solution.slug}`;
  const categoryLabel =
    solution.category === "software"
      ? "SOFTWARE & DIGITAL SOLUTIONS"
      : "HARDWARE & ENGINEERING SOLUTIONS";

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
      <PageHero
        label={categoryLabel}
        titlePrefix={solution.name}
        description={solution.description}
        imageSrc={solution.heroImage}
        imageAlt={solution.heroImageAlt}
        surface="white"
        actions={
          <>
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
          </>
        }
      />

      <section className={styles.sectionMuted}>
        <Container>
          <div className={styles.capabilitiesLayout}>
            <div className={styles.numberedCapabilities}>
              <p className={styles.sectionLabel}>CORE CAPABILITIES</p>
              <h2 className={styles.sectionTitle}>
                {solution.category === "software"
                  ? "Digital Scope & Deliverables"
                  : "Engineering Scope & Architecture"}
              </h2>

              <div className={styles.capGrid}>
                {solution.capabilities.map((cap, index) => (
                  <div key={cap} className={styles.capCard}>
                    <span className={styles.capNum}>0{index + 1}</span>
                    <span className={styles.capText}>{cap}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.darkFeaturesPanel}>
              <p className={styles.darkLabel}>IMPLEMENTATION STANDARDS</p>
              <h3 className={styles.darkTitle}>Key Technical Features</h3>
              <ul className={styles.darkList}>
                {solution.features.map((feat) => (
                  <li key={feat} className={styles.darkItem}>
                    <CheckCircleIcon size={18} className={styles.orangeIcon} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.sectionWhite}>
        <Container>
          <div className={styles.outcomesGrid}>
            <div className={styles.benefitsBox}>
              <p className={styles.sectionLabel}>VALUE DELIVERY</p>
              <h2 className={styles.sectionTitle}>Practical Business Benefits</h2>
              <ul className={styles.benefitsList}>
                {solution.benefits.map((benefit) => (
                  <li key={benefit} className={styles.benefitItem}>
                    <CheckCircleIcon size={18} className={styles.orangeIcon} />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.applicationsBox}>
              <p className={styles.sectionLabel}>USE CASES</p>
              <h2 className={styles.sectionTitle}>Applications &amp; Deployment Areas</h2>
              <div className={styles.tagGrid}>
                {solution.applications.map((app) => (
                  <Badge key={app} variant="orangeSoft">
                    {app}
                  </Badge>
                ))}
              </div>
              <div className={styles.appCtaRow}>
                <Button href={quoteHref} variant="outlineOrange" size="sm">
                  <span>Scope Your Use Case</span>
                  <ArrowUpRightIcon size={15} />
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {solution.specifications && solution.specifications.length > 0 && (
        <section className={styles.sectionMuted}>
          <Container>
            <p className={styles.sectionLabel}>PARAMETERS</p>
            <h2 className={styles.sectionTitle} style={{ marginBottom: 20 }}>
              Technical Specifications
            </h2>
            <ProductSpecifications specifications={solution.specifications} />
          </Container>
        </section>
      )}

      {solution.documents && solution.documents.length > 0 && (
        <section className={styles.sectionWhite}>
          <Container>
            <h2 className={styles.sectionTitle} style={{ marginBottom: 20 }}>
              Documentation
            </h2>
            <div className={styles.docsStack}>
              {solution.documents.map((doc) => (
                <div key={doc.title} className={styles.docCard}>
                  <span className={styles.docTitle}>{doc.title}</span>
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

      <section className={styles.sectionMuted}>
        <Container>
          <p className={styles.sectionLabel}>PROCESS</p>
          <h2 className={styles.sectionTitle} style={{ marginBottom: 24 }}>
            Development &amp; Delivery Lifecycle
          </h2>
          <div className={styles.lifecycleStrip}>
            {PROCESS_STEPS.map((step) => (
              <div key={step.number} className={styles.lifecycleCell}>
                <span className={styles.lifecycleStep}>Step {step.number}</span>
                <h3 className={styles.lifecycleTitle}>{step.title}</h3>
                <p className={styles.lifecycleDesc}>{step.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {related.length > 0 && (
        <section className={styles.sectionWhite}>
          <Container>
            <p className={styles.sectionLabel}>CONTINUE EXPLORING</p>
            <h2 className={styles.sectionTitle} style={{ marginBottom: 24 }}>
              Related Solutions
            </h2>
            <div className={styles.relatedGrid}>
              {related.map((item) => (
                <SolutionCard
                  key={item.id}
                  solution={item}
                  variant="compact"
                  showQuoteButton={item.category === "hardware"}
                />
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className={styles.sectionMuted}>
        <Container>
          <div className={styles.faqWrap}>
            <p className={styles.sectionLabel}>FAQ</p>
            <h2 className={styles.sectionTitle} style={{ marginBottom: 22 }}>
              Solution Questions
            </h2>
            <Accordion items={matchingFaqs} defaultOpenIndex={0} />
          </div>
        </Container>
      </section>

      <CTASection
        title={`Discuss Your ${solution.name} Project`}
        description="Share your project scope and operational requirements for a customized technical review and quotation."
        primaryLabel="Let's Talk"
        primaryHref={quoteHref}
        secondaryLabel="Contact Our Team"
        secondaryHref={`/contact?category=${solution.category}&solution=${solution.slug}`}
        surface="white"
      />
    </>
  );
}
