import type { Metadata } from "next";
import Link from "next/link";
import {
  BRAND,
  buildWhatsAppUrl,
  CONTACT_DETAILS,
  DISCLAIMER_CONTENT,
} from "@/data/content";

export const metadata: Metadata = {
  title: `Disclaimer | ${BRAND.name}`,
  description: DISCLAIMER_CONTENT.shortFooter,
};

export default function DisclaimerPage() {
  return (
    <main id="main-content" className="bg-alabaster">
      <section
        aria-labelledby="disclaimer-heading"
        className="mx-auto max-w-[1280px] px-5 py-14 md:px-8 md:py-20"
      >
        <div className="max-w-[72ch]">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.06em] text-navy uppercase underline-offset-4 hover:underline"
          >
            <span aria-hidden="true">&larr;</span>
            <span>Back to Advisory Home</span>
          </Link>

          <div className="mt-8 flex items-center gap-3">
            <span aria-hidden="true" className="h-[1px] w-8 bg-brass" />
            <p className="text-xs font-medium tracking-[0.08em] text-brass-text uppercase">
              Regulatory &amp; Legal Disclosures
            </p>
          </div>

          <h1
            id="disclaimer-heading"
            className="mt-4 font-serif text-4xl leading-[1.15] font-medium tracking-[-0.025em] text-navy md:text-5xl"
          >
            Disclaimer
          </h1>

          <p className="mt-3 font-serif text-lg text-charcoal italic">
            {BRAND.name} &mdash; {CONTACT_DETAILS.address}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="overflow-hidden rounded-lg border border-hairline bg-surface divide-y divide-hairline lg:col-span-8">
            {DISCLAIMER_CONTENT.fullSections.map((section) => (
              <article key={section.indexLabel} className="p-6 sm:p-8">
                <div className="flex items-baseline gap-3">
                  <span className="font-serif text-sm text-brass-text tabular-nums">
                    {section.indexLabel}
                  </span>
                  <h2 className="font-serif text-2xl font-medium tracking-[-0.015em] text-navy">
                    {section.title}
                  </h2>
                </div>
                <p className="mt-3 text-base leading-[1.7] text-charcoal">
                  {section.body}
                </p>
              </article>
            ))}
          </div>

          <aside
            aria-label="Advisory Contact Summary"
            className="h-fit overflow-hidden rounded-lg border border-hairline bg-surface lg:col-span-4"
          >
            <div className="border-b border-hairline px-6 py-4">
              <h2 className="font-sans text-xs font-semibold tracking-[0.08em] text-navy uppercase">
                Advisory Contact
              </h2>
            </div>

            <dl className="divide-y divide-hairline">
              <div className="px-6 py-4">
                <dt className="text-xs font-medium tracking-[0.06em] text-brass-text uppercase">
                  Director
                </dt>
                <dd className="mt-1 text-sm font-medium text-navy">
                  {CONTACT_DETAILS.director}
                </dd>
              </div>

              <div className="px-6 py-4">
                <dt className="text-xs font-medium tracking-[0.06em] text-brass-text uppercase">
                  Phone
                </dt>
                <dd className="mt-1 text-sm font-medium text-navy tabular-nums">
                  <a
                    href={CONTACT_DETAILS.phoneHref}
                    className="underline-offset-4 hover:underline"
                  >
                    {CONTACT_DETAILS.phone}
                  </a>
                </dd>
              </div>

              <div className="px-6 py-4">
                <dt className="text-xs font-medium tracking-[0.06em] text-brass-text uppercase">
                  WhatsApp
                </dt>
                <dd className="mt-1 text-sm font-medium text-navy tabular-nums">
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

              <div className="px-6 py-4">
                <dt className="text-xs font-medium tracking-[0.06em] text-brass-text uppercase">
                  Email
                </dt>
                <dd className="mt-1 text-sm font-medium text-navy">
                  <a
                    href={CONTACT_DETAILS.emailHref}
                    className="break-all underline-offset-4 hover:underline"
                  >
                    {CONTACT_DETAILS.email}
                  </a>
                </dd>
              </div>

              <div className="px-6 py-4">
                <dt className="text-xs font-medium tracking-[0.06em] text-brass-text uppercase">
                  Office Address
                </dt>
                <dd className="mt-1 text-sm font-medium text-navy">
                  {CONTACT_DETAILS.address}
                </dd>
              </div>
            </dl>

            <div className="border-t border-hairline p-6">
              <Link
                href="/#consultation"
                className="inline-flex w-full items-center justify-center rounded-lg border border-navy bg-navy px-5 py-3 text-sm font-medium text-surface transition-colors hover:bg-[#19335c]"
              >
                Request Callback
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
