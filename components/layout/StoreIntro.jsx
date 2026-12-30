"use client";

import { useState } from "react";
import { BrandMark } from "./BrandMark";
import styles from "./StoreIntro.module.css";

export function StoreIntro() {
  const [finished, setFinished] = useState(false);
  if (finished) return null;

  return (
    <button
      type="button"
      aria-label="Skip Roamline introduction"
      className={styles.intro}
      onClick={() => setFinished(true)}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) setFinished(true);
      }}
    >
      <svg
        aria-hidden="true"
        className={styles.terrain}
        viewBox="0 0 1200 400"
        preserveAspectRatio="none"
        fill="none"
        stroke="currentColor"
      >
        <defs>
          <path
            id="roam-ridge"
            d="M-50 72C90 36 96 156 238 150S402 278 551 240 694 155 822 161 1000 2 1260 25"
          />
        </defs>
        {Array.from({ length: 19 }, (_, i) => (
          <use key={i} href="#roam-ridge" y={i * 21} />
        ))}
      </svg>
      <span className={styles.lockup} aria-hidden="true">
        <BrandMark />
        <span className={styles.word}>ROAMLINE</span>
      </span>
    </button>
  );
}
