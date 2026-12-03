import React from "react";
import styles from "./ContactInformation.module.scss";
import { GlobeIcon, MailIcon, MessageSquareIcon } from "@/components/ui/Icons";
import { COMPANY_INFO } from "@/data/company";

export default function ContactInformation() {
  const { contact, officialWebsiteUrl } = COMPANY_INFO;

  return (
    <div className={styles.timeline} data-contact-timeline>
      <div className={styles.rail} aria-hidden="true" />

      <div className={styles.item} data-contact-item>
        <span className={styles.dot} aria-hidden="true" />
        <span className={styles.iconBox} aria-hidden="true">
          <MailIcon size={18} />
        </span>
        <div className={styles.textGroup}>
          <div className={styles.label}>Official Email</div>
          <a href={`mailto:${contact.email}`} className={styles.linkValue}>
            {contact.email}
          </a>
        </div>
      </div>

      <div className={styles.item} data-contact-item>
        <span className={styles.dot} aria-hidden="true" />
        <span className={styles.iconBox} aria-hidden="true">
          <GlobeIcon size={18} />
        </span>
        <div className={styles.textGroup}>
          <div className={styles.label}>Official Website</div>
          <a
            href={officialWebsiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.linkValue}
          >
            intexoraglobal.com
          </a>
        </div>
      </div>

      <div className={styles.item} data-contact-item>
        <span className={styles.dot} aria-hidden="true" />
        <span className={styles.iconBox} aria-hidden="true">
          <MessageSquareIcon size={18} />
        </span>
        <div className={styles.textGroup}>
          <div className={styles.label}>Project Coordination</div>
          <p className={styles.subText}>
            Available for project discussions and technical collaboration.
          </p>
        </div>
      </div>
    </div>
  );
}
