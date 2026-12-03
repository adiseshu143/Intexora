"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import styles from "./HeroSection.module.scss";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { ArrowUpRightIcon, CpuIcon, LayersIcon, SparklesIcon } from "@/components/ui/Icons";
import { COMPANY_INFO } from "@/data/company";

function CapabilityIcon({ icon }: { icon: "sparkles" | "cpu" | "layers" }) {
  switch (icon) {
    case "sparkles":
      return <SparklesIcon size={20} />;
    case "cpu":
      return <CpuIcon size={20} />;
    case "layers":
      return <LayersIcon size={20} />;
  }
}

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const { hero } = COMPANY_INFO;

  return (
    <section className={styles.hero}>
      <Container>
        <div className={styles.grid}>
          <motion.div
            style={{ minWidth: 0 }}
            initial={false}
            animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          >
            <h1 className={styles.headline}>
              {hero.headlinePrefix}{" "}
              <span className={styles.highlight}>{hero.headlineHighlight}</span>{" "}
              {hero.headlineSuffix}
            </h1>
            <p className={styles.description}>{hero.description}</p>

            <div className={styles.ctaRow}>
              <Button href={hero.primaryCta.href} size="lg" variant="primary">
                <span>{hero.primaryCta.label}</span>
                <ArrowUpRightIcon size={18} />
              </Button>
              <Button href={hero.secondaryCta.href} size="lg" variant="outline">
                {hero.secondaryCta.label}
              </Button>
            </div>

            <div className={styles.capabilities}>
              {hero.capabilities.map((item) => (
                <div key={item.title} className={styles.capItem}>
                  <span className={styles.capIcon}>
                    <CapabilityIcon icon={item.icon} />
                  </span>
                  <div>
                    <div className={styles.capTitle}>{item.title}</div>
                    <div className={styles.capSub}>{item.subtitle}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className={styles.visualStage}
            style={{ minWidth: 0 }}
            initial={false}
            animate={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
          >
            <div className={styles.imageWrap}>
              <Image
                src="/images/company/home-hero-3d.png"
                alt="Intexora 3D technology composition displaying software interface, code terminal, cloud upload, mobile application, IoT module, embedded circuit board, router, and gear"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 560px"
                className={styles.heroImage}
              />
            </div>

            <div className={styles.domainStrip}>
              <div className={styles.domainCell}>
                <div className={styles.domainLabel}>Software &amp; Digital</div>
                <div className={styles.domainValue}>Websites, Apps &amp; Brand Design</div>
              </div>
              <div className={styles.domainCell}>
                <div className={styles.domainLabel}>Hardware &amp; Engineering</div>
                <div className={styles.domainValue}>IoT, Embedded, Mechanical &amp; PCB</div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
