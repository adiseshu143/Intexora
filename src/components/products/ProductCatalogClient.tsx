"use client";

import React, { useMemo, useState } from "react";
import styles from "./ProductCatalogClient.module.scss";
import { Product } from "@/types/product";
import ProductCard from "./ProductCard";
import { SearchIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utilities";

interface ProductCatalogClientProps {
  products: Product[];
  showCategoryFilter?: boolean;
}

export default function ProductCatalogClient({
  products,
  showCategoryFilter = true,
}: ProductCatalogClientProps) {
  const [categoryFilter, setCategoryFilter] = useState<"all" | "software" | "hardware">("all");
  const [query, setQuery] = useState<string>("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((item) => {
      if (categoryFilter !== "all" && item.category !== categoryFilter) return false;
      if (!q) return true;
      const haystack = `${item.name} ${item.shortDescription} ${item.modelNumber ?? ""}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [products, categoryFilter, query]);

  return (
    <div>
      <div className={styles.controls}>
        <div className={styles.tabs}>
          {showCategoryFilter && (
            <>
              <button
                type="button"
                className={cn(styles.tab, categoryFilter === "all" && styles.tabActive)}
                onClick={() => setCategoryFilter("all")}
              >
                All Products
              </button>
              <button
                type="button"
                className={cn(styles.tab, categoryFilter === "software" && styles.tabActive)}
                onClick={() => setCategoryFilter("software")}
              >
                Software
              </button>
              <button
                type="button"
                className={cn(styles.tab, categoryFilter === "hardware" && styles.tabActive)}
                onClick={() => setCategoryFilter("hardware")}
              >
                Hardware
              </button>
            </>
          )}
        </div>

        <div className={styles.searchWrap}>
          <SearchIcon size={16} className={styles.searchIcon} />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products or model..."
            aria-label="Search products"
            className={styles.searchInput}
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className={styles.empty}>
          <h3 className={styles.emptyTitle}>No Published Individual Products Yet</h3>
          <p>
            Company-verified products will appear here automatically when added to{" "}
            <code>src/data/products.ts</code>. Explore our core Software and Hardware Solutions in
            the meantime.
          </p>
        </div>
      ) : (
        <div className={styles.grid}>
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
