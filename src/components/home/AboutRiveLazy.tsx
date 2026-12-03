"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import styles from "./AboutRiveAnimation.module.scss";

const AboutRiveAnimation = dynamic(() => import("./AboutRiveAnimation"), {
  ssr: false,
  loading: () => <div className={styles.wrapper} aria-hidden="true" />,
});

export default function AboutRiveLazy() {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || shouldLoad) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "260px 0px" }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, [shouldLoad]);

  return (
    <div ref={hostRef} className={styles.wrapper}>
      {shouldLoad ? <AboutRiveAnimation /> : null}
    </div>
  );
}
