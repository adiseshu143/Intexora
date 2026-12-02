import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./AboutPage.module.scss";
import PageHero from "@/components/layout/PageHero";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import CTASection from "@/components/home/CTASection";
import { COMPANY_INFO, WHY_CHOOSE_ITEMS } from "@/data/company";
import { SOFTWARE_SOLUTIONS } from "@/data/software-solutions";
import { HARDWARE_SOLUTIONS } from "@/data/hardware-solutions";
import { PROCESS_STEPS } from "@/data/process";
import { buildPageMetadata } from "@/lib/seo";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckCircleIcon,
  CpuIcon,
  DiamondIcon,
  EyeIcon,
  LayersIcon,
  MessageSquareIcon,
  PenToolIcon,
  ShieldIcon,
  SolutionIcon,
  TargetIcon,
} from "@/components/ui/Icons";

export const metadata: Metadata = buildPageMetadata({
  title: "About Intexora Global",
  description:
    "Learn about Intexora Global—combining software development, brand design, connected technologies, and customized hardware engineering.",
  path: "/about",
});

function StrengthIcon({
  icon,
}: {
  icon: "layers" | "cpu" | "target" | "shield" | "check" | "message";
}) {
  switch (icon) {
    case "layers":
      return <LayersIcon size={20} />;
    case "cpu":
      return <CpuIcon size={20} />;
    case "target":
      return <TargetIcon size={20} />;
    case "shield":
      return <ShieldIcon size={20} />;
    case "check":
      return <CheckCircleIcon size={20} />;
    case "message":
      return <MessageSquareIcon size={20} />;
  }
}

export default function AboutPage() {
  const { about } = COMPANY_INFO;
  const softwareItems = SOFTWARE_SOLUTIONS.filter((s) => s.published);
  const hardwareItems = HARDWARE_SOLUTIONS.filter((s) => s.published);
  const missionPillar = about.pillars.find((p) => p.id === "mission") || about.pillars[0];
  const visionPillar = about.pillars.find((p) => p.id === "vision") || about.pillars[1];
  const valuesPillar = about.pillars.find((p) => p.id === "values") || about.pillars[2];

  return (
    <>
      <PageHero
        label={about.label}
        titlePrefix="Digital Innovation Meets"
        titleHighlight="Intelligent Engineering."
        description={about.verifiedSummary}
        imageSrc={about.image}
        imageAlt={about.imageAlt}
        actions={
          <>
            <Button href="/solutions" variant="primary">
              <span>Explore Our Solutions</span>
              <ArrowUpRightIcon size={16} />
            </Button>
            <Button href="/request-quote" variant="outline">
              Let&apos;s Talk
            </Button>
          </>
        }
      />

      <section className={styles.section}>
        <Container>
          <div className={styles.whoGrid}>
            <div className={styles.whoVisual}>
              <div className={styles.whoMediaPrimary}>
                <Image
                  src="/images/software/software-overview.png"
                  alt="Software and digital interfaces engineered by Intexora Global"
                  fill
                  sizes="(max-width: 960px) 100vw, 480px"
                  className={styles.coverContain}
                />
              </div>
              <div className={styles.whoMediaSecondary}>
                <Image
                  src="/images/hardware/hardware-overview.png"
                  alt="Connected IoT, embedded systems, and customized hardware engineering"
                  fill
                  sizes="(max-width: 960px) 100vw, 240px"
                  className={styles.coverContain}
                />
              </div>
            </div>

            <div className={styles.whoCopy}>
              <p className={styles.sectionLabel}>WHO WE ARE</p>
              <h2 className={styles.sectionTitle}>
                Where Digital Craft Aligns With Practical Engineering
              </h2>
              <p className={styles.bodyText}>{COMPANY_INFO.description}</p>
              <p className={styles.bodyText}>{about.proposedPositioning}</p>

              <div className={styles.capGrid}>
                <div className={styles.capPill}>
                  <LayersIcon size={17} className={styles.capIcon} />
                  <span>Software Development</span>
                </div>
                <div className={styles.capPill}>
                  <PenToolIcon size={17} className={styles.capIcon} />
                  <span>Digital Design</span>
                </div>
                <div className={styles.capPill}>
                  <CpuIcon size={17} className={styles.capIcon} />
                  <span>Intelligent Engineering</span>
                </div>
                <div className={styles.capPill}>
                  <TargetIcon size={17} className={styles.capIcon} />
                  <span>Customized Solutions</span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.sectionMuted}>
        <Container>
          <div className={styles.sectionHead}>
            <p className={styles.sectionLabel}>DIRECTION &amp; PRINCIPLES</p>
            <h2 className={styles.sectionTitle}>Purpose Built Into Every Project</h2>
          </div>

          <div className={styles.bentoPillars}>
            <div className={styles.missionCard}>
              <span className={styles.missionIcon}>
                <TargetIcon size={24} />
              </span>
              <h3 className={styles.missionTitle}>{missionPillar.title}</h3>
              <p className={styles.missionDesc}>{missionPillar.description}</p>
              <div className={styles.missionFooter}>
                <span className={styles.missionLine} aria-hidden="true" />
                <span>Requirement-Led Software &amp; Physical Engineering</span>
              </div>
            </div>

            <div className={styles.stackedPillars}>
              <div className={styles.visionCard}>
                <span className={styles.pillarIcon}>
                  <EyeIcon size={21} />
                </span>
                <div>
                  <h3 className={styles.pillarTitle}>{visionPillar.title}</h3>
                  <p className={styles.pillarDesc}>{visionPillar.description}</p>
                </div>
              </div>

              <div className={styles.valuesCard}>
                <span className={styles.pillarIcon}>
                  <DiamondIcon size={21} />
                </span>
                <div>
                  <h3 className={styles.pillarTitle}>{valuesPillar.title}</h3>
                  <p className={styles.pillarDesc}>{valuesPillar.description}</p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.section}>
        <Container>
          <div className={styles.sectionHead}>
            <p className={styles.sectionLabel}>OUR EXPERTISE</p>
            <h2 className={styles.sectionTitle}>Two Specialized Technology Divisions</h2>
          </div>

          <div className={styles.expertiseGrid}>
            <div className={styles.expertiseSoftware}>
              <div className={styles.expertiseTop}>
                <h3 className={styles.expertiseTitle}>Software &amp; Digital Solutions</h3>
                <p className={styles.expertiseDesc}>
                  User-centric websites, applications, visual identities, and brand communication
                  collateral built around clear engagement.
                </p>
              </div>
              <div className={styles.expertiseLinks}>
                {softwareItems.map((item) => (
                  <Link
                    key={item.id}
                    href={`/solutions/software/${item.slug}`}
                    className={styles.expertiseItem}
                  >
                    <span className={styles.expertiseItemLeft}>
                      <span className={styles.expertiseIconBox}>
                        <SolutionIcon name={item.icon} size={16} />
                      </span>
                      <span>{item.name}</span>
                    </span>
                    <ArrowRightIcon size={14} className={styles.expertiseArrow} />
                  </Link>
                ))}
              </div>
              <Button href="/solutions/software" variant="primary" size="sm">
                <span>Explore Software Solutions</span>
                <ArrowUpRightIcon size={15} />
              </Button>
            </div>

            <div className={styles.expertiseHardware}>
              <div className={styles.expertiseTop}>
                <h3 className={styles.expertiseTitle}>Hardware &amp; Engineering Solutions</h3>
                <p className={styles.expertiseDesc}>
                  Connected IoT systems, smart automation, embedded control boards, customized
                  electronics, mechanical components, and PCB support.
                </p>
              </div>
              <div className={styles.expertiseLinks}>
                {hardwareItems.map((item) => (
                  <Link
                    key={item.id}
                    href={`/solutions/hardware/${item.slug}`}
                    className={styles.expertiseItem}
                  >
                    <span className={styles.expertiseItemLeft}>
                      <span className={styles.expertiseIconBox}>
                        <SolutionIcon name={item.icon} size={16} />
                      </span>
                      <span>{item.name}</span>
                    </span>
                    <ArrowRightIcon size={14} className={styles.expertiseArrow} />
                  </Link>
                ))}
              </div>
              <Button href="/solutions/hardware" variant="dark" size="sm">
                <span>Explore Hardware Solutions</span>
                <ArrowUpRightIcon size={15} />
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.sectionMuted}>
        <Container>
          <div className={styles.whyLayout}>
            <div className={styles.whyFeaturePanel}>
              <p className={styles.whyLabel}>WHY CHOOSE INTEXORA</p>
              <h2 className={styles.whyFeatureTitle}>
                Designed Around Real Workflows &amp; Long-Term Utility
              </h2>
              <p className={styles.whyFeatureDesc}>
                Whether scoping a web interface, embedded controller, or custom enclosure, we work
                directly from clear operational specifications to ensure cohesive results.
              </p>
              <Button href="/request-quote" variant="primary" size="md">
                <span>Let&apos;s Talk</span>
                <ArrowUpRightIcon size={16} />
              </Button>
            </div>

            <div className={styles.whyGrid}>
              {WHY_CHOOSE_ITEMS.map((item) => (
                <div key={item.id} className={styles.whyBlock}>
                  <span className={styles.whyIconBox}>
                    <StrengthIcon icon={item.icon} />
                  </span>
                  <h3 className={styles.whyBlockTitle}>{item.title}</h3>
                  <p className={styles.whyBlockDesc}>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.section}>
        <Container>
          <div className={styles.approachHeader}>
            <div>
              <p className={styles.sectionLabel}>OUR APPROACH</p>
              <h2 className={styles.sectionTitle}>Six Disciplined Stages to Delivery</h2>
            </div>
            <Button href="/our-process" variant="outlineOrange" size="sm">
              <span>Explore Our Process</span>
              <ArrowUpRightIcon size={15} />
            </Button>
          </div>

          <div className={styles.approachStrip}>
            {PROCESS_STEPS.map((step) => (
              <div key={step.number} className={styles.approachStep}>
                <span className={styles.approachNum}>{step.number}</span>
                <h3 className={styles.approachTitle}>{step.title}</h3>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        title="Let's Turn Your Ideas Into Reality."
        description="Share your digital product or custom engineering goals and explore how Intexora Global can partner on your build."
        primaryLabel="Let's Talk"
        primaryHref="/request-quote"
        secondaryLabel="Contact Us"
        secondaryHref="/contact"
        surface="muted"
      />
    </>
  );
}
