"use client";

import React from "react";
import Link from "next/link";
import styles from "./SolutionsMegaMenu.module.scss";
import { MEGA_MENU_GROUPS } from "@/data/navigation";
import { ArrowRightIcon, SolutionIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utilities";

interface SolutionsMegaMenuProps {
  id?: string;
  onSelect: () => void;
}

export default function SolutionsMegaMenu({ id, onSelect }: SolutionsMegaMenuProps) {
  const { software, hardware } = MEGA_MENU_GROUPS;

  return (
    <div id={id} className={styles.panel} role="menu" aria-label="Solutions Mega Menu">
      <div className={styles.hoverBridge} aria-hidden="true" />
      <div className={styles.columns}>
        <div className={styles.col}>
          <div className={styles.colHeading}>{software.heading}</div>
          <div className={styles.itemList}>
            {software.items.map((item) => (
              <Link
                key={item.id}
                href={`/solutions/software/${item.slug}`}
                role="menuitem"
                className={styles.itemLink}
                onClick={onSelect}
              >
                <span className={styles.itemIcon}>
                  <SolutionIcon name={item.icon} size={17} />
                </span>
                <div>
                  <div className={styles.itemTitle}>{item.name}</div>
                  <div className={styles.itemDesc}>{item.shortDescription}</div>
                </div>
              </Link>
            ))}
          </div>
          <div className={styles.colFooter}>
            <Link href={software.viewAllHref} className={styles.colFooterLink} onClick={onSelect}>
              <span>Software &amp; Digital Solutions</span>
              <ArrowRightIcon size={14} />
            </Link>
          </div>
        </div>

        <div className={cn(styles.col, styles.colDivider)}>
          <div className={styles.colHeading}>{hardware.heading}</div>
          <div className={styles.itemList}>
            {hardware.items.map((item) => (
              <Link
                key={item.id}
                href={`/solutions/hardware/${item.slug}`}
                role="menuitem"
                className={styles.itemLink}
                onClick={onSelect}
              >
                <span className={styles.itemIcon}>
                  <SolutionIcon name={item.icon} size={17} />
                </span>
                <div>
                  <div className={styles.itemTitle}>{item.name}</div>
                  <div className={styles.itemDesc}>{item.shortDescription}</div>
                </div>
              </Link>
            ))}
          </div>
          <div className={styles.colFooter}>
            <Link href={hardware.viewAllHref} className={styles.colFooterLink} onClick={onSelect}>
              <span>Hardware &amp; Engineering Solutions</span>
              <ArrowRightIcon size={14} />
            </Link>
          </div>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <span className={styles.bottomHint}>
          Explore all software &amp; hardware capabilities across Intexora Global
        </span>
        <Link href="/solutions" className={styles.viewAllBtn} onClick={onSelect}>
          <span>View All Solutions</span>
          <ArrowRightIcon size={14} />
        </Link>
      </div>
    </div>
  );
}
