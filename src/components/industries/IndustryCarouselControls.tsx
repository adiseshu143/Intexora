"use client";

import React from "react";
import styles from "./IndustryCarouselControls.module.scss";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/ui/Icons";
import { IndustryItem } from "@/types/company";
import { cn } from "@/lib/utilities";

interface IndustryCarouselControlsProps {
  items: IndustryItem[];
  activeIndex: number;
  onPrev: () => void;
  onNext: () => void;
  onSelect: (index: number) => void;
}

export default function IndustryCarouselControls({
  items,
  activeIndex,
  onPrev,
  onNext,
  onSelect,
}: IndustryCarouselControlsProps) {
  const activeNumber = items[activeIndex]?.number ?? "01";
  const totalPadded = String(items.length).padStart(2, "0");

  return (
    <div className={styles.controlsWrap}>
      <div className={styles.controlsRow}>
        <button
          type="button"
          className={styles.navButton}
          onClick={onPrev}
          aria-label="Previous industry"
        >
          <ArrowLeftIcon size={18} />
        </button>

        <div className={styles.dotsTrack} role="tablist" aria-label="Select an industry sector">
          {items.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`${item.number} ${item.name}`}
                onClick={() => onSelect(idx)}
                className={cn(styles.dotButton, isSelected && styles.dotActive)}
              />
            );
          })}
        </div>

        <button
          type="button"
          className={styles.navButton}
          onClick={onNext}
          aria-label="Next industry"
        >
          <ArrowRightIcon size={18} />
        </button>
      </div>

      <p className={styles.counter} aria-live="polite">
        <span className={styles.counterCurrent}>{activeNumber}</span>
        <span className={styles.counterDivider}>/</span>
        <span>{totalPadded}</span>
      </p>
    </div>
  );
}
