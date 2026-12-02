import React from "react";
import type { Metadata } from "next";
import styles from "@/styles/InnerPage.module.scss";
import PageBanner from "@/components/layout/PageBanner";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import ProductCatalogClient from "@/components/products/ProductCatalogClient";
import { getPublishedProducts } from "@/lib/products";
import { buildPageMetadata } from "@/lib/seo";
import { ArrowUpRightIcon } from "@/components/ui/Icons";

export function generateMetadata(): Metadata {
  const products = getPublishedProducts();
  return buildPageMetadata({
    title: "Product Catalogue",
    description:
      "Intexora Global product catalog architecture for company-verified software and hardware products.",
    path: "/products",
    noIndex: products.length === 0,
  });
}

export default function ProductsPage() {
  const products = getPublishedProducts();

  return (
    <>
      <PageBanner
        title="Software & Hardware Products"
        description="Scalable product catalog ready for verified Intexora Global software and hardware products."
        actions={
          <>
            <Button href="/solutions" variant="primary">
              <span>Explore Our Solutions</span>
              <ArrowUpRightIcon size={16} />
            </Button>
            <Button href="/request-quote" variant="outline">
              Request Product Information
            </Button>
          </>
        }
      />

      <section className={styles.section}>
        <Container>
          {products.length > 0 ? (
            <ProductCatalogClient products={products} showCategoryFilter />
          ) : (
            <div className={styles.panel}>
              <h2 className={styles.blockTitle}>Individual Product Listings Pending Verification</h2>
              <p style={{ marginBottom: 20 }}>
                No individual commercial SKUs are published yet. As soon as Intexora Global
                finalizes individual software or hardware products, adding entries to{" "}
                <code>src/data/products.ts</code> automatically activates category listings and
                specification pages here.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                <Button href="/solutions/software" variant="primary" size="sm">
                  Software &amp; Digital Solutions
                </Button>
                <Button href="/solutions/hardware" variant="outlineOrange" size="sm">
                  Hardware &amp; Engineering Solutions
                </Button>
              </div>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
