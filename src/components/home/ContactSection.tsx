"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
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

    const eyebrow = el.querySelector("[data-contact-eyebrow]");
    const headline = el.querySelector("[data-contact-headline]");
    const desc = el.querySelector("[data-contact-desc]");
    const items = Array.from(el.querySelectorAll("[data-contact-item]"));
    const formCard = el.querySelector("[data-contact-form]");

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      return;
    }

    const targets = [eyebrow, headline, desc, ...items, formCard].filter(Boolean);
    gsap.set(targets, { opacity: 0, y: 18 });

    let revealed = false;
    const playEntrance = () => {
      if (revealed) return;
      revealed = true;
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      if (eyebrow) tl.to(eyebrow, { opacity: 1, y: 0, duration: 0.42 }, 0);
      if (headline) tl.to(headline, { opacity: 1, y: 0, duration: 0.55 }, 0.06);
      if (desc) tl.to(desc, { opacity: 1, y: 0, duration: 0.48 }, 0.14);
      if (items.length > 0) {
        tl.to(items, { opacity: 1, y: 0, duration: 0.44, stagger: 0.08 }, 0.2);
      }
      if (formCard) {
        tl.to(formCard, { opacity: 1, y: 0, duration: 0.6, clearProps: "transform" }, 0.12);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          playEntrance();
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      gsap.killTweensOf(targets);
    };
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
