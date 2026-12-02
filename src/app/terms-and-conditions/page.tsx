import React from "react";
import type { Metadata } from "next";
import styles from "@/styles/InnerPage.module.scss";
import PageBanner from "@/components/layout/PageBanner";
import Container from "@/components/ui/Container";
import { COMPANY_INFO } from "@/data/company";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions",
  description: "Terms and Conditions governing website usage and project enquiries with Intexora Global.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <>
      <PageBanner
        title="Terms & Conditions"
        description={`Terms governing use of the ${COMPANY_INFO.name} website and project enquiry submissions.`}
      />

      <section className={styles.section}>
        <Container>
          <div className={styles.prose}>
            <p>
              <strong>Template Notice:</strong> Review and finalize these Terms &amp; Conditions
              with your organization&apos;s legal counsel prior to production release.
            </p>
            <h2>1. Solution Information</h2>
            <p>
              Descriptions of Software &amp; Digital Solutions and Hardware &amp; Engineering
              Solutions are provided for general overview and initial scoping. Final technical
              specifications, deliverables, and timelines are defined in executed project contracts.
            </p>
            <h2>2. Quotations &amp; Enquiries</h2>
            <p>
              Submitting a Request a Quote form initiates technical review and does not create a
              binding agreement until formal commercial terms are agreed in writing.
            </p>
            <h2>3. Contact</h2>
            <p>
              Questions regarding these terms can be sent to{" "}
              <a
                href={`mailto:${COMPANY_INFO.contact.email}`}
                style={{ color: "var(--color-primary-accessible)" }}
              >
                {COMPANY_INFO.contact.email}
              </a>
              .
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
