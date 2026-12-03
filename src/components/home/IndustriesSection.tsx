import React from "react";
import Link from "next/link";
import styles from "./IndustriesSection.module.scss";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import CardFanCarousel from "@/components/ui/CardFanCarousel";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { INDUSTRIES, INDUSTRIES_CONFIG } from "@/data/industries";

export default function IndustriesSection() {
  return (
    <section className={styles.section} id="industries">
      <Container>
        <div className={styles.headingBlock}>
          <span className={styles.eyebrow}>{INDUSTRIES_CONFIG.eyebrow}</span>
          <SectionHeading
            title={INDUSTRIES_CONFIG.heading}
            description={INDUSTRIES_CONFIG.description}
            align="center"
          />
        </div>

        <CardFanCarousel items={INDUSTRIES} initialIndex={2} />

        <div className={styles.footerLinkWrap}>
          <Link href="/industries" className={styles.exploreAllLink}>
            <span>Explore All Industries</span>
            <ArrowRightIcon size={16} className={styles.exploreArrow} />
          </Link>
        </div>
      </Container>
    </section>
  );
}
