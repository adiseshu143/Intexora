import React from "react";
import Link from "next/link";
import styles from "./Footer.module.scss";
import Container from "@/components/ui/Container";
import { MailIcon, MapPinIcon, PhoneIcon } from "@/components/ui/Icons";
import { COMPANY_INFO } from "@/data/company";
import { FOOTER_QUICK_LINKS } from "@/data/navigation";
import { SOFTWARE_SOLUTIONS } from "@/data/software-solutions";
import { HARDWARE_SOLUTIONS } from "@/data/hardware-solutions";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.grid}>
          <div className={styles.brandCol}>
            <Link href="/" className={styles.logo}>
              <span>
                {COMPANY_INFO.shortWordmark}
                <span className={styles.logoDot}>.</span>
              </span>
              <span className={styles.logoSub}>Global</span>
            </Link>
            <p className={styles.brandDesc}>{COMPANY_INFO.footerDescription}</p>
          </div>

          <div>
            <h3 className={styles.colTitle}>Quick Links</h3>
            <ul className={styles.linkList}>
              {FOOTER_QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={styles.link}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={styles.colTitle}>Software Solutions</h3>
            <ul className={styles.linkList}>
              {SOFTWARE_SOLUTIONS.filter((s) => s.published).map((item) => (
                <li key={item.id}>
                  <Link href={`/solutions/software/${item.slug}`} className={styles.link}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={styles.colTitle}>Hardware Solutions</h3>
            <ul className={styles.linkList}>
              {HARDWARE_SOLUTIONS.filter((s) => s.published).map((item) => (
                <li key={item.id}>
                  <Link href={`/solutions/hardware/${item.slug}`} className={styles.link}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={styles.colTitle}>Contact</h3>
            <address className={styles.contactList}>
              <div className={styles.contactItem}>
                <MailIcon size={16} className={styles.contactIcon} />
                <a href={`mailto:${COMPANY_INFO.contact.email}`} className={styles.contactLink}>
                  {COMPANY_INFO.contact.email}
                </a>
              </div>
              {COMPANY_INFO.contact.phone && (
                <div className={styles.contactItem}>
                  <PhoneIcon size={16} className={styles.contactIcon} />
                  <a href={`tel:${COMPANY_INFO.contact.phone}`} className={styles.contactLink}>
                    {COMPANY_INFO.contact.phone}
                  </a>
                </div>
              )}
              {COMPANY_INFO.contact.address && (
                <div className={styles.contactItem}>
                  <MapPinIcon size={16} className={styles.contactIcon} />
                  <span>{COMPANY_INFO.contact.address}</span>
                </div>
              )}
              {(!COMPANY_INFO.contact.phone || !COMPANY_INFO.contact.address) && (
                <p className={styles.pendingNote}>
                  Phone, office address, and social links will be displayed once verified by Intexora
                  Global.
                </p>
              )}
            </address>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>{COMPANY_INFO.copyrightText}</p>
          <div className={styles.legalLinks}>
            <Link href="/privacy-policy" className={styles.link}>
              Privacy Policy
            </Link>
            <span className={styles.legalDivider} aria-hidden="true">
              |
            </span>
            <Link href="/terms-and-conditions" className={styles.link}>
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
