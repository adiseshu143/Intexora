import React from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Badge from "@/components/ui/Badge";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { CASE_STUDIES } from "@/data/case-studies";

export default function CaseStudies() {
  const published = CASE_STUDIES.filter((cs) => cs.published);

  if (published.length === 0) {
    return null;
  }

  return (
    <section
      style={{
        padding: "72px 0",
        backgroundColor: "var(--color-white)",
        borderTop: "1px solid var(--color-border)",
      }}
    >
      <Container>
        <SectionHeading
          title="Verified Solution Outcomes"
          description="Detailed breakdowns of technical challenges, implementation approaches, and verified client outcomes."
        />
        <div
          style={{
            marginTop: 40,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 24,
          }}
        >
          {published.map((cs) => (
            <Link
              key={cs.id}
              href={`/case-studies/${cs.slug}`}
              style={{
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-lg)",
                backgroundColor: "var(--color-white)",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div style={{ position: "relative", aspectRatio: "16 / 10" }}>
                <Image
                  src={cs.image}
                  alt={cs.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div style={{ padding: 22 }}>
                <Badge variant="orangeSoft">{cs.industry}</Badge>
                <h3 style={{ marginTop: 10, marginBottom: 8 }}>{cs.title}</h3>
                <p style={{ fontSize: "0.9rem", marginBottom: 14 }}>{cs.challenge}</p>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: "0.875rem",
                    fontWeight: 700,
                    color: "var(--color-primary-accessible)",
                  }}
                >
                  <span>Read Case Study</span>
                  <ArrowRightIcon size={15} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
