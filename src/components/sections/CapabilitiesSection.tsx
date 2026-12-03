"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import styles from "./CapabilitiesSection.module.scss";
import Container from "@/components/ui/Container";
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

    // Only animate if below fold on initial paint so content stays accessible
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      return;
    }

    gsap.set(cards, { opacity: 0, y: 20 });

    let revealed = false;
    const triggerReveal = () => {
      if (revealed) return;
      revealed = true;
      gsap.to(cards, {
        opacity: 1,
        y: 0,
        duration: 0.56,
        stagger: 0.085,
        ease: "power3.out",
        clearProps: "transform",
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          triggerReveal();
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cards.forEach((c) => gsap.killTweensOf(c));
    };
  }, []);

  return (
    <section ref={sectionRef} className={styles.section} id="why-intexora">
      <Container>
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
      </Container>
    </section>
  );
}
