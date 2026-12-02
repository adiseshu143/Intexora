import React from "react";
import type { Metadata } from "next";
import styles from "@/styles/InnerPage.module.scss";
import PageBanner from "@/components/layout/PageBanner";
import Container from "@/components/ui/Container";
import ContactForm from "@/components/forms/ContactForm";
import { COMPANY_INFO } from "@/data/company";
import { isValidSolutionSelection } from "@/lib/solutions";
import { buildPageMetadata } from "@/lib/seo";
import { GlobeIcon, MailIcon, MapPinIcon, PhoneIcon } from "@/components/ui/Icons";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Intexora Global",
  description:
    "Connect with Intexora Global regarding software development, brand design, IoT, embedded systems, and customized hardware engineering.",
  path: "/contact",
});

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; solution?: string }>;
}) {
  const params = await searchParams;
  const category = params.category === "hardware" ? "hardware" : "software";
  const solutionSlug =
    params.solution && isValidSolutionSelection(category, params.solution)
      ? params.solution
      : "";

  const { contact, officialWebsiteUrl } = COMPANY_INFO;

  return (
    <>
      <PageBanner
        title="Contact Intexora Global"
        description="Share your software or hardware engineering enquiry below, or contact our team directly at contact@intexoraglobal.com."
      />

      <section className={styles.section}>
        <Container>
          <div className={styles.twoCol}>
            <div className={styles.panel}>
              <h2 className={styles.blockTitle}>Project &amp; Solution Enquiry</h2>
              <ContactForm defaultCategory={category} defaultSolutionSlug={solutionSlug} />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <div className={styles.panelMuted}>
                <h2 className={styles.blockTitle}>Verified Contact Details</h2>
                <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                  <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                    <MailIcon size={20} className={styles.checkIcon} />
                    <div>
                      <div style={{ fontWeight: 700, color: "var(--color-heading)" }}>
                        Official Email
                      </div>
                      <a href={`mailto:${contact.email}`}>{contact.email}</a>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                    <GlobeIcon size={20} className={styles.checkIcon} />
                    <div>
                      <div style={{ fontWeight: 700, color: "var(--color-heading)" }}>
                        Official Website
                      </div>
                      <a href={officialWebsiteUrl} target="_blank" rel="noopener noreferrer">
                        {officialWebsiteUrl}
                      </a>
                    </div>
                  </div>

                  {contact.phone && (
                    <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                      <PhoneIcon size={20} className={styles.checkIcon} />
                      <div>
                        <div style={{ fontWeight: 700, color: "var(--color-heading)" }}>Phone</div>
                        <a href={`tel:${contact.phone}`}>{contact.phone}</a>
                      </div>
                    </div>
                  )}

                  {contact.address && (
                    <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                      <MapPinIcon size={20} className={styles.checkIcon} />
                      <div>
                        <div style={{ fontWeight: 700, color: "var(--color-heading)" }}>
                          Office Address
                        </div>
                        <p>{contact.address}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {(!contact.phone || !contact.address) && (
                <div className={styles.panel}>
                  <h3 style={{ marginBottom: 8 }}>Pending Contact Fields</h3>
                  <p style={{ fontSize: "0.9rem" }}>
                    Phone number, physical office address, WhatsApp number, and social media URLs
                    were not published on the official Intexora Global website and are omitted
                    here until officially confirmed.
                  </p>
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
