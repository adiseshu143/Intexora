import React from "react";
import Image from "next/image";
import styles from "./HeroSection.module.scss";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { ArrowUpRightIcon } from "@/components/ui/Icons";
import { Icon } from "@/components/ui/icon";
import { COMPANY_INFO } from "@/data/company";

function CapabilityIcon({ icon }: { icon: "sparkles" | "cpu" | "layers" }) {
  switch (icon) {
    case "sparkles":
      return <Icon name="fa-lightbulb" size={20} animation="scale" />;
    case "cpu":
      return <Icon name="fa-microchip" size={20} animation="scale" />;
    case "layers":
      return <Icon name="fa-sliders" size={20} animation="scale" />;
  }
}

export default function HeroSection() {
  const { hero } = COMPANY_INFO;

  return (
    <section className={styles.hero}>
      <Container>
        <div className={styles.grid}>
          <div className={styles.copyMain}>
            <h1 className={styles.headline}>
              {hero.headlinePrefix}{" "}
              <span className={styles.highlight}>{hero.headlineHighlight}</span>{" "}
              {hero.headlineSuffix}
            </h1>
            <p className={styles.description}>{hero.description}</p>

            <div className={styles.ctaRow}>
              <Button href={hero.primaryCta.href} size="lg" variant="primary" className={styles.heroBtn}>
                <span>{hero.primaryCta.label}</span>
                <ArrowUpRightIcon size={18} />
              </Button>
              <Button href={hero.secondaryCta.href} size="lg" variant="outline" className={styles.heroBtn}>
                {hero.secondaryCta.label}
              </Button>
            </div>
          </div>

          <div className={styles.visualStage}>
            <div className={styles.imageWrap}>
              <Image
                src="/images/company/home-hero-3d.png"
                alt="Intexora 3D technology composition displaying software interface, code terminal, cloud upload, mobile application, IoT module, embedded circuit board, router, and gear"
                fill
                priority
                fetchPriority="high"
                quality={72}
                sizes="(max-width: 640px) 340px, (max-width: 1024px) 440px, 560px"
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
        </div>
      </Container>
    </section>
  );
}
