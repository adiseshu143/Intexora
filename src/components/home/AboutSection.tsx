import React from "react";
import Link from "next/link";
import styles from "./AboutSection.module.scss";
import Container from "@/components/ui/Container";
import MotionReveal from "@/components/ui/MotionReveal";
import AboutRiveAnimation from "./AboutRiveAnimation";
import { ArrowRightIcon, DiamondIcon, EyeIcon, TargetIcon } from "@/components/ui/Icons";
import { COMPANY_INFO } from "@/data/company";

function PillarIcon({ icon }: { icon: "target" | "eye" | "diamond" }) {
  switch (icon) {
    case "target":
      return <TargetIcon size={20} />;
    case "eye":
      return <EyeIcon size={20} />;
    case "diamond":
      return <DiamondIcon size={20} />;
  }
}

export default function AboutSection() {
  const { about } = COMPANY_INFO;

  return (
    <section className={styles.section} id="about">
      <Container>
        <MotionReveal>
          <div className={styles.grid}>
            <div className={styles.imageCard}>
              <AboutRiveAnimation />
            </div>

            <div>
              <h2 className={styles.heading}>{about.heading}</h2>
              <p className={styles.intro}>{about.verifiedSummary}</p>
              <Link href="/about" className={styles.learnLink}>
                <span>Learn More About Intexora</span>
                <ArrowRightIcon size={17} />
              </Link>
            </div>

            <div className={styles.pillars}>
              {about.pillars.map((pillar) => (
                <div key={pillar.id} className={styles.pillarItem}>
                  <span className={styles.pillarIcon}>
                    <PillarIcon icon={pillar.icon} />
                  </span>
                  <div>
                    <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                    <p className={styles.pillarDesc}>{pillar.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
