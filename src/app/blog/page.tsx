import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "@/styles/InnerPage.module.scss";
import PageBanner from "@/components/layout/PageBanner";
import Container from "@/components/ui/Container";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { BLOG_POSTS } from "@/data/blogs";
import { buildPageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utilities";
import { ArrowRightIcon } from "@/components/ui/Icons";

export function generateMetadata(): Metadata {
  const published = BLOG_POSTS.filter((b) => b.published);
  return buildPageMetadata({
    title: "Blogs & Insights",
    description:
      "Technical articles and engineering insights covering Software Development, IoT, Embedded Systems, Home Automation, and PCB Design.",
    path: "/blog",
    noIndex: published.length === 0,
  });
}

export default function BlogPage() {
  const published = BLOG_POSTS.filter((b) => b.published);

  return (
    <>
      <PageBanner
        title="Blogs & Insights"
        description="Articles on software architecture, digital design, IoT connectivity, embedded hardware, and mechanical engineering."
      />

      <section className={styles.section}>
        <Container>
          {published.length === 0 ? (
            <div className={styles.panel}>
              <h2 className={styles.blockTitle}>Articles Pending Company Approval</h2>
              <p style={{ marginBottom: 20 }}>
                The Intexora Global blog architecture is active and ready. Approved articles added to{" "}
                <code>src/data/blogs.ts</code> with <code>published: true</code> automatically unlock
                the Blog navigation link, listing page, detail routes, and sitemap entries.
              </p>
              <Button href="/solutions" variant="primary" size="sm">
                Explore Solutions
              </Button>
            </div>
          ) : (
            <div className={styles.grid3}>
              {published.map((post) => (
                <article key={post.id} className={styles.panel}>
                  <Link href={`/blog/${post.slug}`} className={styles.imageBox} style={{ display: "block", marginBottom: 16 }}>
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      style={{ objectFit: "cover" }}
                    />
                  </Link>
                  <Badge variant="orangeSoft">{post.category}</Badge>
                  <h2 style={{ fontSize: "1.125rem", marginTop: 10, marginBottom: 8 }}>
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p style={{ fontSize: "0.875rem", marginBottom: 12 }}>{post.excerpt}</p>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8125rem" }}>
                    <span style={{ color: "var(--color-muted)" }}>{formatDate(post.publishedAt)}</span>
                    <Link
                      href={`/blog/${post.slug}`}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 5,
                        fontWeight: 700,
                        color: "var(--color-primary-accessible)",
                      }}
                    >
                      <span>Read</span>
                      <ArrowRightIcon size={15} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
