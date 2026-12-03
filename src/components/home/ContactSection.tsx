"use client";

import React, { useEffect, useRef } from "react";
import styles from "./ContactSection.module.scss";
import Container from "@/components/ui/Container";
import ContactForm from "@/components/forms/ContactForm";
import ContactInformation from "@/components/contact/ContactInformation";
import {
  ContactCircuitChip,
  ContactCircuitTraces,
} from "@/components/contact/ContactCircuitDecoration";

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const eyebrow = el.querySelector<HTMLElement>("[data-contact-eyebrow]");
    const headline = el.querySelector<HTMLElement>("[data-contact-headline]");
    const desc = el.querySelector<HTMLElement>("[data-contact-desc]");
    const items = Array.from(el.querySelectorAll<HTMLElement>("[data-contact-item]"));
    const formCard = el.querySelector<HTMLElement>("[data-contact-form]");

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      return;
    }

    const targets = [eyebrow, headline, desc, ...items, formCard].filter(
      (n): n is HTMLElement => Boolean(n)
    );
    targets.forEach((n) => {
      n.style.opacity = "0";
      n.style.transform = "translate3d(0, 14px, 0)";
    });

    let revealed = false;
    const playEntrance = () => {
      if (revealed) return;
      revealed = true;
      targets.forEach((n, idx) => {
        n.style.transition = `opacity 440ms cubic-bezier(0.22, 1, 0.36, 1) ${idx * 45}ms, transform 440ms cubic-bezier(0.22, 1, 0.36, 1) ${idx * 45}ms`;
        n.style.opacity = "1";
        n.style.transform = "translate3d(0, 0, 0)";
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          playEntrance();
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className={styles.section} id="contact">
      <Container>
        <div className={styles.layout}>
          {/* Left 40%: Bold Typography, Peach Accent Circle, Description & Contact Timeline */}
          <div className={styles.leftColumn}>
            <div className={styles.eyebrowRow} data-contact-eyebrow>
              <span className={styles.eyebrow}>CONTACT US</span>
              <span className={styles.eyebrowLine} aria-hidden="true" />
            </div>

            <div className={styles.headlineWrap} data-contact-headline>
              <span className={styles.peachCircle} aria-hidden="true" />
              <h2 className={styles.displayHeading}>
                Let&apos;s Talk<span className={styles.orangeDot}>.</span>
              </h2>
            </div>

            <p className={styles.description} data-contact-desc>
              Discuss your software, hardware, or engineering requirements with the{" "}
              <strong className={styles.brandStrong}>INTEXORA Global</strong> team.
              We&apos;re here to collaborate, plan, and build the right solution for your
              business.
            </p>

            <ContactInformation />
          </div>

          {/* Right 60%: Floating White Enquiry Form Card + Animated Circuit Traces & 3D Microchip */}
          <div className={styles.formStage} data-contact-form>
            <ContactCircuitTraces />
            <div className={styles.formCard}>
              <ContactForm
                compact
                submitLabel="Send Message"
                supportingMessage="Let's discuss your project requirements."
              />
            </div>
            <ContactCircuitChip />
          </div>
        </div>
      </Container>
    </section>
  );
}
