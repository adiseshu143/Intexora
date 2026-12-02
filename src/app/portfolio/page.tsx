import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "@/styles/InnerPage.module.scss";
import PageBanner from "@/components/layout/PageBanner";
import Container from "@/components/ui/Container";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { PROJECTS } from "@/data/projects";
import { buildPageMetadata } from "@/lib/seo";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/ui/Icons";

export function generateMetadata(): Metadata {
  const published = PROJECTS.filter((p) => p.published);
  return buildPageMetadata({
    title: "Portfolio",
    description: "Verified software and hardware engineering projects by Intexora Global.",
    path: "/portfolio",
    noIndex: published.length === 0,
  });
}

export default function PortfolioPage() {
  const published = PROJECTS.filter((p) => p.published);

  return (
    <>
      <PageBanner
        title="Project Portfolio"
        description="Verified software platforms, web applications, and hardware engineering projects delivered by Intexora Global."
        actions={
          <Button href="/request-quote" variant="primary">
            <span>Discuss Your Project</span>
            <ArrowUpRightIcon size={16} />
          </Button>
        }
      />

      <section className={styles.section}>
        <Container>
          {published.length === 0 ? (
            <div className={styles.panel}>
              <h2 className={styles.blockTitle}>Verified Project Showcase Pending Publication</h2>
              <p style={{ marginBottom: 20 }}>
                Public portfolio entries are displayed only after client approval and verification.
                Add verified engagements to <code>src/data/projects.ts</code> with{" "}
                <code>published: true</code> to activate portfolio cards and detail pages.
              </p>
              <Button href="/solutions" variant="primary" size="sm">
                Explore Software &amp; Hardware Solutions
              </Button>
            </div>
          ) : (
            <div className={styles.grid2}>
              {published.map((project) => (
                <article key={project.id} className={styles.panel}>
                  <div className={styles.imageBox} style={{ marginBottom: 16 }}>
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 560px"
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                  <Badge variant="orangeSoft">{project.categoryLabel}</Badge>
                  <h2 style={{ fontSize: "1.25rem", marginTop: 10, marginBottom: 8 }}>
                    {project.title}
                  </h2>
                  <p style={{ marginBottom: 14 }}>{project.overview}</p>
                  <Link
                    href={`/portfolio/${project.slug}`}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      fontWeight: 700,
                      color: "var(--color-primary-accessible)",
                    }}
                  >
                    <span>View Project</span>
                    <ArrowRightIcon size={16} />
                  </Link>
                </article>
              ))}
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
