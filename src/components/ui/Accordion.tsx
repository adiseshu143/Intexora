"use client";

import React, { useState } from "react";
import styles from "./Accordion.module.scss";
import { FAQItem } from "@/types/company";
import { MinusIcon, PlusIcon } from "./Icons";
import { cn } from "@/lib/utilities";

interface AccordionProps {
  items: FAQItem[];
  defaultOpenIndex?: number | null;
}

export default function Accordion({ items, defaultOpenIndex = null }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);

  const toggleIndex = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className={styles.list}>
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const buttonId = `faq-btn-${item.id}`;
        const panelId = `faq-panel-${item.id}`;

        return (
          <div key={item.id} className={cn(styles.item, isOpen && styles.itemOpen)}>
            <h3>
              <button
                id={buttonId}
                type="button"
                className={styles.trigger}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleIndex(idx)}
              >
                <span>{item.question}</span>
                <span className={styles.iconBox}>
                  {isOpen ? <MinusIcon size={16} /> : <PlusIcon size={16} />}
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={styles.panel}
              aria-hidden={!isOpen}
            >
              <div className={styles.panelInner}>
                <p className={styles.answer}>{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
