import type { Metadata } from "next";
import { Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import {
  ABOUT_CONTENT,
  ALL_SERVICES,
  BRAND,
  CONTACT_DETAILS,
  FINANCE_SECTION,
  INSURANCE_SECTION,
} from "@/data/content";
import { SelectionProvider } from "@/lib/selection-context";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl), alternates: { canonical: "/" } } : {}),
  title: `${BRAND.name} | Insurance & Financial Advisory`,
  description: ABOUT_CONTENT.overview,
  keywords: [
    BRAND.name,
    INSURANCE_SECTION.heading,
    FINANCE_SECTION.heading,
    ...ALL_SERVICES.map((service) => service.title),
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: BRAND.name,
    title: `${BRAND.name} | Insurance & Financial Advisory`,
    description: ABOUT_CONTENT.overview,
  },
  twitter: {
    card: "summary",
    title: `${BRAND.name} | Insurance & Financial Advisory`,
    description: ABOUT_CONTENT.overview,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const financialServiceSchema = {
  "@context": "https://schema.org",
  "@type": "FinancialService",
  name: BRAND.name,
  description: ABOUT_CONTENT.overview,
  areaServed: {
    "@type": "Country",
    name: "India",
  },
  founder: {
    "@type": "Person",
    name: CONTACT_DETAILS.director,
    jobTitle: "Director",
  },
  telephone: CONTACT_DETAILS.phone,
  email: CONTACT_DETAILS.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jaipur",
    addressRegion: "Rajasthan",
    addressCountry: "IN",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: BRAND.subtitle,
    itemListElement: [
      {
        "@type": "OfferCatalog",
        name: INSURANCE_SECTION.heading,
        itemListElement: INSURANCE_SECTION.services.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.title,
            description: service.overview,
          },
        })),
      },
      {
        "@type": "OfferCatalog",
        name: FINANCE_SECTION.heading,
        itemListElement: FINANCE_SECTION.services.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.title,
            description: service.overview,
          },
        })),
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${plusJakartaSans.variable}`}
    >
      <body className="min-h-screen bg-alabaster font-sans text-charcoal antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(financialServiceSchema),
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:border focus:border-navy focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-navy"
        >
          Skip to main content
        </a>
        <SelectionProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
          <FloatingWhatsApp />
        </SelectionProvider>
      </body>
    </html>
  );
}
