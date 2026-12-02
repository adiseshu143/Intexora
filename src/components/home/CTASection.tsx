import React from "react";
import styles from "./CTASection.module.scss";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import MotionReveal from "@/components/ui/MotionReveal";
import { ArrowUpRightIcon } from "@/components/ui/Icons";

export default function CTASection() {
  return (
    <section className={styles.section}>
      <Container>
        <MotionReveal>
          <div className={styles.banner}>
            <div>
              <h2 className={styles.title}>Have a Software or Hardware Requirement?</h2>
              <p className={styles.desc}>
                Share your goals and technical scope to receive a tailored project quotation from our
                engineering and digital product teams.
              </p>
            </div>
            <div className={styles.actions}>
              <Button href="/request-quote" variant="white" size="lg">
                <span>Request a Quote</span>
                <ArrowUpRightIcon size={17} />
              </Button>
              <Button href="/solutions" variant="dark" size="lg">
                Explore Solutions
              </Button>
            </div>
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
