import React from "react";
import styles from "./PageBanner.module.scss";
import Container from "@/components/ui/Container";

interface PageBannerProps {
  title: string;
  description?: string;
  actions?: React.ReactNode;
}

export default function PageBanner({
  title,
  description,
  actions,
}: PageBannerProps) {
  return (
    <section className={styles.banner}>
      <Container>
        <div className={styles.inner}>
          <h1 className={styles.title}>{title}</h1>
          {description && <p className={styles.description}>{description}</p>}
          {actions && <div className={styles.actions}>{actions}</div>}
        </div>
      </Container>
    </section>
  );
}
