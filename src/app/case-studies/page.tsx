import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "@/styles/InnerPage.module.scss";
import PageBanner from "@/components/layout/PageBanner";
import Container from "@/components/ui/Container";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { CASE_STUDIES } from "@/data/case-studies";
import { buildPageMetadata } from "@/lib/seo";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/ui/Icons";

export function generateMetadata(): Metadata {
  const published = CASE_STUDIES.filter((c) => c.published);
  return buildPageMetadata({
    title: "Case Studies",
    description: "Approved software and hardware engineering case studies from Intexora Global.",
    path: "/case-studies",
    noIndex: published.length === 0,
  });
}

export default function CaseStudiesPage() {
  const published = CASE_STUDIES.filter((c) => c.published);

  return (
    <>
      <PageBanner
        title="Client Case Studies"
        description="Verified documentation of customer challenges, solution architectures, and project outcomes."
        actions={
          <Button href="/request-quote" variant="primary">
            <span>Discuss Your Project</span>
            <ArrowUpRightIcon size={16} />
          </Button>
        }
      />

      <section className={styles.section}>
        <Container>
          {published.length === 0 ? (
            <div className={styles.panel}>
              <h2 className={styles.blockTitle}>Verified Case Studies Pending Publication</h2>
              <p style={{ marginBottom: 20 }}>
                Intexora Global publishes only verified client case studies with approved results.
                Add approved entries to <code>src/data/case-studies.ts</code> with{" "}
                <code>published: true</code> to display them here.
              </p>
              <Button href="/solutions" variant="primary" size="sm">
                Explore Solutions
              </Button>
            </div>
          ) : (
            <div className={styles.grid3}>
              {published.map((cs) => (
                <article key={cs.id} className={styles.panel}>
                  <div className={styles.imageBox} style={{ marginBottom: 16 }}>
                    <Image
                      src={cs.image}
                      alt={cs.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                  <Badge variant="orangeSoft">{cs.industry}</Badge>
                  <h2 style={{ fontSize: "1.125rem", marginTop: 10, marginBottom: 8 }}>
                    {cs.title}
                  </h2>
                  <p style={{ fontSize: "0.875rem", marginBottom: 14 }}>{cs.challenge}</p>
                  <Link
                    href={`/case-studies/${cs.slug}`}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      fontWeight: 700,
                      fontSize: "0.875rem",
                      color: "var(--color-primary-accessible)",
                    }}
                  >
                    <span>Read Case Study</span>
                    <ArrowRightIcon size={16} />
                  </Link>
                </article>
              ))}
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
