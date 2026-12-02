import React from "react";
import type { Metadata } from "next";
import styles from "@/styles/InnerPage.module.scss";
import PageBanner from "@/components/layout/PageBanner";
import Container from "@/components/ui/Container";
import QuoteRequestForm from "@/components/forms/QuoteRequestForm";
import { isValidSolutionSelection } from "@/lib/solutions";
import { buildPageMetadata } from "@/lib/seo";
import { CheckCircleIcon } from "@/components/ui/Icons";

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
      <PageBanner
        title="Request a Customized Quote"
        description="Select your software or hardware solution category below and outline your project requirements for an engineering and commercial review."
      />

      <section className={styles.section}>
        <Container>
          <div className={styles.twoCol}>
            <div className={styles.panel}>
              <h2 className={styles.blockTitle}>Project Enquiry &amp; Quotation Form</h2>
              <QuoteRequestForm
                defaultCategory={validatedCategory}
                defaultSolutionSlug={validatedSolution}
              />
            </div>

            <div className={styles.panelMuted}>
              <h2 className={styles.blockTitle}>How Quotations Are Prepared</h2>
              <ul className={styles.checkList}>
                <li className={styles.checkItem}>
                  <CheckCircleIcon size={18} className={styles.checkIcon} />
                  <span>
                    Solution category dynamically aligns available Software or Hardware offerings.
                  </span>
                </li>
                <li className={styles.checkItem}>
                  <CheckCircleIcon size={18} className={styles.checkIcon} />
                  <span>
                    Requirements are reviewed against technical feasibility, timeline, and scope.
                  </span>
                </li>
                <li className={styles.checkItem}>
                  <CheckCircleIcon size={18} className={styles.checkIcon} />
                  <span>
                    Enquiries can also be emailed directly to{" "}
                    <a
                      href="mailto:contact@intexoraglobal.com"
                      style={{ color: "var(--color-primary-accessible)", fontWeight: 600 }}
                    >
                      contact@intexoraglobal.com
                    </a>
                    .
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
