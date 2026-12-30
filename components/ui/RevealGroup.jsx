"use client";

import { useEffect, useRef } from "react";

// Keep the original layout and observe each tile independently, including
// rows that wrap differently on small screens.
export function RevealGroup({
  as: Tag = "div",
  selector = ":scope > *",
  children,
  ...props
}) {
  const root = useRef(null);

  useEffect(() => {
    if (
      !window.IntersectionObserver ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    const inset = Math.min(64, Math.round(window.innerHeight * 0.08));
    const observer = new IntersectionObserver(
      (entries) => {
        let order = 0;
        for (const { target, isIntersecting, boundingClientRect } of entries) {
          if (!isIntersecting && boundingClientRect.top > 0) {
            target.dataset.scroll = "waiting";
            continue;
          }

          observer.unobserve(target);
          // Don't animate content already in view on load or scroll restoration.
          if (isIntersecting && target.dataset.scroll === "waiting") {
            target.style.setProperty(
              "--stagger",
              Math.min(order++, 3) * 75 + "ms",
            );
            target.dataset.scroll = "enter";
          } else {
            target.dataset.scroll = "seen";
          }
        }
      },
      { rootMargin: `0px 0px -${inset}px 0px` },
    );

    for (const item of root.current.querySelectorAll(selector)) {
      if (!item.dataset.scroll || item.dataset.scroll === "waiting") {
        observer.observe(item);
      }
    }
    return () => observer.disconnect();
  }, [children, selector]);

  function finish({ target, animationName }) {
    if (
      animationName.startsWith("scroll-") &&
      target.dataset.scroll === "enter"
    ) {
      target.dataset.scroll = "seen";
      target.style.removeProperty("--stagger");
    }
  }

  return (
    <Tag ref={root} onAnimationEnd={finish} {...props}>
      {children}
    </Tag>
  );
}
