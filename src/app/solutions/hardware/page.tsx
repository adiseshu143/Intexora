import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import styles from "./HardwareCategoryPage.module.scss";
import PageHero from "@/components/layout/PageHero";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Accordion from "@/components/ui/Accordion";
import SolutionCard from "@/components/solutions/SolutionCard";
import CTASection from "@/components/home/CTASection";
import { HARDWARE_SOLUTIONS } from "@/data/hardware-solutions";
import { PROCESS_STEPS } from "@/data/process";
import { INDUSTRIES } from "@/data/industries";
import { FAQ_ITEMS } from "@/data/faq";
import { buildPageMetadata } from "@/lib/seo";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckCircleIcon,
  CircuitIcon,
  CogIcon,
  CpuIcon,
  WifiIcon,
} from "@/components/ui/Icons";

export const metadata: Metadata = buildPageMetadata({
  title: "Hardware & Engineering Solutions",
  description:
    "Explore Intexora Global hardware & engineering solutions: IoT, Home Automation, Embedded Systems, Customized Electronics, Customized Mechanical Products, and PCB Design & Manufacturing.",
  path: "/solutions/hardware",
});

const HARDWARE_DISCIPLINES = [
  {
    icon: "wifi" as const,
    title: "IoT & Smart Automation",
    text: "Sensor networks, gateway connectivity, and residential smart controls paired cleanly with dashboards.",
  },
  {
    icon: "cpu" as const,
    title: "Embedded Control Systems",
    text: "Dedicated microcontroller architectures engineered around deterministic control and interface needs.",
  },
  {
    icon: "cog" as const,
    title: "Custom Electronics & Mechanical",
    text: "Specialized circuit assemblies integrated seamlessly inside precision 3D mechanical enclosures.",
  },
  {
    icon: "circuit" as const,
    title: "PCB Layout & Build Support",
    text: "Schematic capture, multi-layer routing, design-for-manufacturability review, and prototype coordination.",
  },
];

export default function HardwareSolutionsCategoryPage() {
  const solutions = HARDWARE_SOLUTIONS.filter((s) => s.published);
  const featuredSolutions = solutions.filter((s) => s.slug === "iot" || s.slug === "embedded-systems");
  const coreCatalogSolutions = solutions.filter(
    (s) => s.slug !== "iot" && s.slug !== "embedded-systems"
  );
  const faqs = FAQ_ITEMS.filter(
    (f) =>
      f.category === "Hardware Questions" ||
      f.category === "Project Development Questions" ||
      f.category === "Quotation and Enquiry Questions"
  );

  return (
    <>
      <PageHero
        label="HARDWARE & ENGINEERING"
        titlePrefix="Hardware &"
        titleHighlight="Engineering Solutions."
        description="Connected IoT systems, smart home automation, dedicated embedded products, customized electronic assemblies, mechanical enclosures, and PCB design & manufacturing coordination."
        imageSrc="/images/hardware/hardware-overview.png"
        imageAlt="Connected IoT sensors, embedded systems, customized electronics, mechanical housings, and PCB assemblies"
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

      <section className={styles.sectionWhite}>
        <Container>
          <div className={styles.disciplineBar}>
            {HARDWARE_DISCIPLINES.map((item) => (
              <div key={item.title} className={styles.disciplineCard}>
                <span className={styles.disciplineIcon}>
                  {item.icon === "wifi" && <WifiIcon size={20} />}
                  {item.icon === "cpu" && <CpuIcon size={20} />}
                  {item.icon === "cog" && <CogIcon size={20} />}
                  {item.icon === "circuit" && <CircuitIcon size={20} />}
                </span>
                <div>
                  <h2 className={styles.disciplineTitle}>{item.title}</h2>
                  <p className={styles.disciplineText}>{item.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.sectionHead}>
            <p className={styles.sectionLabel}>FEATURED HARDWARE DOMAINS</p>
            <h2 className={styles.sectionTitle}>Connected &amp; Embedded Engineering Systems</h2>
          </div>

          <div className={styles.featuredRow}>
            {featuredSolutions.map((sol) => (
              <SolutionCard
                key={sol.id}
                solution={sol}
                variant="bentoLarge"
                showCapabilities
                showQuoteButton
              />
            ))}
          </div>

          <div className={styles.sectionHead} style={{ marginTop: 48 }}>
            <p className={styles.sectionLabel}>SPECIALIZED HARDWARE CATALOGUE</p>
            <h2 className={styles.sectionTitle}>
              Automation, Custom Electronics, Mechanical &amp; PCB Solutions
            </h2>
          </div>

          <div className={styles.catalogGrid}>
            {coreCatalogSolutions.map((sol) => (
              <SolutionCard key={sol.id} solution={sol} showQuoteButton />
            ))}
          </div>
        </Container>
      </section>

      <section className={styles.sectionMuted}>
        <Container>
          <div className={styles.appSplit}>
            <div className={styles.appPanel}>
              <p className={styles.sectionLabel}>APPLICATION ALIGNMENT</p>
              <h2 className={styles.sectionTitle}>Practical Hardware Integration</h2>
              <p className={styles.appIntro}>
                Every hardware engagement is engineered directly around operational environment,
                packaging geometry, and companion software control needs.
              </p>
              <ul className={styles.checkList}>
                <li className={styles.checkItem}>
                  <CheckCircleIcon size={18} className={styles.checkIcon} />
                  <span>Unified electronics, mechanical CAD, and firmware scoping</span>
                </li>
                <li className={styles.checkItem}>
                  <CheckCircleIcon size={18} className={styles.checkIcon} />
                  <span>Direct companion web dashboard and mobile app connectivity</span>
                </li>
                <li className={styles.checkItem}>
                  <CheckCircleIcon size={18} className={styles.checkIcon} />
                  <span>Functional bench testing and prototype validation prior to handover</span>
                </li>
              </ul>
            </div>

            <div className={styles.sectorLinksBox}>
              <h3 className={styles.sectorTitle}>Key Application Domains</h3>
              <div className={styles.sectorGrid}>
                {INDUSTRIES.map((ind) => (
                  <Link key={ind.id} href={ind.relatedSolutionHref} className={styles.sectorLink}>
                    <span>{ind.name}</span>
                    <ArrowRightIcon size={14} className={styles.sectorArrow} />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.sectionWhite}>
        <Container>
          <div className={styles.sectionHead}>
            <p className={styles.sectionLabel}>PROTOTYPE TO HANDOVER</p>
            <h2 className={styles.sectionTitle}>Hardware Engineering Lifecycle</h2>
          </div>
          <div className={styles.lifecycleGrid}>
            {PROCESS_STEPS.map((step) => (
              <div key={step.number} className={styles.lifecycleCard}>
                <span className={styles.lifecycleStep}>Stage {step.number}</span>
                <h3 className={styles.lifecycleTitle}>{step.title}</h3>
                <p className={styles.lifecycleDesc}>{step.description}</p>
              </div>
            ))}
          </div>

          <div className={styles.faqWrap}>
            <div className={styles.sectionHead}>
              <p className={styles.sectionLabel}>TECHNICAL QUESTIONS</p>
              <h2 className={styles.sectionTitle}>Hardware &amp; Engineering FAQ</h2>
            </div>
            <Accordion items={faqs} defaultOpenIndex={0} />
          </div>
        </Container>
      </section>

      <CTASection
        title="Discuss Custom Hardware, Embedded, or IoT Requirements"
        description="Share your technical scope, operating constraints, or prototype timeline to initiate an engineering quotation review."
        primaryLabel="Request Technical Quote"
        primaryHref="/request-quote?category=hardware&solution=iot"
        secondaryLabel="View Our Process"
        secondaryHref="/our-process"
        surface="muted"
      />
    </>
  );
}
