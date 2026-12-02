import { PRODUCTS } from "@/data/products";
import { Product } from "@/types/product";

export function getPublishedProducts(): Product[] {
  return PRODUCTS.filter((p) => p.published);
}

export function getProductsByCategory(category: "software" | "hardware"): Product[] {
  return getPublishedProducts().filter((p) => p.category === category);
}

export function getProductByCategoryAndSlug(
  category: string,
  slug: string
): Product | undefined {
  if (category !== "software" && category !== "hardware") return undefined;
  return getPublishedProducts().find((p) => p.category === category && p.slug === slug);
}
