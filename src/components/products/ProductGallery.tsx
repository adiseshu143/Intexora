"use client";

import React, { useState } from "react";
import Image from "next/image";
import styles from "./ProductGallery.module.scss";
import { cn } from "@/lib/utilities";

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

export default function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const safeImages = images.length > 0 ? images : ["/images/software/software-overview.png"];
  const activeSrc = safeImages[selectedIndex] || safeImages[0];

  return (
    <div className={styles.gallery}>
      <div className={styles.mainFrame}>
        <Image
          src={activeSrc}
          alt={`${productName} view ${selectedIndex + 1}`}
          fill
          sizes="(max-width: 900px) 100vw, 50vw"
          className={styles.mainImage}
          priority
        />
      </div>

      {safeImages.length > 1 && (
        <div className={styles.thumbs}>
          {safeImages.map((src, index) => (
            <button
              key={`${src}-${index}`}
              type="button"
              onClick={() => setSelectedIndex(index)}
              aria-label={`View image ${index + 1} of ${productName}`}
              className={cn(styles.thumbBtn, selectedIndex === index && styles.thumbActive)}
            >
              <Image
                src={src}
                alt={`${productName} thumbnail ${index + 1}`}
                fill
                sizes="96px"
                className={styles.thumbImage}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
