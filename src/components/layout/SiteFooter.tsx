import Link from "next/link";
import {
  ABOUT_CONTENT,
  BRAND,
  buildWhatsAppUrl,
  CONTACT_DETAILS,
  DISCLAIMER_CONTENT,
} from "@/data/content";

export function SiteFooter() {
  return (
    <footer className="bg-navy text-alabaster">
      <div className="mx-auto max-w-[1280px] px-5 pt-14 pb-20 md:px-8 md:pt-16 md:pb-24">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-[1px] w-7 bg-brass" />
              <span className="text-[11px] font-medium tracking-[0.08em] text-[#E2DFD7] uppercase">
                Advisory Overview
              </span>
            </div>
            <p className="mt-4 font-serif text-2xl font-medium tracking-[-0.02em] text-surface">
              {BRAND.name}
            </p>
            <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-[#E2DFD7]">
              {ABOUT_CONTENT.overview}
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-sans text-xs font-semibold tracking-[0.08em] text-[#E2DFD7] uppercase">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/#about"
                  className="text-alabaster transition-colors hover:text-surface hover:underline"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/#services"
                  className="text-alabaster transition-colors hover:text-surface hover:underline"
                >
                  Insurance &amp; Finance Services
                </Link>
              </li>
              <li>
                <Link
                  href="/#emi-estimator"
                  className="text-alabaster transition-colors hover:text-surface hover:underline"
                >
                  Loan EMI Estimator
                </Link>
              </li>
              <li>
                <Link
                  href="/#auto-brands"
                  className="text-alabaster transition-colors hover:text-surface hover:underline"
                >
                  Automotive Brands
                </Link>
              </li>
              <li>
                <Link
                  href="/#partners"
                  className="text-alabaster transition-colors hover:text-surface hover:underline"
                >
                  Banking &amp; NBFC Partners
                </Link>
              </li>
              <li>
                <Link
                  href="/#consultation"
                  className="text-alabaster transition-colors hover:text-surface hover:underline"
                >
                  Request Callback
                </Link>
              </li>
              <li>
                <Link
                  href="/disclaimer"
                  className="text-alabaster transition-colors hover:text-surface hover:underline"
                >
                  Full Disclaimer
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-sans text-xs font-semibold tracking-[0.08em] text-[#E2DFD7] uppercase">
              Contact &amp; Office
            </h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-xs text-[#E2DFD7]">Director</dt>
                <dd className="mt-0.5 text-surface">
                  {CONTACT_DETAILS.director}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#E2DFD7]">Phone</dt>
                <dd className="mt-0.5 text-surface tabular-nums">
                  <a
                    href={CONTACT_DETAILS.phoneHref}
                    className="underline-offset-4 hover:underline"
                  >
                    {CONTACT_DETAILS.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#E2DFD7]">WhatsApp</dt>
                <dd className="mt-0.5 text-surface tabular-nums">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline-offset-4 hover:underline"
                  >
                    {CONTACT_DETAILS.whatsapp}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#E2DFD7]">Email</dt>
                <dd className="mt-0.5 text-surface">
                  <a
                    href={CONTACT_DETAILS.emailHref}
                    className="break-all underline-offset-4 hover:underline"
                  >
                    {CONTACT_DETAILS.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#E2DFD7]">Office Address</dt>
                <dd className="mt-0.5 leading-relaxed text-surface">
                  {CONTACT_DETAILS.address}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-12 border-t border-surface/15 pt-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-8">
            <div className="space-y-2">
              <p className="max-w-[85ch] text-xs leading-relaxed text-[#E2DFD7]">
                {DISCLAIMER_CONTENT.shortFooter}
              </p>
              <p className="text-xs">
                <Link
                  href="/disclaimer"
                  className="font-medium text-surface underline underline-offset-4 hover:text-alabaster"
                >
                  Read Full Regulatory &amp; Advisory Disclaimer
                </Link>
              </p>
            </div>
            <p className="shrink-0 text-xs text-[#E2DFD7] tabular-nums">
              &copy; 2026 {BRAND.name}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
