import React from "react";
import type { Metadata } from "next";
import styles from "../contact/ContactQuote.module.scss";
import PageHero from "@/components/layout/PageHero";
import Container from "@/components/ui/Container";
import QuoteRequestForm from "@/components/forms/QuoteRequestForm";
import { COMPANY_INFO } from "@/data/company";
import { isValidSolutionSelection } from "@/lib/solutions";
import { buildPageMetadata } from "@/lib/seo";
import { CheckCircleIcon, MailIcon } from "@/components/ui/Icons";

export const metadata: Metadata = buildPageMetadata({
  title: "Request a Quote",
  description:
    "Request a tailored quotation for Intexora Global Software & Digital Solutions or Hardware & Engineering Solutions.",
  path: "/request-quote",
});

export default async function RequestQuotePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; solution?: string }>;
}) {
  const params = await searchParams;
  const validatedCategory = params.category === "hardware" ? "hardware" : "software";
  const validatedSolution =
    params.solution && isValidSolutionSelection(validatedCategory, params.solution)
      ? params.solution
      : "";

  return (
    <>
      <PageHero
        label="PROJECT QUOTATION"
        titlePrefix="Request a"
        titleHighlight="Customized Quote."
        description="Select your software or hardware solution category below and outline your project scope for technical evaluation and quotation."
        imageSrc="/images/process/process-hero-3d.png"
        imageAlt="3D project scoping and engineering planning illustration"
      />

      <section className={styles.section}>
        <Container>
          <div className={styles.grid}>
            <div className={styles.infoColumn}>
              <div className={styles.channelsCard}>
                <p className={styles.sectionLabel}>QUOTATION GUIDE</p>
                <h2 className={styles.cardHeading}>How Quotations Are Prepared</h2>
                <div className={styles.stepsList}>
                  <div className={styles.stepRow}>
                    <span className={styles.stepNum}>01</span>
                    <div>
                      <div className={styles.stepTitle}>Select Domain &amp; Solution</div>
                      <p className={styles.stepDesc}>
                        Choose Software &amp; Digital or Hardware &amp; Engineering to dynamically
                        focus your enquiry options.
                      </p>
                    </div>
                  </div>
                  <div className={styles.stepRow}>
                    <span className={styles.stepNum}>02</span>
                    <div>
                      <div className={styles.stepTitle}>Outline Functional Requirements</div>
                      <p className={styles.stepDesc}>
                        Describe deliverables, environment constraints, or integration needs along
                        with optional timeline targets.
                      </p>
                    </div>
                  </div>
                  <div className={styles.stepRow}>
                    <span className={styles.stepNum}>03</span>
                    <div>
                      <div className={styles.stepTitle}>Technical &amp; Scope Review</div>
                      <p className={styles.stepDesc}>
                        Our team reviews feasibility and prepares a clear next-step proposal via{" "}
                        {COMPANY_INFO.contact.email}.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className={styles.darkGuideCard}>
                <p className={styles.darkLabel}>PREFER DIRECT EMAIL?</p>
                <h3 className={styles.darkTitle}>Send Specifications Directly</h3>
                <ul className={styles.guideList}>
                  <li className={styles.guideItem}>
                    <MailIcon size={17} className={styles.orangeIcon} />
                    <a href={`mailto:${COMPANY_INFO.contact.email}`} style={{ color: "#FFFFFF" }}>
                      {COMPANY_INFO.contact.email}
                    </a>
                  </li>
                  <li className={styles.guideItem}>
                    <CheckCircleIcon size={17} className={styles.orangeIcon} />
                    <span>Ideal for combined software + hardware system briefs</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className={styles.formCard}>
              <p className={styles.sectionLabel}>QUOTATION FORM</p>
              <h2 className={styles.cardHeading}>Share Your Project Details</h2>
              <QuoteRequestForm
                defaultCategory={validatedCategory}
                defaultSolutionSlug={validatedSolution}
              />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
