import React from "react";
import { Product } from "@/types/product";
import ProductCard from "./ProductCard";

interface RelatedProductsProps {
  products: Product[];
  title?: string;
}

export default function RelatedProducts({
  products,
  title = "Related Products",
}: RelatedProductsProps) {
  if (products.length === 0) return null;

  return (
    <section style={{ marginTop: 64 }}>
      <h2 style={{ marginBottom: 24, fontSize: "1.625rem" }}>{title}</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 24,
        }}
      >
        {products.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </section>
  );
}
