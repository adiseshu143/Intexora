import React from "react";
import styles from "./SolutionsOverview.module.scss";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import MotionReveal from "@/components/ui/MotionReveal";
import SolutionCategoryCard from "@/components/solutions/SolutionCategoryCard";
import { PRIMARY_CATEGORIES } from "@/data/categories";
import { SOFTWARE_SOLUTIONS } from "@/data/software-solutions";
import { HARDWARE_SOLUTIONS } from "@/data/hardware-solutions";

export default function SolutionsOverview() {
  return (
    <section className={styles.section} id="expertise">
      <Container>
        <MotionReveal>
          <SectionHeading
            title="Two Domains. Endless Possibilities."
            description="Explore our digital and engineering capabilities designed to transform ideas into practical solutions."
          />

          <div className={styles.grid}>
            {PRIMARY_CATEGORIES.map((category) => (
              <SolutionCategoryCard
                key={category.id}
                category={category}
                solutions={
                  category.id === "software"
                    ? SOFTWARE_SOLUTIONS.filter((s) => s.published)
                    : HARDWARE_SOLUTIONS.filter((s) => s.published)
                }
              />
            ))}
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
