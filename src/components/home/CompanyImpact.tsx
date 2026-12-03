"use client";

import React, { useEffect, useRef } from "react";
import Container from "@/components/ui/Container";
import { IMPACT_STATS } from "@/data/company";

function CounterNumber({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      el.textContent = `${value}${suffix}`;
      return;
    }

    let rafId = 0;
    const runCount = () => {
      const start = performance.now();
      const duration = 1200;
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = `${Math.round(value * eased)}${suffix}`;
        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        }
      };
      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          runCount();
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [value, suffix]);

  return (
    <span
      ref={ref}
      style={{
        fontSize: "clamp(2rem, 3vw, 2.75rem)",
        fontWeight: 800,
        color: "var(--color-primary)",
        lineHeight: 1.1,
      }}
    >
      0{suffix}
    </span>
  );
}

export default function CompanyImpact() {
  const verifiedStats = IMPACT_STATS.filter((stat) => stat.published);

  if (verifiedStats.length === 0) {
    return null;
  }

  return (
    <section
      style={{
        padding: "56px 0",
        backgroundColor: "var(--color-white)",
        borderBottom: "1px solid var(--color-border)",
      }}
    >
      <Container>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: 24,
          }}
        >
          {verifiedStats.map((stat) => (
            <div
              key={stat.id}
              style={{
                padding: 24,
                borderRadius: "var(--radius-lg)",
                border: "1px solid var(--color-border)",
                backgroundColor: "var(--color-bg-secondary)",
              }}
            >
              <CounterNumber value={stat.value} suffix={stat.suffix} />
              <div
                style={{
                  marginTop: 6,
                  fontSize: "0.9375rem",
                  fontWeight: 600,
                  color: "var(--color-heading)",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
