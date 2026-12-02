import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./SolutionsPage.module.scss";
import PageHero from "@/components/layout/PageHero";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import CTASection from "@/components/home/CTASection";
import { SOFTWARE_SOLUTIONS } from "@/data/software-solutions";
import { HARDWARE_SOLUTIONS } from "@/data/hardware-solutions";
import { buildPageMetadata } from "@/lib/seo";
import { ArrowRightIcon, ArrowUpRightIcon, SolutionIcon } from "@/components/ui/Icons";

export const metadata: Metadata = buildPageMetadata({
  title: "Solutions — Software & Hardware Engineering",
  description:
    "Explore Intexora Global's two primary solution divisions: Software & Digital Solutions and Hardware & Engineering Solutions.",
  path: "/solutions",
});

export default function AllSolutionsPage() {
  const softwareItems = SOFTWARE_SOLUTIONS.filter((s) => s.published);
  const hardwareItems = HARDWARE_SOLUTIONS.filter((s) => s.published);

  return (
    <>
      <PageHero
        label="OUR CAPABILITIES"
        titlePrefix="Software & Digital Meets"
        titleHighlight="Hardware Engineering."
        description="Intexora Global structures every engagement across two specialized divisions designed to operate independently or integrate into one connected product ecosystem."
        actions={
          <>
            <Button href="/solutions/software" variant="primary">
              <span>Software Solutions</span>
              <ArrowUpRightIcon size={16} />
            </Button>
            <Button href="/solutions/hardware" variant="outline">
              Hardware Solutions
            </Button>
          </>
        }
        rightSlot={
          <div className={styles.heroComposite}>
            <div className={styles.compositeCard}>
              <div className={styles.compositeImg}>
                <Image
                  src="/images/software/software-overview.png"
                  alt="Software and Digital Solutions visual"
                  fill
                  priority
                  sizes="(max-width: 960px) 50vw, 250px"
                  className={styles.containImg}
                />
              </div>
              <span className={styles.compositeLabel}>01 · Software &amp; Digital (4)</span>
            </div>
            <div className={styles.compositeCard}>
              <div className={styles.compositeImg}>
                <Image
                  src="/images/hardware/hardware-overview.png"
                  alt="Hardware and Engineering Solutions visual"
                  fill
                  priority
                  sizes="(max-width: 960px) 50vw, 250px"
                  className={styles.containImg}
                />
              </div>
              <span className={styles.compositeLabel}>02 · Hardware &amp; Engineering (6)</span>
            </div>
          </div>
        }
      />

      <section className={styles.sectionWhite}>
        <Container>
          <div className={styles.splitPanel}>
            <div className={styles.mediaPanel}>
              <div className={styles.mediaBox}>
                <Image
                  src="/images/software/software-overview.png"
                  alt="Software development, mobile apps, logo design, and creative visual assets"
                  fill
                  sizes="(max-width: 960px) 100vw, 480px"
                  className={styles.containImg}
                />
              </div>
            </div>

            <div className={styles.contentPanel}>
              <p className={styles.panelLabel}>DIVISION 01 · DIGITAL PRODUCTS</p>
              <h2 className={styles.panelTitle}>Software &amp; Digital Solutions</h2>
              <p className={styles.panelDesc}>
                Responsive corporate websites, custom web and mobile applications, memorable brand
                identities, and crisp visual collateral crafted around clarity and conversion.
              </p>

              <div className={styles.tileGrid2}>
                {softwareItems.map((item) => (
                  <Link
                    key={item.id}
                    href={`/solutions/software/${item.slug}`}
                    className={styles.solutionTile}
                  >
                    <span className={styles.tileLeft}>
                      <span className={styles.tileIconBox}>
                        <SolutionIcon name={item.icon} size={18} />
                      </span>
                      <span className={styles.tileMeta}>
                        <span className={styles.tileTitle}>{item.name}</span>
                      </span>
                    </span>
                    <ArrowRightIcon size={15} className={styles.tileArrow} />
                  </Link>
                ))}
              </div>

              <div>
                <Button href="/solutions/software" variant="primary" size="md">
                  <span>Explore Software Solutions</span>
                  <ArrowUpRightIcon size={16} />
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.sectionMuted}>
        <Container>
          <div className={styles.hardwareSplit}>
            <div className={styles.contentPanel}>
              <p className={styles.panelLabel}>DIVISION 02 · PHYSICAL ENGINEERING</p>
              <h2 className={styles.panelTitle}>Hardware &amp; Engineering Solutions</h2>
              <p className={styles.panelDesc}>
                Connected IoT systems, residential smart home automation, embedded microcontroller
                products, custom electronics, mechanical enclosures, and PCB design coordination.
              </p>

              <div className={styles.tileGrid2}>
                {hardwareItems.map((item) => (
                  <Link
                    key={item.id}
                    href={`/solutions/hardware/${item.slug}`}
                    className={styles.solutionTile}
                  >
                    <span className={styles.tileLeft}>
                      <span className={styles.tileIconBox}>
                        <SolutionIcon name={item.icon} size={18} />
                      </span>
                      <span className={styles.tileMeta}>
                        <span className={styles.tileTitle}>{item.name}</span>
                      </span>
                    </span>
                    <ArrowRightIcon size={15} className={styles.tileArrow} />
                  </Link>
                ))}
              </div>

              <div>
                <Button href="/solutions/hardware" variant="dark" size="md">
                  <span>Explore Hardware Solutions</span>
                  <ArrowUpRightIcon size={16} />
                </Button>
              </div>
            </div>

            <div className={styles.mediaPanelWarm}>
              <div className={styles.mediaBox}>
                <Image
                  src="/images/hardware/hardware-overview.png"
                  alt="IoT sensors, embedded systems, customized electronics, mechanical components, and PCBs"
                  fill
                  sizes="(max-width: 960px) 100vw, 480px"
                  className={styles.containImg}
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <CTASection
        title="Need Integrated Software & Hardware Delivery?"
        description="Discuss connected product ecosystems where mobile or web interfaces pair seamlessly with custom electronics and enclosures."
        primaryLabel="Let's Talk"
        primaryHref="/request-quote"
        secondaryLabel="View Our Process"
        secondaryHref="/our-process"
        surface="white"
      />
    </>
  );
}
