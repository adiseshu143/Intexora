import React from "react";
import styles from "./WhyChooseUs.module.scss";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import MotionReveal from "@/components/ui/MotionReveal";
import {
  CheckCircleIcon,
  CpuIcon,
  LayersIcon,
  MessageSquareIcon,
  ShieldIcon,
  TargetIcon,
} from "@/components/ui/Icons";
import { WHY_CHOOSE_ITEMS } from "@/data/company";

function StrengthIcon({
  icon,
}: {
  icon: "layers" | "cpu" | "target" | "shield" | "check" | "message";
}) {
  switch (icon) {
    case "layers":
      return <LayersIcon size={21} />;
    case "cpu":
      return <CpuIcon size={21} />;
    case "target":
      return <TargetIcon size={21} />;
    case "shield":
      return <ShieldIcon size={21} />;
    case "check":
      return <CheckCircleIcon size={21} />;
    case "message":
      return <MessageSquareIcon size={21} />;
  }
}

export default function WhyChooseUs() {
  return (
    <section className={styles.section} id="why-intexora">
      <Container>
        <MotionReveal>
          <SectionHeading
            title="Unified Digital Craft & Practical Engineering"
            description="A disciplined technology approach centered around clear requirements, combined software-hardware execution, and transparent communication."
          />

          <div className={styles.grid}>
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div key={item.id} className={styles.card}>
                <span className={styles.iconBox}>
                  <StrengthIcon icon={item.icon} />
                </span>
                <h3 className={styles.title}>{item.title}</h3>
                <p className={styles.desc}>{item.description}</p>
              </div>
            ))}
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
