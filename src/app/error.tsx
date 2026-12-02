"use client";

import React from "react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section style={{ padding: "96px 0", backgroundColor: "var(--color-white)" }}>
      <Container>
        <div style={{ maxWidth: 560, margin: "0 auto", textAlign: "center" }}>
          <h1 style={{ marginBottom: 14 }}>Something went wrong</h1>
          <p style={{ marginBottom: 28, color: "var(--color-body)" }}>
            An unexpected display error occurred. Try reloading this view or return to the Intexora
            Global homepage.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
            <Button onClick={reset} variant="primary">
              Try Again
            </Button>
            <Button href="/" variant="outline">
              Go Home
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
