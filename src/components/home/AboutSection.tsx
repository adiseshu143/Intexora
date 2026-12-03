import React from "react";
import Link from "next/link";
import styles from "./AboutSection.module.scss";
import Container from "@/components/ui/Container";
import MotionReveal from "@/components/ui/MotionReveal";
import AboutRiveLazy from "./AboutRiveLazy";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { Icon, PILLAR_ICON_MAP } from "@/components/ui/icon";
import { COMPANY_INFO } from "@/data/company";

function PillarIcon({ icon }: { icon: "target" | "eye" | "diamond" }) {
  const spec = PILLAR_ICON_MAP[icon] ?? PILLAR_ICON_MAP.target;
  return <Icon name={spec.name} variant={spec.variant} size={20} animation="scale" />;
}

export default function AboutSection() {
  const { about } = COMPANY_INFO;

  return (
    <section className={styles.section} id="about">
      <Container>
        <MotionReveal>
          <div className={styles.grid}>
            <div className={styles.imageCard}>
              <AboutRiveLazy />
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
