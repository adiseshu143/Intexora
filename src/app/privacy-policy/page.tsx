import React from "react";
import type { Metadata } from "next";
import styles from "@/styles/InnerPage.module.scss";
import PageBanner from "@/components/layout/PageBanner";
import Container from "@/components/ui/Container";
import { COMPANY_INFO } from "@/data/company";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description: "Privacy Policy and enquiry data handling practices for Intexora Global.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageBanner
        title="Privacy Policy"
        description={`How ${COMPANY_INFO.name} handles enquiry and quotation request information.`}
      />

      <section className={styles.section}>
        <Container>
          <div className={styles.prose}>
            <p>
              <strong>Template Notice:</strong> Review and finalize this Privacy Policy with your
              organization&apos;s legal advisor before commercial launch.
            </p>
            <h2>1. Information Collected via Enquiry Forms</h2>
            <p>
              When you submit a contact or quotation request on this website, we collect only the
              information you provide—such as your full name, email address, optional phone or
              company name, selected solution, and project requirements.
            </p>
            <h2>2. Use of Information</h2>
            <p>
              Submitted details are used strictly to evaluate technical scope, respond to your
              enquiry, and prepare requested project quotations.
            </p>
            <h2>3. Security &amp; Contact</h2>
            <p>
              Requests are validated server-side and transmitted only when an authorized email or
              webhook delivery transport is configured. For privacy enquiries, contact{" "}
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
