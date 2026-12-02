import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import styles from "@/styles/InnerPage.module.scss";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { PROJECTS } from "@/data/projects";
import { buildPageMetadata } from "@/lib/seo";
import { ArrowUpRightIcon, CheckCircleIcon } from "@/components/ui/Icons";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.filter((p) => p.published).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.published && p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return buildPageMetadata({
    title: project.title,
    description: project.overview,
    path: `/portfolio/${project.slug}`,
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.published && p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <section className={styles.section}>
      <Container>
        <div className={styles.twoCol}>
          <div>
            <h1 style={{ fontSize: "clamp(1.75rem, 2.8vw, 2.375rem)", marginBottom: 14 }}>
              {project.title}
            </h1>
            <p style={{ fontSize: "1.0625rem", marginBottom: 24 }}>{project.overview}</p>
            <Button href="/request-quote" variant="primary">
              <span>Discuss a Similar Project</span>
              <ArrowUpRightIcon size={16} />
            </Button>
          </div>
          <div className={styles.imageBox}>
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              sizes="(max-width: 960px) 100vw, 560px"
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>

        <div className={styles.twoCol} style={{ marginTop: 48 }}>
          <div className={styles.panel}>
            <h2 className={styles.blockTitle}>Customer Requirements</h2>
            <p>{project.customerRequirements}</p>
            <h3 style={{ marginTop: 24, marginBottom: 12 }}>Implementation Details</h3>
            <p>{project.implementationDetails}</p>
          </div>

          <div className={styles.panel}>
            <h2 className={styles.blockTitle}>Verified Outcomes</h2>
            <ul className={styles.checkList}>
              {project.verifiedOutcomes.map((outcome) => (
                <li key={outcome} className={styles.checkItem}>
                  <CheckCircleIcon size={18} className={styles.checkIcon} />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
