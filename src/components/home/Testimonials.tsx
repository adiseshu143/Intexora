"use client";

import React, { useState } from "react";
import Container from "@/components/ui/Container";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/ui/Icons";
import { TESTIMONIALS } from "@/data/company";

export default function Testimonials() {
  const approved = TESTIMONIALS.filter((t) => t.published);
  const [index, setIndex] = useState(0);

  if (approved.length === 0) {
    return null;
  }

  const current = approved[index];

  return (
    <section style={{ padding: "48px 0", backgroundColor: "var(--color-white)" }}>
      <Container>
        <div
          style={{
            backgroundColor: "var(--color-primary)",
            color: "var(--color-white)",
            borderRadius: "var(--radius-xl)",
            padding: "36px 40px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 24,
          }}
        >
          <div style={{ maxWidth: 680 }}>
            <h2 style={{ color: "var(--color-white)", marginBottom: 12, fontSize: "1.5rem" }}>
              Client Feedback
            </h2>
            <p style={{ color: "var(--color-white)", fontSize: "1rem" }}>
              &ldquo;{current.feedback}&rdquo;
            </p>
            <div style={{ marginTop: 12, fontWeight: 700 }}>
              {current.customerName} — {current.designation}, {current.companyName}
            </div>
          </div>

          {approved.length > 1 && (
            <div style={{ display: "flex", gap: 10 }}>
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() => setIndex((prev) => (prev === 0 ? approved.length - 1 : prev - 1))}
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: "50%",
                  border: "1px solid rgba(255,255,255,0.6)",
                  backgroundColor: "transparent",
                  color: "var(--color-white)",
                  cursor: "pointer",
                }}
              >
                <ChevronLeftIcon size={18} />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() => setIndex((prev) => (prev === approved.length - 1 ? 0 : prev + 1))}
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: "50%",
                  border: "1px solid rgba(255,255,255,0.6)",
                  backgroundColor: "transparent",
                  color: "var(--color-white)",
                  cursor: "pointer",
                }}
              >
                <ChevronRightIcon size={18} />
              </button>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
