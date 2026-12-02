import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import styles from "@/styles/InnerPage.module.scss";
import PageBanner from "@/components/layout/PageBanner";
import Container from "@/components/ui/Container";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Accordion from "@/components/ui/Accordion";
import SolutionCard from "@/components/solutions/SolutionCard";
import { SOFTWARE_SOLUTIONS } from "@/data/software-solutions";
import { PROCESS_STEPS } from "@/data/process";
import { FAQ_ITEMS } from "@/data/faq";
import { PROJECTS } from "@/data/projects";
import { buildPageMetadata } from "@/lib/seo";
import { ArrowUpRightIcon, CheckCircleIcon } from "@/components/ui/Icons";

export const metadata: Metadata = buildPageMetadata({
  title: "Software & Digital Solutions",
  description:
    "Explore Intexora Global software & digital capabilities: Website Development, Application Development, Logo & Brand Identity Design, and Creative & Graphic Design.",
  path: "/solutions/software",
});

export default function SoftwareSolutionsCategoryPage() {
  const solutions = SOFTWARE_SOLUTIONS.filter((s) => s.published);
  const softwareProjects = PROJECTS.filter((p) => p.published && p.category === "software");
  const faqs = FAQ_ITEMS.filter(
    (f) =>
      f.category === "Software Questions" ||
      f.category === "General Questions" ||
      f.category === "Quotation and Enquiry Questions"
  );

  return (
    <>
      <PageBanner
        title="Software & Digital Solutions"
        description="Modern websites, custom web and mobile applications, brand identity design, and visual communication collateral crafted around clarity and customer conversion."
        actions={
          <>
            <Button href="/request-quote?category=software&solution=website-development" variant="primary">
              <span>Discuss a Software Project</span>
              <ArrowUpRightIcon size={16} />
            </Button>
            <Button href="/solutions/hardware" variant="outline">
              Explore Hardware Solutions
            </Button>
          </>
        }
      />

      <section className={styles.section}>
        <Container>
          <div className={styles.twoCol} style={{ alignItems: "center", marginBottom: 48 }}>
            <div>
              <h2 className={styles.blockTitle}>Digital Experience &amp; Software Engineering</h2>
              <p style={{ marginBottom: 14 }}>
                Intexora Global bridges web engineering, application interface design, and visual
                brand identity under one cohesive workflow—helping businesses launch responsive web
                presences, intuitive applications, and memorable visual assets.
              </p>
              <p>
                Every digital solution integrates smoothly with our hardware and IoT engineering
                practice when connected dashboards or companion mobile apps are required.
              </p>
            </div>
            <div className={styles.imageBox}>
              <Image
                src="/images/software/software-overview.jpg"
                alt="Software & Digital Solutions visual presentation"
                fill
                priority
                sizes="(max-width: 960px) 100vw, 560px"
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>

          <div className={styles.grid2}>
            {solutions.map((sol) => (
              <SolutionCard key={sol.id} solution={sol} showCapabilities showQuoteButton />
            ))}
          </div>
        </Container>
      </section>

      <section className={styles.sectionMuted}>
        <Container>
          <div className={styles.twoCol}>
            <div className={styles.panel}>
              <h2 className={styles.blockTitle}>Digital Capabilities</h2>
              <ul className={styles.checkList}>
                <li className={styles.checkItem}>
                  <CheckCircleIcon size={18} className={styles.checkIcon} />
                  <span>Responsive business, corporate, and campaign website development</span>
                </li>
                <li className={styles.checkItem}>
                  <CheckCircleIcon size={18} className={styles.checkIcon} />
                  <span>Custom mobile and web application engineering &amp; UI design</span>
                </li>
                <li className={styles.checkItem}>
                  <CheckCircleIcon size={18} className={styles.checkIcon} />
                  <span>Cohesive logo concepts, brand typography, and visual identity kits</span>
                </li>
                <li className={styles.checkItem}>
                  <CheckCircleIcon size={18} className={styles.checkIcon} />
                  <span>Product brochures, promotional graphics, and digital design assets</span>
                </li>
              </ul>
            </div>

            <div className={styles.panel}>
              <h2 className={styles.blockTitle}>Business Benefits</h2>
              <ul className={styles.checkList}>
                <li className={styles.checkItem}>
                  <CheckCircleIcon size={18} className={styles.checkIcon} />
                  <span>Consistent visual identity across websites, apps, and product print</span>
                </li>
                <li className={styles.checkItem}>
                  <CheckCircleIcon size={18} className={styles.checkIcon} />
                  <span>Accessible, fast-loading digital interfaces built for buyer conversion</span>
                </li>
                <li className={styles.checkItem}>
                  <CheckCircleIcon size={18} className={styles.checkIcon} />
                  <span>Unified UX across standalone digital products and connected hardware portals</span>
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.section}>
        <Container>
          <h2 className={styles.blockTitle} style={{ marginBottom: 20 }}>
            Software Delivery Lifecycle
          </h2>
          <div className={styles.grid3}>
            {PROCESS_STEPS.map((step) => (
              <div key={step.number} className={styles.panelMuted} style={{ padding: 20 }}>
                <Badge variant="orangeSolid">Phase {step.number}</Badge>
                <h3 style={{ marginTop: 12, marginBottom: 6, fontSize: "1.0625rem" }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: "0.875rem" }}>{step.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {softwareProjects.length > 0 && (
        <section className={styles.sectionMuted}>
          <Container>
            <h2 className={styles.blockTitle}>Software Projects</h2>
            <p>Verified software engagements by Intexora Global.</p>
          </Container>
        </section>
      )}

      <section className={styles.sectionMuted}>
        <Container>
          <div style={{ maxWidth: 820, marginBottom: 48 }}>
            <h2 className={styles.blockTitle}>Software &amp; Design FAQ</h2>
            <Accordion items={faqs} />
          </div>

          <div className={styles.ctaBanner}>
            <div>
              <h2 className={styles.ctaTitle}>Start Your Software or Brand Project</h2>
              <p className={styles.ctaText}>
                Select your digital solution and share your requirements for a tailored proposal.
              </p>
            </div>
            <div className={styles.ctaActions}>
              <Button
                href="/request-quote?category=software&solution=website-development"
                variant="white"
              >
                <span>Request a Quote</span>
                <ArrowUpRightIcon size={16} />
              </Button>
              <Button href="/contact" variant="dark">
                Contact Our Team
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
