"use client";

import React, { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import Container from "@/components/ui/Container";
import { IMPACT_STATS } from "@/data/company";

function CounterNumber({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!inView || shouldReduceMotion) {
      el.textContent = `${value}${suffix}`;
      return;
    }
    const controls = animate(0, value, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate(latest) {
        el.textContent = `${Math.round(latest)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, value, suffix, shouldReduceMotion]);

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
