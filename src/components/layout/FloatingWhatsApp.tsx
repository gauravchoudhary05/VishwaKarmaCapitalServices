import Image from "next/image";
import { CONTACT_DETAILS } from "@/data/content";

export function FloatingWhatsApp() {
  return (
    <a
      href={CONTACT_DETAILS.whatsappHrefBase}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp (${CONTACT_DETAILS.whatsapp})`}
      className="fixed right-4 bottom-4 z-30 inline-flex items-center justify-center rounded-full transition-transform duration-150 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass sm:right-6 sm:bottom-6"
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
