import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Intro from "./components/Intro";
import Ameneties from "./components/Ameneties";
import RoomBookingCTA from "@/components/RoomBookingCTA";
import WhyBookDirect from "@/components/WhyBookDirect";
import { getRoomJsonLd, safeJsonLdReplacer } from "@/lib/jsonLd";

export const metadata = {
  title: {
    absolute: "Standard Patio Rooms in Marrakech Medina (From €230) | Pure House",
  },
  description:
    "Intimate adults-only Standard Rooms opening onto our tranquil Medina courtyard. Queen bed, private tadelakt bathroom, AC, daily breakfast included. Book direct for best rate.",
  alternates: {
    canonical: "https://purehousemarrakech.com/standard/",
    languages: {
      en: "https://purehousemarrakech.com/standard/",
      fr: "https://purehousemarrakech.com/fr/standard/",
      es: "https://purehousemarrakech.com/es/estandar/",
      "x-default": "https://purehousemarrakech.com/standard/",
    },
  },
  openGraph: {
    title: "Standard Patio Rooms in Marrakech Medina (From €230) | Pure House",
    description:
      "Intimate adults-only Standard Rooms opening onto our tranquil Medina courtyard. Queen bed, private tadelakt bathroom, AC & daily breakfast included.",
    url: "https://purehousemarrakech.com/standard/",
    siteName: "Pure House Marrakech",
    images: [
      {
        url: "https://purehousemarrakech.com/images/standard-room-authentic-riad-marrakech-medina.webp", //
        width: 1200,
        height: 630,
        alt: "Elegant and cozy standard room featuring authentic Moroccan decor at Pure House, a quiet adults-only riad in the Marrakech Medina.",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Standard Rooms | Authentic Boutique Riad in Marrakech | Pure House Medina",
    description:
      "Experience the soul of Morocco in our Standard Rooms at Pure House. Elegant, quiet, and perfectly located in the Marrakech Medina.",
    images: [
      "https://purehousemarrakech.com/images/standard-room-authentic-riad-marrakech-medina.webp",
    ],
  },
};
const benefits = [
  {
    title: "Airport transfer service",
    description: "Enjoy airport transfer and personal escort to the riad.",
  },
  {
    title: "Late Checkout",
    description: "Enjoy a later departure time, subject to availability.",
  },
  {
    title: "Secure Payment",
    description:
      "Your payment is processed securely through our booking system.",
  },
  {
    title: "Instant Confirmation",
    description: "Receive your booking confirmation directly by email.",
  },
  {
    title: "Personal Assistance",
    description:
      "Speak directly with Sara and our team before and during your stay.",
  },
  {
    title: "WhatsApp Assistance",
    description: "Have a question? Contact our team directly on WhatsApp.",
  },
];

const page = () => {
  const jsonLd = getRoomJsonLd({
    url: "https://purehousemarrakech.com/standard/",
    name: "Standard Patio Room — Pure House Marrakech",
    description:
      "Intimate adults-only Standard Rooms opening onto our tranquil Medina courtyard with private bathroom, air conditioning, and daily breakfast.",
    bedType: "Queen",
    numberOfBeds: 1,
    maxOccupancy: 2,
    priceEur: 230,
    image: "/images/standard-room-authentic-riad-marrakech-medina.webp",
    homeName: "Home",
    homeUrl: "https://purehousemarrakech.com/",
    roomCrumbName: "Standard Rooms",
  });
  return (
    <div className="relative flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLdReplacer(jsonLd),
        }}
      />
      <Navbar en_path="/standard/" path="/fr/standard/" second_path="/es/estandar/" change={true} />
      <Intro />
      <RoomBookingCTA
        roomName="Standard Room"
        fromPrice="From €230"
        text="Check your dates for the best available rate."
        btn="Check Availability"
        night="night"
      />
      <WhyBookDirect
        title="Book Direct"
        subtitle="Why book direct with us"
        text="Enjoy a more personal experience when you book directly with
                  Pure House Marrakech."
        benefits={benefits}
      />
      <Ameneties />
      <section className="border-t border-riad_secondary/25 bg-[#F9F8F6] px-6 py-8">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-light text-riad_primary">
          <span className="uppercase tracking-[0.2em] text-riad_secondary">Explore more:</span>
          <Link href="/adults-only/" className="underline underline-offset-4 hover:text-riad_secondary transition-colors">
            Adults-Only &amp; Honeymoon Retreat (18+)
          </Link>
          <Link href="/deluxe/" className="underline underline-offset-4 hover:text-riad_secondary transition-colors">
            Deluxe King Rooms
          </Link>
          <Link href="/suites/" className="underline underline-offset-4 hover:text-riad_secondary transition-colors">
            Luxury Honeymoon Suites
          </Link>
          <Link href="/blog/where-to-stay-in-marrakech-medina/" className="underline underline-offset-4 hover:text-riad_secondary transition-colors">
            Marrakech Medina Guide
          </Link>
        </div>
      </section>
      <Footer en_path="/standard/" path="/fr/standard/" second_path="/es/estandar/" />
    </div>
  );
};

export default page;
