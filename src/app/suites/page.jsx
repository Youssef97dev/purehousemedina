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
    absolute: "Luxury King Suites for Couples in Marrakech (From €330) | Pure House",
  },
  description:
    "Our largest adults-only suites in Marrakech Medina, ideal for honeymoons and anniversaries. King bed, private lounge, tadelakt bath, Smart TV & direct-booking perks.",
  alternates: {
    canonical: "https://purehousemarrakech.com/suites/",
    languages: {
      en: "https://purehousemarrakech.com/suites/",
      fr: "https://purehousemarrakech.com/fr/suites/",
      es: "https://purehousemarrakech.com/es/suites/",
      "x-default": "https://purehousemarrakech.com/suites/",
    },
  },
  openGraph: {
    title: "Luxury King Suites for Couples in Marrakech (From €330) | Pure House",
    description:
      "Our largest adults-only suites in Marrakech Medina, ideal for honeymoons and anniversaries. King bed, private lounge, tadelakt bath & Smart TV.",
    url: "https://purehousemarrakech.com/suites/",
    siteName: "Pure House Marrakech",
    images: [
      {
        url: "https://purehousemarrakech.com/images/king-suite-honeymoon-riad-marrakech-pure-house.webp",
        width: 1200,
        height: 630,
        alt: "Opulent king suite offering ultimate luxury, premium amenities, and a romantic atmosphere perfect for honeymooners at Pure House Marrakech.",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Royal King Bed Suite | Luxury Honeymoon Riad in Marrakech | Pure House Medina",
    description:
      "Experience ultimate luxury in our premier King Suites. Spacious layouts, premium amenities, and romantic decor in the Marrakech Medina.",
    images: [
      "https://purehousemarrakech.com/images/king-suite-honeymoon-riad-marrakech-pure-house.webp",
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
    url: "https://purehousemarrakech.com/suites/",
    name: "Luxury King Suite — Pure House Marrakech",
    description:
      "Premier adults-only King Suites in Marrakech Medina featuring spacious layouts, private lounge area, Smart TV, and handcrafted Moroccan finishes.",
    bedType: "King",
    numberOfBeds: 1,
    maxOccupancy: 2,
    priceEur: 330,
    image: "/images/king-suite-honeymoon-riad-marrakech-pure-house.webp",
    amenities: [
      "King size bed",
      "Spacious lounge area",
      "Premium luxury bath amenities",
      "Smart TV with streaming",
      "Free Wi-Fi",
      "Individually controlled air conditioning",
    ],
    homeName: "Home",
    homeUrl: "https://purehousemarrakech.com/",
    roomCrumbName: "Luxury Suites",
  });
  return (
    <div className="relative flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLdReplacer(jsonLd),
        }}
      />
      <Navbar en_path="/suites/" path="/fr/suites/" second_path="/es/suites/" change={true} />
      <Intro />
      <RoomBookingCTA
        roomName="Suite"
        fromPrice="From €330"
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
          <Link href="/standard/" className="underline underline-offset-4 hover:text-riad_secondary transition-colors">
            Standard Patio Rooms
          </Link>
          <Link href="/blog/where-to-stay-in-marrakech-medina/" className="underline underline-offset-4 hover:text-riad_secondary transition-colors">
            Marrakech Medina Guide
          </Link>
        </div>
      </section>
      <Footer en_path="/suites/" path="/fr/suites/" second_path="/es/suites/" />
    </div>
  );
};

export default page;
