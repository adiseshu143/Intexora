import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import styles from "@/styles/InnerPage.module.scss";
import PageBanner from "@/components/layout/PageBanner";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import WorkingProcess from "@/components/home/WorkingProcess";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import { COMPANY_INFO } from "@/data/company";
import { buildPageMetadata } from "@/lib/seo";
import { ArrowUpRightIcon, CheckCircleIcon, DiamondIcon, EyeIcon, TargetIcon } from "@/components/ui/Icons";

export const metadata: Metadata = buildPageMetadata({
  title: "About Intexora Global",
  description:
    "Learn about Intexora Global—combining software development, brand design, connected technologies, and customized hardware engineering.",
  path: "/about",
});

export default function AboutPage() {
  const { about, verificationNotes } = COMPANY_INFO;

  return (
    <>
      <PageBanner
        title={about.heading}
        description={about.verifiedSummary}
        actions={
          <>
            <Button href="/solutions" variant="primary">
              <span>Explore Our Solutions</span>
              <ArrowUpRightIcon size={16} />
            </Button>
            <Button href="/request-quote" variant="outline">
              Discuss Your Project
            </Button>
          </>
        }
      />

      <section className={styles.section}>
        <Container>
          <div className={styles.twoCol}>
            <div className={styles.imageBox}>
              <Image
                src={about.image}
                alt={about.imageAlt}
                fill
                sizes="(max-width: 960px) 100vw, 560px"
                style={{ objectFit: "cover" }}
              />
            </div>

            <div className={styles.prose}>
              <h2>Software Creativity Meets Engineering Discipline</h2>
              <p>{COMPANY_INFO.description}</p>
              <p>{about.proposedPositioning}</p>

              <div className={styles.panelMuted} style={{ marginTop: 12 }}>
                <h3 style={{ fontSize: "1rem", marginBottom: 10 }}>
                  Official Website Verification Summary
                </h3>
                <ul className={styles.checkList}>
                  {verificationNotes.map((note) => (
                    <li key={note} className={styles.checkItem} style={{ fontSize: "0.875rem" }}>
                      <CheckCircleIcon size={16} className={styles.checkIcon} />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.sectionMuted}>
        <Container>
          <h2 className={styles.blockTitle} style={{ marginBottom: 24 }}>
            Mission, Vision &amp; Values (Draft Pending Confirmation)
          </h2>
          <div className={styles.grid3}>
            {about.pillars.map((pillar) => (
              <div key={pillar.id} className={styles.panel}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    backgroundColor: "var(--color-primary-light)",
                    color: "var(--color-primary)",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 14,
                  }}
                >
                  {pillar.icon === "target" && <TargetIcon size={20} />}
                  {pillar.icon === "eye" && <EyeIcon size={20} />}
                  {pillar.icon === "diamond" && <DiamondIcon size={20} />}
                </div>
                <h3 style={{ marginBottom: 8 }}>{pillar.title}</h3>
                <p style={{ marginBottom: 10 }}>{pillar.description}</p>
                <span style={{ fontSize: "0.75rem", color: "var(--color-muted)" }}>
                  {pillar.statusNote}
                </span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <WhyChooseUs />
      <WorkingProcess />
    </>
  );
}
