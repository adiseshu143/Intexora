"use client";

import React, { useEffect, useRef } from "react";
import styles from "./CapabilitiesSection.module.scss";
import CapabilityBentoCard from "@/components/ui/CapabilityBentoCard";
import { CAPABILITIES_CONFIG, CAPABILITY_CARDS } from "@/data/capabilities";

export default function CapabilitiesSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const cards = Array.from(el.querySelectorAll<HTMLElement>("[data-bento-card]"));
    if (cards.length === 0) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      return;
    }

    cards.forEach((c) => {
      c.style.opacity = "0";
      c.style.transform = "translate3d(0, 14px, 0)";
    });

    let revealed = false;
    const triggerReveal = () => {
      if (revealed) return;
      revealed = true;
      cards.forEach((c, idx) => {
        c.style.transition = `opacity 420ms cubic-bezier(0.22, 1, 0.36, 1) ${idx * 50}ms, transform 420ms cubic-bezier(0.22, 1, 0.36, 1) ${idx * 50}ms`;
        c.style.opacity = "1";
        c.style.transform = "translate3d(0, 0, 0)";
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          triggerReveal();
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className={styles.section} id="why-intexora">
      <div className={styles.container}>
        <header className={styles.headerBlock}>
          <span className={styles.eyebrow}>{CAPABILITIES_CONFIG.eyebrow}</span>
          <h2 className={styles.heading}>{CAPABILITIES_CONFIG.heading}</h2>
          <p className={styles.description}>{CAPABILITIES_CONFIG.description}</p>
        </header>

        <div className={styles.bentoGrid}>
          {CAPABILITY_CARDS.map((card) => (
            <CapabilityBentoCard key={card.id} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}
