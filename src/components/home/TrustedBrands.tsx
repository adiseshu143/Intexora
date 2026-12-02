import React from "react";
import Image from "next/image";
import styles from "./TrustedBrands.module.scss";
import Container from "@/components/ui/Container";
import { TRUSTED_PARTNERS } from "@/data/company";

export default function TrustedBrands() {
  const approvedPartners = TRUSTED_PARTNERS.filter((p) => p.published);

  if (approvedPartners.length === 0) {
    return null;
  }

  return (
    <section className={styles.section} aria-label="Trusted Clients and Partners">
      <Container>
        <div className={styles.row}>
          <div className={styles.labelGroup}>
            <span className={styles.label}>Trusted Clients &amp; Partners</span>
          </div>
          <div className={styles.logos}>
            {approvedPartners.map((partner) => (
              <div key={partner.id} className={styles.logoSlot}>
                <Image
                  src={partner.logoUrl}
                  alt={partner.name}
                  width={120}
                  height={36}
                  style={{ objectFit: "contain" }}
                />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
