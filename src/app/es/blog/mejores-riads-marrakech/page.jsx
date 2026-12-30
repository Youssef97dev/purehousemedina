import React from "react";
import EditorialGuidePost from "@/components/blog/EditorialGuidePost";
import { honeymoonRiadsBlogData } from "@/data/honeymoonRiadsBlogData";
import { getEditorialGuideJsonLd, safeJsonLdReplacer } from "@/lib/jsonLd";

const locale = "es";
const data = honeymoonRiadsBlogData[locale];

export const metadata = {
  title: { absolute: data.metaTitle },
  description: data.metaDescription,
  alternates: {
    canonical: data.canonicalUrl,
    languages: data.alternateUrls,
  },
  openGraph: {
    title: data.metaTitle,
    description: data.metaDescription,
    url: data.canonicalUrl,
    siteName: "Pure House Marrakech",
    locale: "es_ES",
    alternateLocale: ["en_US", "fr_FR"],
    type: "article",
    images: [
      {
        url: `https://purehousemarrakech.com${data.heroImage}`,
        width: 1200,
        height: 630,
        alt: data.heroImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: data.metaTitle,
    description: data.metaDescription,
    images: [`https://purehousemarrakech.com${data.heroImage}`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function Page() {
  const jsonLd = getEditorialGuideJsonLd(data, locale);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLdReplacer(jsonLd) }}
      />
      <EditorialGuidePost data={data} locale={locale} />
    </>
  );
}
