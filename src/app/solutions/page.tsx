import React from "react";
import type { Metadata } from "next";
import styles from "@/styles/InnerPage.module.scss";
import PageBanner from "@/components/layout/PageBanner";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import SolutionCategoryCard from "@/components/solutions/SolutionCategoryCard";
import SolutionCard from "@/components/solutions/SolutionCard";
import { PRIMARY_CATEGORIES } from "@/data/categories";
import { SOFTWARE_SOLUTIONS } from "@/data/software-solutions";
import { HARDWARE_SOLUTIONS } from "@/data/hardware-solutions";
import { buildPageMetadata } from "@/lib/seo";
import { ArrowUpRightIcon } from "@/components/ui/Icons";

export const metadata: Metadata = buildPageMetadata({
  title: "Solutions — Software & Hardware Engineering",
  description:
    "Explore Intexora Global's two primary solution domains: Software & Digital Solutions and Hardware & Engineering Solutions.",
  path: "/solutions",
});

export default function AllSolutionsPage() {
  const softwareItems = SOFTWARE_SOLUTIONS.filter((s) => s.published);
  const hardwareItems = HARDWARE_SOLUTIONS.filter((s) => s.published);

  return (
    <>
      <PageBanner
        title="Software & Hardware Solutions"
        description="Intexora Global structures all capabilities into two primary divisions: Software & Digital Solutions and Hardware & Engineering Solutions."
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
      />

      <section className={styles.section}>
        <Container>
          <div className={styles.grid2}>
            {PRIMARY_CATEGORIES.map((category) => (
              <SolutionCategoryCard
                key={category.id}
                category={category}
                solutions={category.id === "software" ? softwareItems : hardwareItems}
              />
            ))}
          </div>
        </Container>
      </section>

      <section className={styles.sectionMuted}>
        <Container>
          <h2 className={styles.blockTitle} style={{ marginBottom: 24 }}>
            Software &amp; Digital Offerings ({softwareItems.length})
          </h2>
          <div className={styles.grid2} style={{ marginBottom: 48 }}>
            {softwareItems.map((sol) => (
              <SolutionCard key={sol.id} solution={sol} showCapabilities />
            ))}
          </div>

          <h2 className={styles.blockTitle} style={{ marginBottom: 24 }}>
            Hardware &amp; Engineering Offerings ({hardwareItems.length})
          </h2>
          <div className={styles.grid3}>
            {hardwareItems.map((sol) => (
              <SolutionCard key={sol.id} solution={sol} showQuoteButton />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
