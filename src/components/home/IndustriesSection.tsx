import React from "react";
import Link from "next/link";
import styles from "./IndustriesSection.module.scss";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import MotionReveal from "@/components/ui/MotionReveal";
import {
  ArrowRightIcon,
  BriefcaseIcon,
  CpuIcon,
  FactoryIcon,
  HomeIcon,
  MonitorIcon,
  ZapIcon,
} from "@/components/ui/Icons";
import { INDUSTRIES, INDUSTRIES_CONFIG } from "@/data/industries";
import { IndustryItem } from "@/types/company";

function IndustryIcon({ icon }: { icon: IndustryItem["icon"] }) {
  switch (icon) {
    case "monitor":
      return <MonitorIcon size={20} />;
    case "home":
      return <HomeIcon size={20} />;
    case "cpu":
      return <CpuIcon size={20} />;
    case "factory":
      return <FactoryIcon size={20} />;
    case "zap":
      return <ZapIcon size={20} />;
    case "briefcase":
      return <BriefcaseIcon size={20} />;
  }
}

export default function IndustriesSection() {
  return (
    <section className={styles.section} id="industries">
      <Container>
        <MotionReveal>
          <SectionHeading
            title={INDUSTRIES_CONFIG.heading}
            description={INDUSTRIES_CONFIG.description}
          />

          <div className={styles.grid}>
            {INDUSTRIES.map((industry) => (
              <div key={industry.id} className={styles.card}>
                <div>
                  <span className={styles.iconBox}>
                    <IndustryIcon icon={industry.icon} />
                  </span>
                  <h3 className={styles.title}>{industry.name}</h3>
                  <p className={styles.desc}>{industry.description}</p>
                </div>

                <Link href={industry.relatedSolutionHref} className={styles.link}>
                  <span>{industry.relatedSolutionLabel}</span>
                  <ArrowRightIcon size={15} />
                </Link>
              </div>
            ))}
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
