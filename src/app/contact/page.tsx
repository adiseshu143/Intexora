import React from "react";
import type { Metadata } from "next";
import styles from "./ContactQuote.module.scss";
import PageHero from "@/components/layout/PageHero";
import Container from "@/components/ui/Container";
import ContactForm from "@/components/forms/ContactForm";
import { COMPANY_INFO } from "@/data/company";
import { isValidSolutionSelection } from "@/lib/solutions";
import { buildPageMetadata } from "@/lib/seo";
import { CheckCircleIcon, GlobeIcon, MailIcon, MapPinIcon, PhoneIcon } from "@/components/ui/Icons";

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
      <PageHero
        label="CONTACT US"
        titlePrefix="Start a Conversation With"
        titleHighlight="Intexora Global."
        description="Share your website, software application, brand identity, IoT, or custom hardware engineering requirements using the enquiry form below."
        imageSrc="/images/contact/contact-hero-3d.png"
        imageAlt="3D communication illustration representing project enquiries and technical consultation"
      />

      <section className={styles.section}>
        <Container>
          <div className={styles.grid}>
            <div className={styles.infoColumn}>
              <div className={styles.channelsCard}>
                <p className={styles.sectionLabel}>DIRECT CHANNELS</p>
                <h2 className={styles.cardHeading}>Official Contact Information</h2>
                <div className={styles.channelList}>
                  <div className={styles.channelItem}>
                    <span className={styles.channelIcon}>
                      <MailIcon size={18} />
                    </span>
                    <div>
                      <div className={styles.channelLabel}>Official Email</div>
                      <a href={`mailto:${contact.email}`} className={styles.channelValue}>
                        {contact.email}
                      </a>
                    </div>
                  </div>

                  <div className={styles.channelItem}>
                    <span className={styles.channelIcon}>
                      <GlobeIcon size={18} />
                    </span>
                    <div>
                      <div className={styles.channelLabel}>Official Website</div>
                      <a
                        href={officialWebsiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.channelValue}
                      >
                        intexoraglobal.com
                      </a>
                    </div>
                  </div>

                  {contact.phone && (
                    <div className={styles.channelItem}>
                      <span className={styles.channelIcon}>
                        <PhoneIcon size={18} />
                      </span>
                      <div>
                        <div className={styles.channelLabel}>Phone</div>
                        <a href={`tel:${contact.phone}`} className={styles.channelValue}>
                          {contact.phone}
                        </a>
                      </div>
                    </div>
                  )}

                  {contact.address && (
                    <div className={styles.channelItem}>
                      <span className={styles.channelIcon}>
                        <MapPinIcon size={18} />
                      </span>
                      <div>
                        <div className={styles.channelLabel}>Office Address</div>
                        <p className={styles.channelValue}>{contact.address}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className={styles.darkGuideCard}>
                <p className={styles.darkLabel}>ENQUIRY PROCESS</p>
                <h3 className={styles.darkTitle}>Structured Project Review</h3>
                <ul className={styles.guideList}>
                  <li className={styles.guideItem}>
                    <CheckCircleIcon size={17} className={styles.orangeIcon} />
                    <span>Select either Software &amp; Digital or Hardware &amp; Engineering</span>
                  </li>
                  <li className={styles.guideItem}>
                    <CheckCircleIcon size={17} className={styles.orangeIcon} />
                    <span>Specify the relevant solution area and functional goals</span>
                  </li>
                  <li className={styles.guideItem}>
                    <CheckCircleIcon size={17} className={styles.orangeIcon} />
                    <span>Direct technical follow-up coordinated via {contact.email}</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className={styles.formCard}>
              <p className={styles.sectionLabel}>PROJECT ENQUIRY</p>
              <h2 className={styles.cardHeading}>Tell Us About Your Project</h2>
              <ContactForm defaultCategory={category} defaultSolutionSlug={solutionSlug} />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
