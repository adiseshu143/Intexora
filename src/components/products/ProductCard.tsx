import React from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./ProductCard.module.scss";
import { Product } from "@/types/product";
import Button from "@/components/ui/Button";
import { ArrowUpRightIcon } from "@/components/ui/Icons";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const detailHref = `/products/${product.category}/${product.slug}`;
  const imageSrc = product.images[0] || "/images/hardware/hardware-overview.png";

  return (
    <article className={styles.card}>
      <Link href={detailHref} className={styles.imageWrap}>
        <Image
          src={imageSrc}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className={styles.image}
        />
      </Link>

      <div className={styles.body}>
        <div>
          {product.modelNumber && <p className={styles.modelTag}>{product.modelNumber}</p>}
          <h3 className={styles.title}>
            <Link href={detailHref}>{product.name}</Link>
          </h3>
          <p className={styles.desc}>{product.shortDescription}</p>
        </div>

        <div className={styles.actions}>
          <Button href={detailHref} size="sm" variant="primary">
            <span>View Specifications</span>
            <ArrowUpRightIcon size={15} />
          </Button>
          <Button
            href={`/request-quote?category=${product.category}&solution=${product.solutionId}`}
            size="sm"
            variant="outline"
          >
            Request Quote
          </Button>
        </div>
      </div>
    </article>
  );
}
