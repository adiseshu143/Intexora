import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import styles from "@/styles/InnerPage.module.scss";
import Container from "@/components/ui/Container";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import ProductGallery from "@/components/products/ProductGallery";
import ProductSpecifications from "@/components/products/ProductSpecifications";
import RelatedProducts from "@/components/products/RelatedProducts";
import { getProductByCategoryAndSlug, getPublishedProducts } from "@/lib/products";
import { buildPageMetadata } from "@/lib/seo";
import { ArrowUpRightIcon, CheckCircleIcon, DownloadIcon } from "@/components/ui/Icons";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedProducts().map((p) => ({
    category: p.category,
    slug: p.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}): Promise<Metadata> {
  const { category, slug } = await params;
  const product = getProductByCategoryAndSlug(category, slug);
  if (!product) {
    return { title: "Product Not Found" };
  }
  return buildPageMetadata({
    title: product.seoTitle || product.name,
    description: product.seoDescription || product.shortDescription,
    path: `/products/${product.category}/${product.slug}`,
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const product = getProductByCategoryAndSlug(category, slug);

  if (!product) {
    notFound();
  }

  const related = getPublishedProducts().filter(
    (p) => p.slug !== product.slug && (product.relatedProducts?.includes(p.slug) || p.category === product.category)
  );

  return (
    <section className={styles.section}>
      <Container>
        <div className={styles.twoCol}>
          <ProductGallery images={product.images} productName={product.name} />

          <div>
            <h1 style={{ fontSize: "clamp(1.75rem, 2.8vw, 2.375rem)", marginBottom: 10 }}>
              {product.name}
            </h1>
            {product.modelNumber && (
              <p style={{ fontSize: "0.9375rem", color: "var(--color-muted)", marginBottom: 6 }}>
                Model: {product.modelNumber}
              </p>
            )}
            {product.manufacturer && (
              <p style={{ fontSize: "0.9375rem", color: "var(--color-muted)", marginBottom: 16 }}>
                Manufacturer: {product.manufacturer}
              </p>
            )}
            <p style={{ fontSize: "1.0625rem", marginBottom: 24 }}>{product.description}</p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <Button
                href={`/request-quote?category=${product.category}&solution=${product.solutionId}`}
                variant="primary"
              >
                <span>Request Product Information</span>
                <ArrowUpRightIcon size={16} />
              </Button>
              <Button href="/contact" variant="outline">
                Contact Our Team
              </Button>
            </div>
          </div>
        </div>

        <div className={styles.twoCol} style={{ marginTop: 48 }}>
          {product.features && product.features.length > 0 && (
            <div className={styles.panel}>
              <h2 className={styles.blockTitle}>Features</h2>
              <ul className={styles.checkList}>
                {product.features.map((feat) => (
                  <li key={feat} className={styles.checkItem}>
                    <CheckCircleIcon size={18} className={styles.checkIcon} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {product.applications && product.applications.length > 0 && (
            <div className={styles.panel}>
              <h2 className={styles.blockTitle}>Applications</h2>
              <div className={styles.tagRow}>
                {product.applications.map((app) => (
                  <Badge key={app} variant="orangeSoft">
                    {app}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>

        {product.specifications && product.specifications.length > 0 && (
          <div style={{ marginTop: 32 }}>
            <h2 className={styles.blockTitle}>Technical Specifications</h2>
            <ProductSpecifications specifications={product.specifications} />
          </div>
        )}

        {product.documents && product.documents.length > 0 && (
          <div style={{ marginTop: 32 }}>
            <h2 className={styles.blockTitle}>Documentation</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {product.documents.map((doc) => (
                <div key={doc.title} className={styles.docCard}>
                  <span style={{ fontWeight: 700 }}>{doc.title}</span>
                  <Button href={doc.url} download variant="outlineOrange" size="sm">
                    <DownloadIcon size={15} />
                    <span>Download</span>
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        <RelatedProducts products={related.slice(0, 3)} />
      </Container>
    </section>
  );
}
