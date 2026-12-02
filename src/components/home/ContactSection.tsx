import React from "react";
import styles from "./ContactSection.module.scss";
import Container from "@/components/ui/Container";
import MotionReveal from "@/components/ui/MotionReveal";
import ContactForm from "@/components/forms/ContactForm";
import { GlobeIcon, MailIcon, MapPinIcon, PhoneIcon } from "@/components/ui/Icons";
import { COMPANY_INFO } from "@/data/company";

export default function ContactSection() {
  const { contact, officialWebsiteUrl } = COMPANY_INFO;

  return (
    <section className={styles.section} id="contact">
      <Container>
        <MotionReveal>
          <div className={styles.layout}>
            <div>
              <h2 className={styles.heading}>Discuss Your Project With Intexora Global</h2>
              <p className={styles.description}>
                Looking for custom website or application development, brand design, IoT systems, or
                tailored electronic and mechanical hardware? Send your requirements below.
              </p>
            </div>

            <div className={styles.formBox}>
              <ContactForm compact />
            </div>

            <div className={styles.infoBox}>
              <div className={styles.infoItem}>
                <span className={styles.infoIcon}>
                  <MailIcon size={18} />
                </span>
                <div>
                  <div className={styles.infoLabel}>Official Email</div>
                  <a href={`mailto:${contact.email}`} className={styles.infoValue}>
                    {contact.email}
                  </a>
                </div>
              </div>

              <div className={styles.infoItem}>
                <span className={styles.infoIcon}>
                  <GlobeIcon size={18} />
                </span>
                <div>
                  <div className={styles.infoLabel}>Official Website</div>
                  <a
                    href={officialWebsiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.infoValue}
                  >
                    intexoraglobal.com
                  </a>
                </div>
              </div>

              {contact.phone && (
                <div className={styles.infoItem}>
                  <span className={styles.infoIcon}>
                    <PhoneIcon size={18} />
                  </span>
                  <div>
                    <div className={styles.infoLabel}>Phone</div>
                    <a href={`tel:${contact.phone}`} className={styles.infoValue}>
                      {contact.phone}
                    </a>
                  </div>
                </div>
              )}

              {contact.address && (
                <div className={styles.infoItem}>
                  <span className={styles.infoIcon}>
                    <MapPinIcon size={18} />
                  </span>
                  <div>
                    <div className={styles.infoLabel}>Office Address</div>
                    <div className={styles.infoValue}>{contact.address}</div>
                  </div>
                </div>
              )}

              {(!contact.phone || !contact.address) && (
                <div className={styles.pendingBox}>
                  <strong>Additional Contact Channels:</strong> Direct telephone, office address,
                  and official social links are pending confirmation from Intexora Global.
                </div>
              )}
            </div>
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
