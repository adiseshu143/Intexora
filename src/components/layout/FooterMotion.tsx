"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

interface FooterMotionProps {
  children: React.ReactNode;
}

export default function FooterMotion({ children }: FooterMotionProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const card = el.querySelector("[data-footer-card]");
    const watermark = el.querySelector("[data-footer-watermark]");
    if (!card || !watermark) return;

    let animated = false;

    const runReveal = () => {
      if (animated) return;
      animated = true;
      gsap.fromTo(
        card,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", clearProps: "transform" }
      );
      gsap.fromTo(
        watermark,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.65, delay: 0.08, ease: "power3.out", clearProps: "transform" }
      );
    };

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 60) {
      runReveal();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          runReveal();
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      gsap.killTweensOf(card);
      gsap.killTweensOf(watermark);
    };
  }, []);

  return <div ref={containerRef}>{children}</div>;
}
