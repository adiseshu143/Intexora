"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./IndustryFanCard.module.scss";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  BriefcaseIcon,
  CpuIcon,
  FactoryIcon,
  HomeIcon,
  MonitorIcon,
  ZapIcon,
} from "@/components/ui/Icons";
import { IndustryItem } from "@/types/company";
import { cn } from "@/lib/utilities";

export function IndustryCategoryIcon({
  icon,
  size = 19,
}: {
  icon: IndustryItem["icon"];
  size?: number;
}) {
  switch (icon) {
    case "monitor":
      return <MonitorIcon size={size} />;
    case "home":
      return <HomeIcon size={size} />;
    case "cpu":
      return <CpuIcon size={size} />;
    case "factory":
      return <FactoryIcon size={size} />;
    case "zap":
      return <ZapIcon size={size} />;
    case "briefcase":
      return <BriefcaseIcon size={size} />;
  }
}

interface IndustryFanCardProps {
  item: IndustryItem;
  isActive: boolean;
  isVisible: boolean;
  isOuterTier: boolean;
  onSelect: () => void;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  cardRef: (el: HTMLDivElement | null) => void;
  detailRef: (el: HTMLDivElement | null) => void;
}

export default function IndustryFanCard({
  item,
  isActive,
  isVisible,
  isOuterTier,
  onSelect,
  onHoverStart,
  onHoverEnd,
  cardRef,
  detailRef,
}: IndustryFanCardProps) {
  return (
    <article
      ref={cardRef}
      className={cn(
        styles.card,
        isActive ? styles.cardActive : styles.cardInactive,
        !isActive && isOuterTier && styles.cardOuterTint
      )}
      aria-hidden={!isVisible && !isActive}
      onMouseEnter={!isActive && isVisible ? onHoverStart : undefined}
      onMouseLeave={!isActive && isVisible ? onHoverEnd : undefined}
    >
      {/* Top Meta: Industry Number + Category Icon */}
      <div className={styles.topBar}>
        <span className={cn(styles.numberBadge, isActive && styles.numberBadgeActive)}>
          {item.number}
        </span>
        <span className={cn(styles.iconBadge, isActive && styles.iconBadgeActive)}>
          <IndustryCategoryIcon icon={item.icon} size={isActive ? 19 : 16} />
        </span>
      </div>

      {/* 3D Technology Illustration Stage (~45% height when active) */}
      <div className={cn(styles.visualStage, isActive ? styles.visualActive : styles.visualInactive)}>
        <div className={styles.imageBox}>
          <Image
            src={item.imageSrc}
            alt={item.imageAlt}
            fill
            sizes={isActive ? "380px" : "250px"}
            className={styles.imageContain}
            priority={item.number === "01" || item.number === "02" || item.number === "06"}
          />
        </div>
      </div>

      {/* Active Card Full Content vs Inactive Compact Label */}
      {isActive ? (
        <div ref={detailRef} className={styles.activeBody}>
          <div className={styles.copyGroup}>
            <h3 className={styles.activeTitle}>{item.name}</h3>
            <p className={styles.activeDesc}>{item.description}</p>
          </div>
          <Link href={item.relatedSolutionHref} className={styles.ctaButton}>
            <span>{item.relatedSolutionLabel}</span>
            <ArrowUpRightIcon size={16} className={styles.ctaArrow} />
          </Link>
        </div>
      ) : (
        <div className={styles.inactiveBody}>
          <h3 className={styles.inactiveTitle}>{item.shortTitle}</h3>
          <span className={styles.inactiveHint} aria-hidden="true">
            <span>Inspect</span>
            <ArrowRightIcon size={14} className={styles.hintArrow} />
          </span>
        </div>
      )}

      {/* Keyboard & Pointer Click Overlay ONLY when inactive (never wraps active card's Link) */}
      {!isActive && (
        <button
          type="button"
          className={styles.selectTrigger}
          onClick={onSelect}
          tabIndex={isVisible ? 0 : -1}
          aria-label={`Select industry ${item.number}: ${item.name}`}
        />
      )}
    </article>
  );
}
