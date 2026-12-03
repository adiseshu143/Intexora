import React from "react";
import Link from "next/link";
import styles from "./Footer.module.scss";
import FooterMotion from "./FooterMotion";
import {
  ArrowUpRightIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  SocialBrandIcon,
} from "@/components/ui/Icons";
import { COMPANY_INFO } from "@/data/company";
import { FOOTER_QUICK_LINKS } from "@/data/navigation";
import { SOFTWARE_SOLUTIONS } from "@/data/software-solutions";
import { HARDWARE_SOLUTIONS } from "@/data/hardware-solutions";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <FooterMotion>
        <div className={styles.shell}>
          {/* Floating White Footer Card */}
          <div className={styles.floatingCard} data-footer-card>
            <div className={styles.grid}>
              {/* Column 1: Company Identity */}
              <div className={styles.brandCol}>
                <Link href="/" className={styles.logo}>
                  <span className={styles.logoPrimary}>
                    {COMPANY_INFO.shortWordmark}
                    <span className={styles.logoDot}>.</span>
                  </span>
                  <span className={styles.logoSub}>GLOBAL</span>
                </Link>
                <p className={styles.brandDesc}>{COMPANY_INFO.footerDescription}</p>
                {COMPANY_INFO.socialLinks.length > 0 && (
                  <ul className={styles.socialRow} aria-label="Social media channels">
                    {COMPANY_INFO.socialLinks.map((social) => (
                      <li key={social.platform}>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.socialLink}
                          aria-label={social.label}
                        >
                          <SocialBrandIcon platform={social.platform} size={18} />
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Column 2: Quick Links */}
              <nav aria-label="Quick Links">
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
              </nav>

              {/* Column 3: Software Solutions */}
              <nav aria-label="Software Solutions">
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
              </nav>

              {/* Column 4: Hardware Solutions */}
              <nav aria-label="Hardware Solutions">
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
              </nav>

              {/* Column 5: Contact */}
              <div className={styles.contactCol}>
                <h3 className={styles.colTitle}>Contact</h3>
                <address className={styles.contactList}>
                  <div className={styles.contactItem}>
                    <MailIcon size={16} className={styles.contactIcon} />
                    <a
                      href={`mailto:${COMPANY_INFO.contact.email}`}
                      className={styles.emailLink}
                    >
                      {COMPANY_INFO.contact.email}
                    </a>
                  </div>
                  {COMPANY_INFO.contact.phone && (
                    <div className={styles.contactItem}>
                      <PhoneIcon size={16} className={styles.contactIcon} />
                      <a href={`tel:${COMPANY_INFO.contact.phone}`} className={styles.link}>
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
                  <p className={styles.contactCopy}>
                    Have a project in mind? Connect with us to discuss your requirements.
                  </p>
                  <Link href="/request-quote" className={styles.talkCta}>
                    <span>Let&apos;s Talk</span>
                    <ArrowUpRightIcon size={15} className={styles.talkArrow} />
                  </Link>
                </address>
              </div>
            </div>

            {/* Divider & Bottom Legal Row inside Floating Card */}
            <div className={styles.bottomBar}>
              <p className={styles.copyright}>
                &copy; {currentYear} INTEXORA Global. All rights reserved.
              </p>
              <div className={styles.legalLinks}>
                <Link href="/privacy-policy" className={styles.legalLink}>
                  Privacy Policy
                </Link>
                <span className={styles.legalDivider} aria-hidden="true">
                  |
                </span>
                <Link href="/terms-and-conditions" className={styles.legalLink}>
                  Terms &amp; Conditions
                </Link>
              </div>
            </div>
          </div>

          {/* Oversized Cropped Brand Watermark */}
          <div className={styles.watermarkWrap} aria-hidden="true" data-footer-watermark>
            <span className={styles.watermarkText}>{COMPANY_INFO.shortWordmark}</span>
          </div>
        </div>
      </FooterMotion>
    </footer>
  );
}
