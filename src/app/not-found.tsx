import React from "react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";

export default function NotFound() {
  return (
    <section style={{ padding: "96px 0", backgroundColor: "var(--color-white)" }}>
      <Container>
        <div style={{ maxWidth: 580, margin: "0 auto", textAlign: "center" }}>
          <h1 style={{ marginBottom: 16 }}>We could not find that page</h1>
          <p style={{ marginBottom: 28, color: "var(--color-body)" }}>
            The requested route may have moved or does not exist. Explore Intexora Global&apos;s
            Software &amp; Digital Solutions or Hardware &amp; Engineering Solutions below.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
            <Button href="/" variant="primary">
              <span>Back to Home</span>
              <ArrowRightIcon size={16} />
            </Button>
            <Button href="/solutions/software" variant="outline">
              Software Solutions
            </Button>
            <Button href="/solutions/hardware" variant="outline">
              Hardware Solutions
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
