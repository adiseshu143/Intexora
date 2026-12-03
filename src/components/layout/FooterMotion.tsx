"use client";

import React, { useEffect, useRef } from "react";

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

    const card = el.querySelector<HTMLElement>("[data-footer-card]");
    const watermark = el.querySelector<HTMLElement>("[data-footer-watermark]");
    if (!card || !watermark) return;

    let animated = false;
    const runReveal = () => {
      if (animated) return;
      animated = true;
      card.animate(
        [
          { opacity: 0.92, transform: "translate3d(0, 14px, 0)" },
          { opacity: 1, transform: "translate3d(0, 0, 0)" },
        ],
        { duration: 500, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "both" }
      );
      watermark.animate(
        [
          { opacity: 0.92, transform: "translate3d(0, 12px, 0)" },
          { opacity: 1, transform: "translate3d(0, 0, 0)" },
        ],
        { duration: 550, delay: 60, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "both" }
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

    return () => observer.disconnect();
  }, []);

  return <div ref={containerRef}>{children}</div>;
}
