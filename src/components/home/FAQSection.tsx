import React from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./FAQSection.module.scss";
import Container from "@/components/ui/Container";
import Accordion from "@/components/ui/Accordion";
import MotionReveal from "@/components/ui/MotionReveal";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { FAQ_ITEMS } from "@/data/faq";

export default function FAQSection() {
  return (
    <section className={styles.section} id="faq">
      <Container>
        <MotionReveal>
          <div className={styles.layout}>
            <div className={styles.introCol}>
              <h2 className={styles.heading}>Frequently Asked Questions</h2>

              <div className={styles.imageCard}>
                <div className={styles.imageWrap}>
                  <Image
                    src="/images/company/faq-illustration.png"
                    alt="Frequently asked questions illustration showcasing common customer support topics"
                    fill
                    sizes="(max-width: 960px) 100vw, 340px"
                    className={styles.image}
                  />
                </div>
              </div>

              <p className={styles.description}>
                Clear answers about our software development, hardware engineering capabilities, and
                custom quotation process.
              </p>
              <Link href="/faq" className={styles.allLink}>
                <span>Explore Full FAQ</span>
                <ArrowRightIcon size={16} />
              </Link>
            </div>

            <Accordion items={FAQ_ITEMS.slice(0, 5)} defaultOpenIndex={0} />
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
