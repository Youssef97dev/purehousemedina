import React from "react";
import Image from "next/image";
import Link from "next/link";

const QUICK_FACTS = [
  { label: "Age Policy", value: "Strictly 18+ adults-only (child-free sanctuary)" },
  { label: "Ideal For", value: "Honeymoons, anniversaries, couples & quiet solo stays" },
  { label: "Medina Location", value: "16 Derb Abou El Fdail · 500 m (5 min walk) to Jemaa el-Fna" },
  { label: "Direct Rates", value: "From €230 / night · Daily vegetarian breakfast included" },
  { label: "Pool & Wellness", value: "Sunlit courtyard plunge pool, rooftop terrace & private hammam" },
  { label: "Check-in & Arrival", value: "Check-in 15:00 · Check-out 12:00 · Private RAK airport transfer on request" },
];

const ROOM_TIERS = [
  {
    name: "Standard Patio Rooms",
    price: "From €230 / night",
    href: "/standard/",
    image: "/images/standard-room-authentic-riad-marrakech-medina.webp",
    alt: "Intimate Standard Patio Room for couples at Pure House Marrakech",
    summary: "Cozy Medina sanctuary opening onto the tranquil courtyard, with queen bed, tadelakt bath, AC & daily breakfast.",
  },
  {
    name: "Deluxe King Rooms",
    price: "From €280 / night",
    href: "/deluxe/",
    image: "/images/luxury-deluxe-room-boutique-hotel-marrakech.webp",
    alt: "Spacious Deluxe King Room with traditional tadelakt finishes at Pure House Marrakech",
    summary: "Generous layout featuring a plush king bed, artisanal walk-in shower, quiet climate control & refined Moroccan craft.",
  },
  {
    name: "Luxury Honeymoon Suites",
    price: "From €330 / night",
    href: "/suites/",
    image: "/images/king-suite-honeymoon-riad-marrakech-pure-house.webp",
    alt: "Romantic Luxury King Suite for honeymoons at Pure House Marrakech",
    summary: "Our largest suites with a private lounge area, king bed, luxury bath amenities & elevated privacy for honeymoons.",
  },
];

const COUPLES_FAQ = [
  {
    question: "What is the minimum guest age at Pure House Marrakech?",
    answer:
      "Pure House Marrakech is strictly adults-only (18+). This policy preserves a calm, restorative atmosphere around the courtyard plunge pool, rooftop terrace, and dining spaces throughout the day.",
  },
  {
    question: "Why is Pure House Marrakech ideal for honeymoons and romantic stays?",
    answer:
      "Couples choose Pure House for its quiet residential Medina lane, child-free serenity, private traditional hammam and argan oil treatments, candlelit Moroccan-Mediterranean rooftop dinners, and attentive English, French, and Spanish-speaking hosts.",
  },
  {
    question: "Does the riad have a pool and a private hammam?",
    answer:
      "Yes. Pure House features an intimate sunlit plunge pool in the central courtyard, a spacious rooftop solarium terrace with bar service, and a private on-site Moroccan hammam offering black soap exfoliation and organic argan oil massages.",
  },
  {
    question: "How far is Pure House from Jemaa el-Fna and major landmarks?",
    answer:
      "We are located at 16 Derb Abou El Fdail in the historic Medina—an easy 5-minute walk (500 meters) from Jemaa el-Fna, and under 1 km on foot from the Koutoubia Mosque and Bahia Palace.",
  },
  {
    question: "What is included when booking directly with Pure House?",
    answer:
      "Direct reservations start from €230 per night with our best available rate, complimentary daily vegetarian continental breakfast, direct WhatsApp access to Sara and our concierge team, and optional private airport transfers with escorted Medina arrival.",
  },
];

const Experience = () => {
  return (
    <>
      <section className="py-12 bg-[#F9F8F6] px-6 md:px-12">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-[31px] leading-[34px] mb-14 text-riad_primary font-light">
            A Tailored Experience for Couples &amp; Honeymoons
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
            {/* Pillar 1 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 border border-stone-300 rounded-full flex items-center justify-center mb-6">
                <span className="text-stone-500 text-xl" aria-hidden="true">🌿</span>
              </div>
              <h3 className="text-xl font-serif mb-4 text-riad_primary">
                Serene Courtyard &amp; Pool
              </h3>
              <p className="text-stone-600 font-light leading-relaxed text-[14px]">
                Enjoy a peaceful afternoon by the sunlit courtyard plunge pool.
                No splashing, no noise—just the calm atmosphere ideal for
                reading, relaxing, or unhurried conversation.
              </p>
            </div>

            {/* Pillar 2 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 border border-stone-300 rounded-full flex items-center justify-center mb-6">
                <span className="text-stone-500 text-xl" aria-hidden="true">✨</span>
              </div>
              <h3 className="text-xl font-serif mb-4 text-riad_primary">
                Romantic Dining &amp; Private Hammam
              </h3>
              <p className="text-stone-600 font-light leading-relaxed text-[14px]">
                From undisturbed mornings with fresh breakfast served at your
                rhythm to private Moroccan hammam rituals and candlelit rooftop
                dinners, every detail is designed for two.
              </p>
            </div>

            {/* Pillar 3 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 border border-stone-300 rounded-full flex items-center justify-center mb-6">
                <span className="text-stone-500 text-xl" aria-hidden="true">🗝️</span>
              </div>
              <h3 className="text-xl font-serif mb-4 text-riad_primary">
                Privacy &amp; Personalized Care
              </h3>
              <p className="text-stone-600 font-light leading-relaxed text-[14px]">
                Share our intimate riad with like-minded adult guests who value
                calm, privacy, and warm 24/7 concierge support from our
                multilingual Medina hosts.
              </p>
            </div>
          </div>

          {/* Quick Facts Grid */}
          <div className="mt-16 border border-riad_secondary/40 bg-white/70 p-6 md:p-8 text-left">
            <h3 className="text-[11px] uppercase tracking-[0.25em] text-riad_secondary mb-6 text-center">
              Adults-Only Sanctuary — Key Facts
            </h3>
            <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-[13px]">
              {QUICK_FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="border-l border-riad_secondary/40 pl-4 space-y-1"
                >
                  <dt className="text-[10px] uppercase tracking-[0.2em] text-riad_secondary">
                    {fact.label}
                  </dt>
                  <dd className="font-light text-riad_primary leading-relaxed">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Rooms & Suites for Couples */}
      <section className="py-14 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <span className="text-[10px] uppercase tracking-[0.3em] text-riad_secondary block">
            Handcrafted for Two
          </span>
          <h2 className="text-[28px] md:text-[32px] leading-[36px] font-light text-riad_primary">
            Choose Your Adults-Only Room or Honeymoon Suite
          </h2>
          <p className="text-[14px] font-light text-riad_primary/80">
            All direct bookings include daily vegetarian continental breakfast,
            best available rate, and direct communication with our hosts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ROOM_TIERS.map((room) => (
            <div
              key={room.href}
              className="border border-riad_secondary/35 flex flex-col justify-between bg-white"
            >
              <div>
                <div className="relative w-full h-64 overflow-hidden">
                  <Image
                    src={room.image}
                    alt={room.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 space-y-2">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-riad_secondary">
                    {room.price}
                  </p>
                  <h3 className="text-xl font-serif text-riad_primary font-light">
                    {room.name}
                  </h3>
                  <p className="text-[13px] font-light text-riad_primary/85 leading-relaxed">
                    {room.summary}
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6 pt-2">
                <Link
                  href={room.href}
                  className="inline-block text-[11px] uppercase tracking-[0.22em] text-riad_primary underline underline-offset-4 hover:text-riad_secondary transition-colors"
                >
                  Explore {room.name} →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Adults-Only & Honeymoon FAQ */}
      <section className="py-14 px-6 md:px-12 bg-[#F9F8F6] border-t border-riad_secondary/25">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10 space-y-2">
            <span className="text-[10px] uppercase tracking-[0.3em] text-riad_secondary block">
              Guest Questions
            </span>
            <h2 className="text-[26px] md:text-[31px] leading-[34px] font-light text-riad_primary">
              Adults-Only &amp; Romantic Stay FAQ
            </h2>
          </div>

          <div className="space-y-4">
            {COUPLES_FAQ.map((item) => (
              <details
                key={item.question}
                className="border border-riad_secondary/35 bg-white p-5"
              >
                <summary className="cursor-pointer font-medium text-[14px] md:text-[15px] text-riad_primary">
                  {item.question}
                </summary>
                <p className="mt-3 pt-3 border-t border-riad_secondary/20 text-[13px] md:text-[14px] font-light text-riad_primary/85 leading-relaxed">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>

          {/* Direct Booking & Helpful Guides */}
          <div className="mt-12 pt-8 border-t border-riad_secondary/30 text-center space-y-6">
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="https://pure-house-marrakech.hotelrunner.com/bv3/search"
                target="_blank"
                rel="noopener"
                className="bg-riad_primary text-white px-7 py-3 text-xs uppercase tracking-[0.2em] hover:bg-riad_secondary transition-colors"
              >
                Check Direct Availability
              </Link>
              <Link
                href="https://wa.me/212682225235"
                target="_blank"
                rel="noopener"
                className="border border-riad_primary text-riad_primary px-7 py-3 text-xs uppercase tracking-[0.2em] hover:bg-riad_primary hover:text-white transition-colors"
              >
                Ask Sara on WhatsApp
              </Link>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12px] font-light text-riad_primary">
              <Link
                href="/blog/honeymoon-romantic-riads-marrakech/"
                className="underline underline-offset-4 hover:text-riad_secondary transition-colors"
              >
                Best Luxury Riads for Honeymoons (2027)
              </Link>
              <Link
                href="/blog/marrakech-winter-spring-guide/"
                className="underline underline-offset-4 hover:text-riad_secondary transition-colors"
              >
                Marrakech in Winter &amp; Spring (Jan–Apr 2027)
              </Link>
              <Link
                href="/blog/where-to-stay-in-marrakech-medina/"
                className="underline underline-offset-4 hover:text-riad_secondary transition-colors"
              >
                Where to Stay in Marrakech Medina
              </Link>
              <Link
                href="/gallery/"
                className="underline underline-offset-4 hover:text-riad_secondary transition-colors"
              >
                View Photo Gallery
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Experience;
