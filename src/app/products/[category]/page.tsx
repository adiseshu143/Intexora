import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import styles from "@/styles/InnerPage.module.scss";
import PageBanner from "@/components/layout/PageBanner";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import ProductCatalogClient from "@/components/products/ProductCatalogClient";
import { getProductsByCategory } from "@/lib/products";
import { buildPageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ category: "software" }, { category: "hardware" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  if (category !== "software" && category !== "hardware") {
    return { title: "Category Not Found" };
  }
  const products = getProductsByCategory(category);
  const label = category === "software" ? "Software Products" : "Hardware Products";
  return buildPageMetadata({
    title: label,
    description: `Browse verified ${label.toLowerCase()} by Intexora Global.`,
    path: `/products/${category}`,
    noIndex: products.length === 0,
  });
}

export default async function ProductCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  if (category !== "software" && category !== "hardware") {
    notFound();
  }

  const products = getProductsByCategory(category);
  const label = category === "software" ? "Software Products" : "Hardware Products";
  const solutionHref = category === "software" ? "/solutions/software" : "/solutions/hardware";

  return (
    <>
      <PageBanner
        title={label}
        description={`Verified ${label.toLowerCase()} aligned with Intexora Global's ${category} engineering capabilities.`}
      />

      <section className={styles.section}>
        <Container>
          {products.length > 0 ? (
            <ProductCatalogClient products={products} showCategoryFilter={false} />
          ) : (
            <div className={styles.panel}>
              <h2 className={styles.blockTitle}>No Published {label} Yet</h2>
              <p style={{ marginBottom: 20 }}>
                Verified individual {category} products will appear here once supplied in{" "}
                <code>src/data/products.ts</code>. Explore our core {category} capabilities in the
                meantime.
              </p>
              <Button href={solutionHref} variant="primary" size="sm">
                Explore {category === "software" ? "Software" : "Hardware"} Solutions
              </Button>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
