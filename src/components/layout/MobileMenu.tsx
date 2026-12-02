"use client";

import React, { useState } from "react";
import Link from "next/link";
import styles from "./MobileMenu.module.scss";
import Button from "@/components/ui/Button";
import { ArrowUpRightIcon, ChevronDownIcon } from "@/components/ui/Icons";
import { HEADER_CTA, MEGA_MENU_GROUPS, getDesktopNavLinks } from "@/data/navigation";
import { cn } from "@/lib/utilities";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  pathname: string;
}

export default function MobileMenu({ isOpen, onClose, pathname }: MobileMenuProps) {
  const [solutionsOpen, setSolutionsOpen] = useState(true);
  const [swOpen, setSwOpen] = useState(true);
  const [hwOpen, setHwOpen] = useState(false);

  if (!isOpen) return null;

  const navLinks = getDesktopNavLinks();

  return (
    <div
      className={styles.backdrop}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <nav className={styles.drawer} aria-label="Mobile navigation">
        <ul className={styles.list}>
          {navLinks.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);

            if (item.href === "/solutions") {
              return (
                <li key={item.href}>
                  <button
                    type="button"
                    className={cn(styles.accordionTrigger, active && styles.active)}
                    aria-expanded={solutionsOpen}
                    onClick={() => setSolutionsOpen((prev) => !prev)}
                  >
                    <span>Solutions</span>
                    <ChevronDownIcon
                      size={16}
                      className={cn(styles.chevron, solutionsOpen && styles.chevronOpen)}
                    />
                  </button>

                  {solutionsOpen && (
                    <div className={styles.accordionGroup}>
                      <button
                        type="button"
                        className={styles.accordionTrigger}
                        style={{ padding: "8px 10px", fontSize: "0.875rem", fontWeight: 700 }}
                        aria-expanded={swOpen}
                        onClick={() => setSwOpen((prev) => !prev)}
                      >
                        <span>Software &amp; Digital</span>
                        <ChevronDownIcon
                          size={14}
                          className={cn(styles.chevron, swOpen && styles.chevronOpen)}
                        />
                      </button>
                      {swOpen && (
                        <div className={styles.subList}>
                          {MEGA_MENU_GROUPS.software.items.map((sub) => (
                            <Link
                              key={sub.id}
                              href={`/solutions/software/${sub.slug}`}
                              className={styles.subLink}
                              onClick={onClose}
                            >
                              {sub.name}
                            </Link>
                          ))}
                          <Link
                            href="/solutions/software"
                            className={styles.subLink}
                            style={{ fontWeight: 700, color: "var(--color-primary-accessible)" }}
                            onClick={onClose}
                          >
                            All Software Solutions →
                          </Link>
                        </div>
                      )}

                      <button
                        type="button"
                        className={styles.accordionTrigger}
                        style={{
                          padding: "8px 10px",
                          fontSize: "0.875rem",
                          fontWeight: 700,
                          marginTop: 6,
                        }}
                        aria-expanded={hwOpen}
                        onClick={() => setHwOpen((prev) => !prev)}
                      >
                        <span>Hardware &amp; Engineering</span>
                        <ChevronDownIcon
                          size={14}
                          className={cn(styles.chevron, hwOpen && styles.chevronOpen)}
                        />
                      </button>
                      {hwOpen && (
                        <div className={styles.subList}>
                          {MEGA_MENU_GROUPS.hardware.items.map((sub) => (
                            <Link
                              key={sub.id}
                              href={`/solutions/hardware/${sub.slug}`}
                              className={styles.subLink}
                              onClick={onClose}
                            >
                              {sub.name}
                            </Link>
                          ))}
                          <Link
                            href="/solutions/hardware"
                            className={styles.subLink}
                            style={{ fontWeight: 700, color: "var(--color-primary-accessible)" }}
                            onClick={onClose}
                          >
                            All Hardware Solutions →
                          </Link>
                        </div>
                      )}
                    </div>
                  )}
                </li>
              );
            }

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(styles.link, active && styles.active)}
                  onClick={onClose}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className={styles.footerCta}>
          <Button href={HEADER_CTA.href} fullWidth onClick={onClose}>
            <span>{HEADER_CTA.label}</span>
            <ArrowUpRightIcon size={16} />
          </Button>
          <Button href="/solutions" variant="outline" fullWidth onClick={onClose}>
            Explore Our Solutions
          </Button>
        </div>
      </nav>
    </div>
  );
}
