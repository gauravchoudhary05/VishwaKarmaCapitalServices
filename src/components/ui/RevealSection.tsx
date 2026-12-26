"use client";

import { useEffect, useRef, useState } from "react";

export function RevealSection({
  children,
  className = "",
}: Readonly<{
  children: React.ReactNode;
  className?: string;
}>) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) {
      return;
    }

    let revealed = false;
    let observer: IntersectionObserver | null = null;

    function revealIfNearViewport() {
      if (revealed || !node) {
        return;
      }
      const rect = node.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 400) {
        revealed = true;
        setVisible(true);
        observer?.disconnect();
        window.removeEventListener("scroll", revealIfNearViewport);
      }
    }

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (
            entry.isIntersecting ||
            entry.boundingClientRect.top <= window.innerHeight + 400
          ) {
            revealed = true;
            setVisible(true);
            observer?.disconnect();
            window.removeEventListener("scroll", revealIfNearViewport);
            break;
          }
        }
      },
      {
        threshold: 0,
        rootMargin: "0px 0px 400px 0px",
      },
    );

    observer.observe(node);
    window.addEventListener("scroll", revealIfNearViewport, { passive: true });
    const rafId = requestAnimationFrame(revealIfNearViewport);

    return () => {
      cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener("scroll", revealIfNearViewport);
    };
  }, []);

  return (
    <div
      ref={ref}
      data-visible={visible ? "true" : "false"}
      className={`reveal-section ${className}`}
    >
      {children}
    </div>
  );
}
