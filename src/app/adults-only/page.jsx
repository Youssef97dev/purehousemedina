import React from "react";
import Loader from "./components/Loader";

export const metadata = {
  title: {
    absolute: "Adults-Only Riad in Marrakech for Couples & Honeymoons | Pure House",
  },
  description:
    "Strictly 18+ child-free sanctuary in the Marrakech Medina. Quiet courtyard plunge pool, candlelit rooftop dinners, private hammam & boutique suites designed for couples.",
  alternates: {
    canonical: "https://purehousemarrakech.com/adults-only/",
    languages: {
      en: "https://purehousemarrakech.com/adults-only/",
      fr: "https://purehousemarrakech.com/fr/adults-only/",
      es: "https://purehousemarrakech.com/es/solo-adultos/",
      "x-default": "https://purehousemarrakech.com/adults-only/",
    },
  },
  openGraph: {
    title: "Adults-Only Riad in Marrakech for Couples & Honeymoons | Pure House",
    description:
      "Strictly 18+ child-free sanctuary in the Marrakech Medina. Quiet courtyard plunge pool, candlelit rooftop dinners, private hammam & boutique suites designed for couples.",
    url: "https://purehousemarrakech.com/adults-only/",
    siteName: "Pure House Marrakech",
    images: [
      {
        url: "https://purehousemarrakech.com/images/traditional-moroccan-riad-experience.webp",
        width: 1200,
        height: 630,
        alt: "Romantic adults-only luxury riad in Marrakech Medina - Pure House",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Adults-Only Riad in Marrakech for Couples & Honeymoons | Pure House",
    description:
      "Strictly 18+ child-free sanctuary in the Marrakech Medina. Quiet courtyard plunge pool, candlelit rooftop dinners, private hammam & boutique suites designed for couples.",
    images: [
      "https://purehousemarrakech.com/images/traditional-moroccan-riad-experience.webp",
    ],
  },
};

const page = () => {
  return <Loader />;
};

export default page;
