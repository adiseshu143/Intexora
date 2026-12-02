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
import { HARDWARE_SOLUTIONS } from "@/data/hardware-solutions";
import { PROCESS_STEPS } from "@/data/process";
import { INDUSTRIES } from "@/data/industries";
import { FAQ_ITEMS } from "@/data/faq";
import { PROJECTS } from "@/data/projects";
import { buildPageMetadata } from "@/lib/seo";
import { ArrowUpRightIcon, CheckCircleIcon } from "@/components/ui/Icons";

export const metadata: Metadata = buildPageMetadata({
  title: "Hardware & Engineering Solutions",
  description:
    "Explore Intexora Global hardware & engineering solutions: IoT, Home Automation, Embedded Systems, Customized Electronics, Customized Mechanical Products, and PCB Design & Manufacturing.",
  path: "/solutions/hardware",
});

export default function HardwareSolutionsCategoryPage() {
  const solutions = HARDWARE_SOLUTIONS.filter((s) => s.published);
  const hardwareProjects = PROJECTS.filter((p) => p.published && p.category === "hardware");
  const faqs = FAQ_ITEMS.filter(
    (f) =>
      f.category === "Hardware Questions" ||
      f.category === "Project Development Questions" ||
      f.category === "Quotation and Enquiry Questions"
  );

  return (
    <>
      <PageBanner
        title="Hardware & Engineering Solutions"
        description="Connected IoT systems, smart home automation, dedicated embedded products, customized electronic assemblies, mechanical enclosures, and PCB design & manufacturing coordination."
        actions={
          <>
            <Button href="/request-quote?category=hardware&solution=iot" variant="primary">
              <span>Request Technical Quote</span>
              <ArrowUpRightIcon size={16} />
            </Button>
            <Button href="/solutions/software" variant="outline">
              Explore Software Solutions
            </Button>
          </>
        }
      />

      <section className={styles.section}>
        <Container>
          <div className={styles.twoCol} style={{ alignItems: "center", marginBottom: 48 }}>
            <div>
              <h2 className={styles.blockTitle}>Practical Hardware &amp; Product Engineering</h2>
              <p style={{ marginBottom: 14 }}>
                Intexora Global builds customized hardware and connected engineering solutions scoped
                directly around technical, environmental, and product requirements—avoiding generic
                catalog assumptions.
              </p>
              <p>
                Hardware engagements can be paired directly with our web portals and mobile
                applications for end-to-end connected systems.
              </p>
            </div>
            <div className={styles.imageBox}>
              <Image
                src="/images/hardware/hardware-overview.jpg"
                alt="Hardware & Engineering Solutions visual presentation"
                fill
                priority
                sizes="(max-width: 960px) 100vw, 560px"
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>

          <div className={styles.grid3}>
            {solutions.map((sol) => (
              <SolutionCard key={sol.id} solution={sol} showQuoteButton />
            ))}
          </div>
        </Container>
      </section>

      <section className={styles.sectionMuted}>
        <Container>
          <div className={styles.twoCol}>
            <div className={styles.panel}>
              <h2 className={styles.blockTitle}>Engineering Capabilities</h2>
              <ul className={styles.checkList}>
                <li className={styles.checkItem}>
                  <CheckCircleIcon size={18} className={styles.checkIcon} />
                  <span>Connected IoT sensor networks and residential home automation control</span>
                </li>
                <li className={styles.checkItem}>
                  <CheckCircleIcon size={18} className={styles.checkIcon} />
                  <span>Embedded microcontroller boards and dedicated control hardware</span>
                </li>
                <li className={styles.checkItem}>
                  <CheckCircleIcon size={18} className={styles.checkIcon} />
                  <span>Customized electronic circuit modules and functional prototypes</span>
                </li>
                <li className={styles.checkItem}>
                  <CheckCircleIcon size={18} className={styles.checkIcon} />
                  <span>
                    Customized mechanical housings, CAD models, and PCB design support (subject to
                    company confirmation)
                  </span>
                </li>
              </ul>
            </div>

            <div className={styles.panel}>
              <h2 className={styles.blockTitle}>Relevant Applications</h2>
              <div className={styles.tagRow}>
                {INDUSTRIES.map((ind) => (
                  <Badge key={ind.id} variant="orangeSoft">
                    {ind.name}
                  </Badge>
                ))}
              </div>
              <p style={{ marginTop: 18, fontSize: "0.875rem", color: "var(--color-muted)" }}>
                Specific supported protocols, production capacities, and compliance standards are
                confirmed collaboratively per customer specification.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.section}>
        <Container>
          <h2 className={styles.blockTitle} style={{ marginBottom: 20 }}>
            Engineering Development Process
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

      {hardwareProjects.length > 0 && (
        <section className={styles.sectionMuted}>
          <Container>
            <h2 className={styles.blockTitle}>Hardware Portfolio</h2>
            <p>Verified hardware engagements delivered by Intexora Global.</p>
          </Container>
        </section>
      )}

      <section className={styles.sectionMuted}>
        <Container>
          <div style={{ maxWidth: 820, marginBottom: 48 }}>
            <h2 className={styles.blockTitle}>Hardware &amp; Engineering FAQ</h2>
            <Accordion items={faqs} />
          </div>

          <div className={styles.ctaBanner}>
            <div>
              <h2 className={styles.ctaTitle}>Have a Hardware or Embedded Requirement?</h2>
              <p className={styles.ctaText}>
                Share your functional requirements to discuss prototypes, custom electronics, or IoT
                architecture with our team.
              </p>
            </div>
            <div className={styles.ctaActions}>
              <Button href="/request-quote?category=hardware&solution=iot" variant="white">
                <span>Request Technical Quote</span>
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
