import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import styles from "@/styles/InnerPage.module.scss";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { CASE_STUDIES } from "@/data/case-studies";
import { buildPageMetadata } from "@/lib/seo";
import { ArrowUpRightIcon, CheckCircleIcon } from "@/components/ui/Icons";

export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDIES.filter((c) => c.published).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cs = CASE_STUDIES.find((c) => c.published && c.slug === slug);
  if (!cs) return { title: "Case Study Not Found" };
  return buildPageMetadata({
    title: cs.title,
    description: cs.challenge,
    path: `/case-studies/${cs.slug}`,
  });
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = CASE_STUDIES.find((c) => c.published && c.slug === slug);

  if (!cs) {
    notFound();
  }

  return (
    <section className={styles.section}>
      <Container>
        <div className={styles.twoCol}>
          <div>
            <h1 style={{ fontSize: "clamp(1.75rem, 2.8vw, 2.375rem)", marginBottom: 16 }}>
              {cs.title}
            </h1>
            <p style={{ fontSize: "1.0625rem", marginBottom: 24 }}>{cs.proposedSolution}</p>
            <Button href={`/request-quote?category=${cs.category}`} variant="primary">
              <span>Request a Quote</span>
              <ArrowUpRightIcon size={16} />
            </Button>
          </div>
          <div className={styles.imageBox}>
            <Image
              src={cs.image}
              alt={cs.imageAlt}
              fill
              sizes="(max-width: 960px) 100vw, 560px"
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>

        <div className={styles.twoCol} style={{ marginTop: 48 }}>
          <div className={styles.panel}>
            <h2 className={styles.blockTitle}>Customer Challenge</h2>
            <p>{cs.challenge}</p>
            <h3 style={{ marginTop: 24, marginBottom: 12 }}>Implementation Process</h3>
            <ul className={styles.checkList}>
              {cs.implementationProcess.map((step) => (
                <li key={step} className={styles.checkItem}>
                  <CheckCircleIcon size={18} className={styles.checkIcon} />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.panel}>
            <h2 className={styles.blockTitle}>Verified Outcomes</h2>
            <ul className={styles.checkList}>
              {cs.verifiedOutcomes.map((item) => (
                <li key={item} className={styles.checkItem}>
                  <CheckCircleIcon size={18} className={styles.checkIcon} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
