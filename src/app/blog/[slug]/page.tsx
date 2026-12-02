import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import styles from "@/styles/InnerPage.module.scss";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { BLOG_POSTS } from "@/data/blogs";
import { buildPageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utilities";
import { ArrowLeftIcon } from "@/components/ui/Icons";

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_POSTS.filter((b) => b.published).map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((b) => b.published && b.slug === slug);
  if (!post) return { title: "Article Not Found" };
  return buildPageMetadata({
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    path: `/blog/${post.slug}`,
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((b) => b.published && b.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <article className={styles.section}>
      <Container>
        <div style={{ maxWidth: 820 }}>
          <h1 style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", marginBottom: 12 }}>
            {post.title}
          </h1>
          <p style={{ fontSize: "0.9375rem", color: "var(--color-muted)", marginBottom: 24 }}>
            By {post.author} · {post.readTime} · Published {formatDate(post.publishedAt)}
          </p>

          <div className={styles.imageBox} style={{ marginBottom: 32 }}>
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              sizes="(max-width: 820px) 100vw, 820px"
              style={{ objectFit: "cover" }}
              priority
            />
          </div>

          <div className={styles.prose}>
            {post.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div style={{ marginTop: 32, display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Button href="/blog" variant="outline">
              <ArrowLeftIcon size={16} />
              <span>Back to Blog</span>
            </Button>
            <Button href="/request-quote" variant="primary">
              Request a Quote
            </Button>
          </div>
        </div>
      </Container>
    </article>
  );
}
