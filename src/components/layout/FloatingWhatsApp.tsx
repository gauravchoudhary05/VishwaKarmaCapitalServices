"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CONTACT_DETAILS } from "@/data/content";

export function FloatingWhatsApp() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("about");
    if (!hero) {
      const rafId = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(rafId);
    }

    function updateVisibility() {
      if (!hero) {
        return;
      }
      const rect = hero.getBoundingClientRect();
      setVisible(rect.bottom <= window.innerHeight - 96);
    }

    const observer = new IntersectionObserver(updateVisibility, {
      threshold: [0, 0.25, 0.5, 0.75, 1],
    });

    observer.observe(hero);
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility, { passive: true });
    const rafId = requestAnimationFrame(updateVisibility);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, [pathname]);

  return (
    <a
      href={CONTACT_DETAILS.whatsappHrefBase}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp (${CONTACT_DETAILS.whatsapp})`}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={`fixed right-4 bottom-4 z-30 inline-flex items-center justify-center rounded-full transition-all duration-200 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass sm:right-6 sm:bottom-6 ${
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-2 opacity-0"
      }`}
    >
      <Image
        src="/whatsapp-logo.png"
        alt=""
        width={56}
        height={56}
        priority
        className="h-12 w-12 object-contain sm:h-14 sm:w-14"
      />
    </a>
  );
}
