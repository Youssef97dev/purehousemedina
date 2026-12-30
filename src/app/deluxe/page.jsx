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
    absolute: "Deluxe King Rooms in Marrakech Medina (From €280) | Pure House",
  },
  description:
    "Spacious Deluxe Rooms in our adults-only Marrakech Medina riad. Plush king bed, artisanal tadelakt walk-in shower, quiet AC & complimentary breakfast. Reserve direct.",
  alternates: {
    canonical: "https://purehousemarrakech.com/deluxe/",
    languages: {
      en: "https://purehousemarrakech.com/deluxe/",
      fr: "https://purehousemarrakech.com/fr/deluxe/",
      es: "https://purehousemarrakech.com/es/deluxe/",
      "x-default": "https://purehousemarrakech.com/deluxe/",
    },
  },
  openGraph: {
    title: "Deluxe King Rooms in Marrakech Medina (From €280) | Pure House",
    description:
      "Spacious Deluxe Rooms in our adults-only Marrakech Medina riad. Plush king bed, artisanal tadelakt walk-in shower, quiet AC & complimentary breakfast.",
    url: "https://purehousemarrakech.com/deluxe/",
    siteName: "Pure House Marrakech",
    images: [
      {
        url: "https://purehousemarrakech.com/images/luxury-deluxe-room-boutique-hotel-marrakech.webp",
        width: 1200,
        height: 630,
        alt: "Spacious luxury deluxe room featuring a plush king bed and traditional tadelakt finishes at the exclusive Pure House boutique hotel.",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Deluxe Rooms | Luxury Boutique Riad in Marrakech | Pure House Medina",
    description:
      "Relax in our Deluxe Rooms at Pure House. Enjoy king-size beds, traditional tadelakt bathrooms, and romantic Moroccan decor in the Medina.",
    images: [
      "https://purehousemarrakech.com/images/luxury-deluxe-room-boutique-hotel-marrakech.webp",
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
    url: "https://purehousemarrakech.com/deluxe/",
    name: "Deluxe Room — Pure House Marrakech",
    description:
      "Spacious Deluxe Rooms featuring king-size beds, traditional Moroccan tadelakt bathrooms, air conditioning, and romantic boutique decor.",
    bedType: "King",
    numberOfBeds: 1,
    maxOccupancy: 2,
    priceEur: 280,
    image: "/images/luxury-deluxe-room-boutique-hotel-marrakech.webp",
    amenities: [
      "King size bed",
      "Private bathroom with walk-in shower",
      "Free Wi-Fi",
      "Individually controlled air conditioning",
      "In-room safe",
    ],
    homeName: "Home",
    homeUrl: "https://purehousemarrakech.com/",
    roomCrumbName: "Deluxe Rooms",
  });
  return (
    <div className="relative flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLdReplacer(jsonLd),
        }}
      />
      <Navbar en_path="/deluxe/" path="/fr/deluxe/" second_path="/es/deluxe/" change={true} />
      <Intro />
      <RoomBookingCTA
        roomName="Deluxe Room"
        fromPrice="From €280"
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
          <Link href="/suites/" className="underline underline-offset-4 hover:text-riad_secondary transition-colors">
            Luxury Honeymoon Suites
          </Link>
          <Link href="/standard/" className="underline underline-offset-4 hover:text-riad_secondary transition-colors">
            Standard Patio Rooms
          </Link>
          <Link href="/blog/where-to-stay-in-marrakech-medina/" className="underline underline-offset-4 hover:text-riad_secondary transition-colors">
            Marrakech Medina Guide
          </Link>
        </div>
      </section>
      <Footer en_path="/deluxe/" path="/fr/deluxe/" second_path="/es/deluxe/" />
    </div>
  );
};

export default page;
