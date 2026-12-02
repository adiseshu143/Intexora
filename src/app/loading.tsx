import React from "react";
import Container from "@/components/ui/Container";

export default function Loading() {
  return (
    <section style={{ padding: "80px 0", backgroundColor: "var(--color-white)" }}>
      <Container>
        <div
          role="status"
          aria-live="polite"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
            maxWidth: 720,
          }}
        >
          <div
            style={{
              width: 140,
              height: 24,
              borderRadius: "var(--radius-pill)",
              backgroundColor: "var(--color-primary-light)",
            }}
          />
          <div
            style={{
              width: "80%",
              height: 44,
              borderRadius: "var(--radius-sm)",
              backgroundColor: "var(--color-bg-secondary)",
            }}
          />
          <div
            style={{
              width: "65%",
              height: 20,
              borderRadius: "var(--radius-sm)",
              backgroundColor: "var(--color-bg-secondary)",
            }}
          />
          <span className="sr-only">Loading Intexora Global content...</span>
        </div>
      </Container>
    </section>
  );
}
