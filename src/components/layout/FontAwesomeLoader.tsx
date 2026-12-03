"use client";

import React, { useEffect, useRef, useState } from "react";

const FONT_AWESOME_HREF =
  "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.3.1/css/all.css";
const FONT_AWESOME_INTEGRITY =
  "sha512-x9WwyMYBnlXMNQ6kQ/Lyzu1NqIhLQKL5Oq6xByfXuRj7s9CskyCbLv/1IjqzJmXwFXWr0ov6jBV7Qbc0hh9nHg==";

export default function FontAwesomeLoader() {
  const linkRef = useRef<HTMLLinkElement | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const link = linkRef.current;
    if (!link) return;
    if (link.sheet) {
      setLoaded(true);
    }
  }, []);

  return (
    <>
      <link
        ref={linkRef}
        rel="stylesheet"
        href={FONT_AWESOME_HREF}
        integrity={FONT_AWESOME_INTEGRITY}
        crossOrigin="anonymous"
        referrerPolicy="no-referrer"
        media={loaded ? "all" : "print"}
        onLoad={() => setLoaded(true)}
      />
      <noscript>
        <link
          rel="stylesheet"
          href={FONT_AWESOME_HREF}
          integrity={FONT_AWESOME_INTEGRITY}
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </noscript>
    </>
  );
}
