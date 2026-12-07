import React from "react";
import BlogIndexPage from "@/components/blog/BlogIndexPage";
import { blogIndexData } from "@/data/blogIndexData";
import { getBlogIndexJsonLd, safeJsonLdReplacer } from "@/lib/jsonLd";

const locale = "en";
const data = blogIndexData[locale];

export const metadata = {
  title: { absolute: data.metaTitle },
  description: data.metaDescription,
  alternates: {
    canonical: data.canonicalUrl,
    languages: data.alternateUrls,
  },
  openGraph: {
    title: `${data.h1} | Pure House Marrakech`,
    description: data.metaDescription,
    url: data.canonicalUrl,
    siteName: "Pure House Marrakech",
    locale: "en_US",
    alternateLocale: ["fr_FR", "es_ES"],
    type: "website",
    images: [
      {
        url: "https://purehousemarrakech.com/images/pure-house-marrakech-luxury-riad-courtyard.webp",
        width: 1200,
        height: 630,
        alt: "Pure House Marrakech Riad Medina Journal and Travel Guides",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${data.h1} | Pure House Marrakech`,
    description: data.metaDescription,
    images: [
      "https://purehousemarrakech.com/images/pure-house-marrakech-luxury-riad-courtyard.webp",
    ],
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
  const jsonLd = getBlogIndexJsonLd(locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLdReplacer(jsonLd),
        }}
      />
      <BlogIndexPage
        data={data}
        locale={locale}
        allLocalesData={blogIndexData}
      />
    </>
  );
}
