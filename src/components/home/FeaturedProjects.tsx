import React from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Badge from "@/components/ui/Badge";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { PROJECTS } from "@/data/projects";

export default function FeaturedProjects() {
  const publishedProjects = PROJECTS.filter((p) => p.published);

  if (publishedProjects.length === 0) {
    return null;
  }

  return (
    <section
      style={{
        padding: "72px 0",
        backgroundColor: "var(--color-bg-secondary)",
        borderTop: "1px solid var(--color-border)",
      }}
    >
      <Container>
        <SectionHeading
          title="Featured Projects"
          description="Selected verified software and hardware engineering engagements delivered by Intexora Global."
        />
        <div
          style={{
            marginTop: 40,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 24,
          }}
        >
          {publishedProjects.map((project) => (
            <Link
              key={project.id}
              href={`/portfolio/${project.slug}`}
              style={{
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-lg)",
                backgroundColor: "var(--color-white)",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div style={{ position: "relative", aspectRatio: "16 / 10" }}>
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div style={{ padding: 22 }}>
                <Badge variant="orangeSoft">{project.categoryLabel}</Badge>
                <h3 style={{ marginTop: 10, marginBottom: 8 }}>{project.title}</h3>
                <p style={{ fontSize: "0.9rem", marginBottom: 14 }}>{project.overview}</p>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: "0.875rem",
                    fontWeight: 700,
                    color: "var(--color-primary-accessible)",
                  }}
                >
                  <span>View Project</span>
                  <ArrowRightIcon size={15} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
