"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaWhatsapp,
  FaArrowRight,
  FaCalendarAlt,
  FaClock,
  FaChevronDown,
  FaCheck,
} from "react-icons/fa";
import Navbar from "@/components/Navbar";
import NavbarFR from "@/app/fr/components/Navbar";
import NavbarES from "@/app/es/components/Navbar";
import Footer from "@/components/Footer";
import FooterFR from "@/app/fr/components/Footer";
import FooterES from "@/app/es/components/Footer";

const UI_BY_LOCALE = {
  en: {
    label: "Explore Pure House:",
    suites: "/suites/",
    deluxe: "/deluxe/",
    standard: "/standard/",
    adultsOnly: "/adults-only/",
    adultsOnlyLabel: "Adults-Only (18+)",
    suitesLabel: "View Suites",
    deluxeLabel: "View Deluxe",
    standardLabel: "View Standard",
    sidebarTagline:
      "Adults-only (18+) sanctuary in Marrakech Medina · 5 min walk from Jemaa el-Fna · Direct rates from €230/night",
    ctaCheck: "Check Availability",
    bookNow: "Check Direct Rates",
    whatsapp: "Contact on WhatsApp",
    explorePrefix: "Explore",
    verifiedStay: "Verified Stay",
    roomsEyebrow: "Adults-Only Accommodations",
    roomsTitle: "Handcrafted Rooms & Suites at Pure House Marrakech",
    roomsSubtitle:
      "Strictly 18+ adults-only accommodations in the heart of the Medina, with daily vegetarian breakfast included on direct bookings.",
    faqEyebrow: "Key Questions Answered",
    relatedEyebrow: "Continue Planning",
    relatedTitle: "More Marrakech Medina Guides",
    trustBar: [
      { platform: "Google", score: "4.9/5", count: "173 reviews" },
      { platform: "Tripadvisor", score: "5.0", count: "70 reviews" },
      { platform: "Booking.com", score: "9.5/10", count: "531 reviews" },
      { platform: "Trip.com", score: "9.7/10", count: "41 reviews" },
    ],
    rooms: [
      {
        title: "Standard Rooms",
        price: "From €230 / night",
        url: "/standard/",
        description:
          "Intimate Medina sanctuary opening onto the tranquil courtyard, with queen bed, tadelakt bathroom & daily breakfast.",
        image: "/images/standard-room-authentic-riad-marrakech-medina.webp",
        imageClass: "object-center",
        imageAlt:
          "Intimate Standard Room opening onto the courtyard at Pure House Marrakech",
      },
      {
        title: "Deluxe Rooms",
        price: "From €280 / night",
        url: "/deluxe/",
        description:
          "Spacious rooms blending Moroccan craftsmanship with a king bed, walk-in tadelakt shower & quiet climate control.",
        image: "/images/luxury-deluxe-room-boutique-hotel-marrakech.webp",
        imageClass: "object-center",
        imageAlt:
          "Spacious Deluxe King Room with traditional tadelakt bath at Pure House Marrakech",
      },
      {
        title: "Luxury Suites",
        price: "From €330 / night",
        url: "/suites/",
        description:
          "Our largest accommodations with a private lounge area, king bed & elevated privacy for honeymoons and romantic stays.",
        image: "/images/king-suite-honeymoon-riad-marrakech-pure-house.webp",
        imageClass: "object-center",
        imageAlt:
          "Romantic Luxury King Suite for couples and honeymoons at Pure House Marrakech",
      },
    ],
    testimonial: {
      quote:
        "This RIAD is incredible. It’s magical and it’s heavenly. The location is like serenity. Tucked away minutes from the main square, which is an assault on the senses, you would be forgiven when turning into the alleyway for this riad that you were in the middle of nowhere. The sound disappears and your senses calm.",
      author: "Victoria Snedker",
      source: "Google Review",
    },
  },
  fr: {
    label: "Explorer Pure House :",
    suites: "/fr/suites/",
    deluxe: "/fr/deluxe/",
    standard: "/fr/standard/",
    adultsOnly: "/fr/adults-only/",
    adultsOnlyLabel: "Adults-Only (18+)",
    suitesLabel: "Voir les Suites",
    deluxeLabel: "Voir les Deluxe",
    standardLabel: "Voir les Standard",
    sidebarTagline:
      "Sanctuaire réservé aux adultes (18+) en Médina · À 5 min à pied de Jemaa el-Fna · Tarifs directs dès 230 €/nuit",
    ctaCheck: "Vérifier les disponibilités",
    bookNow: "Voir les tarifs directs",
    whatsapp: "Contacter sur WhatsApp",
    explorePrefix: "Découvrir",
    verifiedStay: "Séjour vérifié",
    roomsEyebrow: "Hébergements Adults-Only",
    roomsTitle: "Nos Chambres & Suites à Pure House Marrakech",
    roomsSubtitle:
      "Hébergements strictement réservés aux adultes (18+) au cœur de la Médina, avec petit-déjeuner végétarien quotidien inclus.",
    faqEyebrow: "Réponses à vos questions",
    relatedEyebrow: "Poursuivre la préparation",
    relatedTitle: "Autres Guides de la Médina de Marrakech",
    trustBar: [
      { platform: "Google", score: "4.9/5", count: "173 avis" },
      { platform: "Tripadvisor", score: "5.0", count: "70 avis" },
      { platform: "Booking.com", score: "9.5/10", count: "531 avis" },
      { platform: "Trip.com", score: "9.7/10", count: "41 avis" },
    ],
    rooms: [
      {
        title: "Chambres Standard",
        price: "Dès 230 € / nuit",
        url: "/fr/standard/",
        description:
          "Cocons paisibles donnant sur le patio central, avec lit queen, salle de bain en tadelakt et petit-déjeuner quotidien.",
        image: "/images/standard-room-authentic-riad-marrakech-medina.webp",
        imageClass: "object-center",
        imageAlt:
          "Chambre Standard donnant sur le patio paisible de Pure House Marrakech",
      },
      {
        title: "Chambres Deluxe",
        price: "Dès 280 € / nuit",
        url: "/fr/deluxe/",
        description:
          "Volumes généreux alliant artisanat marocain, grand lit king-size, douche à l'italienne en tadelakt et climatisation silencieuse.",
        image: "/images/luxury-deluxe-room-boutique-hotel-marrakech.webp",
        imageClass: "object-center",
        imageAlt:
          "Chambre Deluxe spacieuse avec finitions en tadelakt à Pure House Marrakech",
      },
      {
        title: "Suites de Luxe",
        price: "Dès 330 € / nuit",
        url: "/fr/suites/",
        description:
          "Nos plus grandes suites avec espace salon privé, lit king-size et intimité absolue pour les couples et lunes de miel.",
        image: "/images/king-suite-honeymoon-riad-marrakech-pure-house.webp",
        imageClass: "object-center",
        imageAlt:
          "Suite de luxe romantique pour couples et lunes de miel à Pure House Marrakech",
      },
    ],
    testimonial: {
      quote:
        "This RIAD is incredible. It’s magical and it’s heavenly. The location is like serenity. Tucked away minutes from the main square, which is an assault on the senses, you would be forgiven when turning into the alleyway for this riad that you were in the middle of nowhere. The sound disappears and your senses calm.",
      author: "Victoria Snedker",
      source: "Avis Google vérifié",
    },
  },
  es: {
    label: "Explorar Pure House:",
    suites: "/es/suites/",
    deluxe: "/es/deluxe/",
    standard: "/es/estandar/",
    adultsOnly: "/es/solo-adultos/",
    adultsOnlyLabel: "Solo Adultos (+18)",
    suitesLabel: "Ver Suites",
    deluxeLabel: "Ver Deluxe",
    standardLabel: "Ver Estándar",
    sidebarTagline:
      "Refugio solo para adultos (+18) en la Medina · A 5 min a pie de Jemaa el-Fna · Tarifas directas desde 230 €/noche",
    ctaCheck: "Consultar disponibilidad",
    bookNow: "Ver tarifas directas",
    whatsapp: "Contactar por WhatsApp",
    explorePrefix: "Explorar",
    verifiedStay: "Estancia verificada",
    roomsEyebrow: "Alojamientos Solo Adultos",
    roomsTitle: "Habitaciones y Suites en Pure House Marrakech",
    roomsSubtitle:
      "Estancias exclusivamente para adultos (+18) en plena Medina, con desayuno vegetariano diario incluido al reservar directo.",
    faqEyebrow: "Preguntas Frecuentes",
    relatedEyebrow: "Sigue Planificando",
    relatedTitle: "Más Guías de la Medina de Marrakech",
    trustBar: [
      { platform: "Google", score: "4.9/5", count: "173 opiniones" },
      { platform: "Tripadvisor", score: "5.0", count: "70 opiniones" },
      { platform: "Booking.com", score: "9.5/10", count: "531 opiniones" },
      { platform: "Trip.com", score: "9.7/10", count: "41 opiniones" },
    ],
    rooms: [
      {
        title: "Habitaciones Estándar",
        price: "Desde 230 € / noche",
        url: "/es/estandar/",
        description:
          "Acogedor refugio junto al patio tranquilo, con cama queen, baño en tadelakt artesanal y desayuno diario incluido.",
        image: "/images/standard-room-authentic-riad-marrakech-medina.webp",
        imageClass: "object-center",
        imageAlt:
          "Habitación Estándar junto al patio tranquilo de Pure House Marrakech",
      },
      {
        title: "Habitaciones Deluxe",
        price: "Desde 280 € / noche",
        url: "/es/deluxe/",
        description:
          "Espacios amplios con artesanía marroquí, cama king-size, ducha a ras de suelo en tadelakt y climatización silenciosa.",
        image: "/images/luxury-deluxe-room-boutique-hotel-marrakech.webp",
        imageClass: "object-center",
        imageAlt:
          "Habitación Deluxe espaciosa con acabados de tadelakt en Pure House Marrakech",
      },
      {
        title: "Suites de Lujo",
        price: "Desde 330 € / noche",
        url: "/es/suites/",
        description:
          "Nuestras estancias más amplias con zona de estar privada, cama king-size y máxima privacidad para parejas y lunas de miel.",
        image: "/images/king-suite-honeymoon-riad-marrakech-pure-house.webp",
        imageClass: "object-center",
        imageAlt:
          "Suite de lujo romántica para parejas y lunas de miel en Pure House Marrakech",
      },
    ],
    testimonial: {
      quote:
        "This RIAD is incredible. It’s magical and it’s heavenly. The location is like serenity. Tucked away minutes from the main square, which is an assault on the senses, you would be forgiven when turning into the alleyway for this riad that you were in the middle of nowhere. The sound disappears and your senses calm.",
      author: "Victoria Snedker",
      source: "Opinión en Google",
    },
  },
};

const ReviewStars = () => (
  <div className="flex gap-1 text-[14px] text-[#b49763]" aria-hidden="true">
    {[1, 2, 3, 4, 5].map((star) => (
      <span key={star}>★</span>
    ))}
  </div>
);

export default function EditorialGuidePost({ data, locale = "en" }) {
  const [tocOpen, setTocOpen] = useState(false);

  const enPath = data.alternateUrls.en;
  const frPath = data.alternateUrls.fr;
  const esPath = data.alternateUrls.es;
  const ui = UI_BY_LOCALE[locale] || UI_BY_LOCALE.en;
  const bookingUrl = "https://pure-house-marrakech.hotelrunner.com/bv3/search";
  const whatsappUrl = "https://wa.me/212682225235";

  return (
    <div className="relative min-h-screen bg-riad_background text-riad_primary selection:bg-riad_secondary selection:text-white">
      {/* Top Navbar with reciprocal localized routes */}
      {locale === "fr" ? (
        <NavbarFR path={enPath} second_path={esPath} fr_path={frPath} />
      ) : locale === "es" ? (
        <NavbarES path={enPath} second_path={frPath} es_path={esPath} />
      ) : (
        <Navbar en_path={enPath} path={frPath} second_path={esPath} />
      )}

      {/* 1. HERO SECTION */}
      <header className="relative w-full pt-24 lg:pt-32 pb-16 lg:pb-24 px-6 md:px-12 bg-gradient-to-b from-[#2a2725] to-[#1f1d1b] text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={data.heroImage}
            alt={data.heroImageAlt}
            fill
            priority
            sizes="100vw"
            className={`object-cover ${data.heroImageClass || "object-center"} opacity-35 scale-105`}
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center justify-center gap-2 text-xs uppercase tracking-[0.2em] text-[#e4e0dc]/80">
              {data.breadcrumbs.map((crumb, idx) => (
                <li key={crumb.name} className="flex items-center gap-2">
                  {idx > 0 && <span className="opacity-40">/</span>}
                  {idx === data.breadcrumbs.length - 1 ? (
                    <span className="text-[#e4e0dc] font-medium" aria-current="page">
                      {crumb.name}
                    </span>
                  ) : (
                    <Link
                      href={crumb.url}
                      className="hover:text-white transition-colors underline-offset-4 hover:underline"
                    >
                      {crumb.name}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light font-serif tracking-tight leading-[1.15] text-[#f7f5f2] mb-6">
            {data.h1}
          </h1>

          <p className="text-base sm:text-lg md:text-xl font-light text-[#e4e0dc]/90 max-w-2xl leading-relaxed mb-8">
            {data.heroSubtitle}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs font-light text-[#e4e0dc]/70 mb-10 pb-6 border-b border-white/10 w-full max-w-xl">
            <span className="flex items-center gap-2">
              <FaCalendarAlt className="opacity-60" /> {data.updatedDate}
            </span>
            <span className="w-1 h-1 rounded-full bg-white/40" />
            <span className="flex items-center gap-2">
              <FaClock className="opacity-60" /> {data.readingTime}
            </span>
            <span className="w-1 h-1 rounded-full bg-white/40" />
            <span className="uppercase tracking-widest text-[#e4e0dc]">
              Pure House Marrakech
            </span>
          </div>

          <Link
            href={bookingUrl}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-3 bg-riad_background text-riad_primary px-8 py-3.5 text-xs uppercase tracking-[0.2em] font-medium hover:bg-white hover:shadow-2xl transition-all duration-300"
          >
            <span>{ui.ctaCheck}</span>
            <FaArrowRight size={11} />
          </Link>
        </div>
      </header>

      {/* 2. TRUST BAR */}
      <section
        className="border-b border-riad_secondary/25 bg-[#eae7e3] py-4 px-6"
        aria-label="Guest Ratings and Trust"
      >
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-y-3 gap-x-6 md:gap-x-12 text-xs md:text-sm text-riad_primary/90 font-light text-center">
          {ui.trustBar.map((item, idx) => (
            <div key={item.platform} className="flex items-center gap-2">
              {idx > 0 && (
                <span className="hidden sm:inline text-riad_secondary/50">|</span>
              )}
              <span className="font-medium text-riad_primary">{item.platform}</span>
              <span className="bg-[#dfdbd6] px-2 py-0.5 rounded text-[11px] font-semibold text-riad_primary">
                {item.score}
              </span>
              <span className="text-riad_secondary text-xs">({item.count})</span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. MAIN EDITORIAL CONTAINER */}
      <main className="max-w-5xl mx-auto px-6 md:px-12 py-12 lg:py-20 pb-28 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky TOC */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 order-2 lg:order-1">
            <div className="bg-[#edeae6] border border-riad_secondary/30 rounded-lg p-6 shadow-sm">
              <div
                className="flex items-center justify-between cursor-pointer lg:cursor-default"
                onClick={() => setTocOpen(!tocOpen)}
              >
                <h2 className="text-xs uppercase tracking-[0.25em] font-medium text-riad_primary">
                  {data.tocTitle}
                </h2>
                <button
                  type="button"
                  aria-label="Toggle Table of Contents"
                  className="lg:hidden text-riad_secondary p-1"
                >
                  <FaChevronDown
                    className={`transition-transform duration-200 ${
                      tocOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>

              <nav
                className={`mt-4 ${tocOpen ? "block" : "hidden lg:block"}`}
                aria-label="Article Table of Contents"
              >
                <ol className="space-y-2.5 text-xs text-riad_primary/80 font-light border-l border-riad_secondary/30 pl-4">
                  {data.toc.map((item, index) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={() => setTocOpen(false)}
                        className="block hover:text-riad_primary hover:translate-x-1 transition-all duration-200 leading-snug"
                      >
                        <span className="text-riad_secondary mr-1">
                          {index + 1}.
                        </span>{" "}
                        {item.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              <div className="hidden lg:block mt-8 pt-6 border-t border-riad_secondary/25">
                <p className="text-xs text-riad_secondary italic mb-4 leading-relaxed">
                  {ui.sidebarTagline}
                </p>
                <Link
                  href={bookingUrl}
                  target="_blank"
                  rel="noopener"
                  className="block text-center bg-riad_primary text-white text-[11px] uppercase tracking-[0.2em] py-2.5 px-4 rounded hover:bg-riad_secondary transition-colors"
                >
                  {ui.ctaCheck}
                </Link>
              </div>
            </div>
          </aside>

          {/* Article Body */}
          <article className="lg:col-span-8 order-1 lg:order-2 space-y-16">
            {/* GEO QUICK ANSWER / COMPARISON TABLE */}
            {data.quickSummary && (
              <section className="bg-[#edeae6] border border-riad_secondary/35 rounded-lg p-6 md:p-7 space-y-5">
                <div className="space-y-2">
                  <span className="text-[11px] uppercase tracking-[0.22em] text-riad_secondary font-medium block">
                    {data.quickSummary.badge}
                  </span>
                  <h2 className="text-lg sm:text-xl font-serif font-light text-riad_primary">
                    {data.quickSummary.title}
                  </h2>
                  <p className="text-xs sm:text-sm font-light text-riad_primary/90 leading-relaxed">
                    {data.quickSummary.lead}
                  </p>
                </div>

                {data.quickSummary.table && (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-riad_secondary/35 text-riad_primary">
                          {data.quickSummary.table.headers.map((header) => (
                            <th
                              key={header}
                              className="py-2.5 pr-4 font-medium uppercase tracking-wider text-[10px]"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-riad_secondary/20 text-riad_primary/85 font-light">
                        {data.quickSummary.table.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`py-2.5 pr-4 align-top leading-relaxed ${
                                  cIdx === 0 ? "font-medium text-riad_primary whitespace-nowrap" : ""
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            )}

            {/* INTRO PARAGRAPHS */}
            <section className="space-y-6 text-[15px] md:text-[16px] leading-[1.8] font-light text-riad_primary/95 border-b border-riad_secondary/25 pb-12">
              {data.introParagraphs.map((p, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? "first-letter:text-5xl first-letter:font-serif first-letter:font-light first-letter:float-left first-letter:mr-3 first-letter:text-riad_primary leading-relaxed"
                      : ""
                  }
                >
                  {p}
                </p>
              ))}
            </section>

            {/* EDITORIAL SECTIONS */}
            {data.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="space-y-7 scroll-mt-28 border-b border-riad_secondary/20 pb-14"
              >
                <div className="space-y-3">
                  {section.eyebrow && (
                    <span className="text-xs uppercase tracking-[0.25em] text-riad_secondary font-medium">
                      {section.eyebrow}
                    </span>
                  )}
                  <h2 className="text-2xl sm:text-3xl font-serif font-light text-riad_primary leading-tight">
                    {section.h2}
                  </h2>
                </div>

                {section.image && (
                  <div className="relative w-full h-[300px] sm:h-[400px] rounded-lg overflow-hidden shadow-md">
                    <Image
                      src={section.image}
                      alt={section.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 700px"
                      className={`object-cover ${section.imageClass || "object-center"}`}
                      loading="lazy"
                    />
                  </div>
                )}

                {section.paragraphs && (
                  <div className="space-y-5 text-[15px] md:text-[16px] leading-[1.8] font-light text-riad_primary/95">
                    {section.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                )}

                {section.cards && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    {section.cards.map((card) => (
                      <div
                        key={card.title}
                        className="bg-[#edeae6]/70 border border-riad_secondary/30 p-5 rounded-lg space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-medium text-riad_primary text-sm sm:text-base">
                            {card.title}
                          </h3>
                          {card.badge && (
                            <span className="text-[10px] uppercase tracking-wider bg-riad_secondary/20 text-riad_primary px-2 py-0.5 rounded font-mono shrink-0">
                              {card.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-riad_primary/85 font-light leading-relaxed">
                          {card.text}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {section.bullets && (
                  <ul className="space-y-3 pt-1">
                    {section.bullets.map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-start gap-3 bg-[#edeae6]/55 border border-riad_secondary/25 rounded-lg p-4 text-xs sm:text-sm font-light text-riad_primary/90 leading-relaxed"
                      >
                        <span className="mt-1 text-riad_secondary shrink-0">
                          <FaCheck size={11} />
                        </span>
                        <span>
                          <strong className="font-medium text-riad_primary">
                            {bullet.label}:
                          </strong>{" "}
                          {bullet.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.ctaLink && (
                  <div className="pt-2">
                    <Link
                      href={section.ctaLink.href}
                      className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-medium text-riad_primary underline underline-offset-4 hover:text-riad_secondary transition-colors"
                    >
                      <span>{section.ctaLink.label}</span>
                      <FaArrowRight size={10} />
                    </Link>
                  </div>
                )}
              </section>
            ))}

            {/* VERIFIED GUEST REVIEW */}
            <section className="my-6">
              <div className="bg-[#edeae6] border-l-4 border-riad_primary p-7 md:p-9 rounded-r-lg shadow-sm space-y-4">
                <ReviewStars />
                <blockquote className="text-base sm:text-lg italic font-serif leading-relaxed text-riad_primary">
                  &ldquo;{ui.testimonial.quote}&rdquo;
                </blockquote>
                <div className="flex items-center justify-between text-xs pt-3 border-t border-riad_secondary/25">
                  <span className="font-medium tracking-wider uppercase text-riad_primary">
                    {ui.testimonial.author}
                  </span>
                  <span className="text-riad_secondary">
                    {ui.testimonial.source} · {ui.verifiedStay}
                  </span>
                </div>
              </div>
            </section>

            {/* ROOMS & SUITES SHOWCASE */}
            <section className="space-y-8 border-t border-riad_secondary/25 pt-14">
              <div className="space-y-3">
                <span className="text-xs uppercase tracking-[0.25em] text-riad_secondary font-medium">
                  {ui.roomsEyebrow}
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-light text-riad_primary leading-tight">
                  {ui.roomsTitle}
                </h2>
                <p className="text-[15px] text-riad_primary/80 font-light max-w-2xl">
                  {ui.roomsSubtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {ui.rooms.map((room) => (
                  <div
                    key={room.url}
                    className="bg-[#edeae6] border border-riad_secondary/30 rounded-lg overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow"
                  >
                    <div className="relative h-48 w-full">
                      <Image
                        src={room.image}
                        alt={room.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 300px"
                        className={`object-cover ${room.imageClass || "object-center"}`}
                        loading="lazy"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-riad_secondary mb-1">
                          {room.price}
                        </p>
                        <h3 className="font-serif text-lg font-light text-riad_primary mb-2">
                          {room.title}
                        </h3>
                        <p className="text-xs text-riad_primary/80 font-light leading-relaxed">
                          {room.description}
                        </p>
                      </div>
                      <Link
                        href={room.url}
                        className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] font-medium text-riad_primary hover:text-riad_secondary transition-colors pt-2 border-t border-riad_secondary/20"
                      >
                        <span>
                          {ui.explorePrefix} {room.title}
                        </span>
                        <FaArrowRight size={10} />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* FAQ ACCORDION */}
            <section
              id={data.faq.id}
              className="space-y-8 scroll-mt-28 border-t border-riad_secondary/25 pt-14"
            >
              <div className="space-y-3">
                <span className="text-xs uppercase tracking-[0.25em] text-riad_secondary font-medium">
                  {ui.faqEyebrow}
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-light text-riad_primary leading-tight">
                  {data.faq.h2}
                </h2>
              </div>

              <div className="space-y-4">
                {data.faq.items.map((item, index) => (
                  <details
                    key={index}
                    className="group bg-[#edeae6] border border-riad_secondary/30 rounded-lg p-5 open:shadow-sm transition-all duration-200"
                  >
                    <summary className="flex items-center justify-between cursor-pointer list-none font-medium text-sm md:text-base text-riad_primary gap-4">
                      <span>{item.question}</span>
                      <span className="text-riad_secondary group-open:rotate-180 transition-transform duration-200 shrink-0">
                        <FaChevronDown size={14} />
                      </span>
                    </summary>
                    <div className="mt-4 pt-3 border-t border-riad_secondary/20 text-xs md:text-sm font-light text-riad_primary/85 leading-relaxed">
                      {item.answer}
                    </div>
                  </details>
                ))}
              </div>
            </section>

            {/* RELATED GUIDES */}
            {data.relatedGuides && data.relatedGuides.length > 0 && (
              <section className="space-y-6 border-t border-riad_secondary/25 pt-12">
                <div className="space-y-2">
                  <span className="text-xs uppercase tracking-[0.25em] text-riad_secondary font-medium">
                    {ui.relatedEyebrow}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-serif font-light text-riad_primary">
                    {ui.relatedTitle}
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {data.relatedGuides.map((guide) => (
                    <Link
                      key={guide.href}
                      href={guide.href}
                      className="bg-[#edeae6]/70 border border-riad_secondary/30 rounded-lg p-5 hover:border-riad_primary transition-colors flex flex-col justify-between gap-3"
                    >
                      <div>
                        <h3 className="font-serif text-base text-riad_primary mb-1">
                          {guide.title}
                        </h3>
                        <p className="text-xs font-light text-riad_primary/80 leading-relaxed">
                          {guide.description}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] font-medium text-riad_primary">
                        <span>{ui.explorePrefix}</span>
                        <FaArrowRight size={9} />
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* FINAL CTA BAND */}
            <section className="bg-gradient-to-br from-[#2f2b28] to-[#211f1e] text-white rounded-xl p-8 md:p-12 shadow-xl space-y-6">
              <div className="space-y-3 max-w-2xl">
                <span className="text-[11px] uppercase tracking-[0.3em] text-[#d6cfc7] font-medium">
                  Pure House Marrakech · Medina
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-light text-[#f7f5f2] leading-tight">
                  {data.finalCta.title}
                </h2>
                <p className="text-xs sm:text-sm font-light text-[#e4e0dc]/80 leading-relaxed">
                  {data.finalCta.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href={bookingUrl}
                  target="_blank"
                  rel="noopener"
                  className="bg-riad_background text-riad_primary px-8 py-3.5 text-xs uppercase tracking-[0.2em] font-medium hover:bg-white hover:shadow-lg transition-all"
                >
                  {ui.bookNow}
                </Link>
                <Link
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2 border border-white/30 text-white px-6 py-3.5 text-xs uppercase tracking-[0.2em] font-light hover:bg-white/10 transition-all"
                >
                  <FaWhatsapp size={16} />
                  <span>{ui.whatsapp}</span>
                </Link>
              </div>

              <div className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-6 text-xs text-[#d6cfc7]">
                <span className="uppercase tracking-widest text-[11px] opacity-60">
                  {ui.label}
                </span>
                <Link
                  href={ui.suites}
                  className="hover:text-white underline underline-offset-4 transition-colors"
                >
                  {ui.suitesLabel}
                </Link>
                <Link
                  href={ui.deluxe}
                  className="hover:text-white underline underline-offset-4 transition-colors"
                >
                  {ui.deluxeLabel}
                </Link>
                <Link
                  href={ui.standard}
                  className="hover:text-white underline underline-offset-4 transition-colors"
                >
                  {ui.standardLabel}
                </Link>
                <Link
                  href={ui.adultsOnly}
                  className="hover:text-white underline underline-offset-4 transition-colors"
                >
                  {ui.adultsOnlyLabel}
                </Link>
              </div>
            </section>
          </article>
        </div>
      </main>

      {/* STICKY MOBILE CTA BAR */}
      <aside
        aria-label="Mobile quick booking"
        className="fixed bottom-0 inset-x-0 z-40 bg-riad_background/95 backdrop-blur-md border-t border-riad_secondary/30 p-3 shadow-lg lg:hidden"
      >
        <div className="flex items-center justify-between gap-3 max-w-md mx-auto">
          <Link
            href={bookingUrl}
            target="_blank"
            rel="noopener"
            className="flex-1 bg-riad_primary text-white text-center py-2.5 px-4 text-xs uppercase tracking-[0.15em] font-medium rounded shadow hover:bg-riad_secondary transition-colors"
          >
            {ui.bookNow}
          </Link>
          <Link
            href={whatsappUrl}
            target="_blank"
            rel="noopener"
            aria-label="Contact Pure House Marrakech on WhatsApp"
            className="bg-riad_primary hover:bg-riad_secondary text-white p-[9px] rounded shadow flex items-center justify-center shrink-0"
          >
            <FaWhatsapp size={18} />
          </Link>
        </div>
      </aside>

      {/* Footer */}
      {locale === "fr" ? (
        <FooterFR path={enPath} second_path={esPath} fr_path={frPath} />
      ) : locale === "es" ? (
        <FooterES path={enPath} second_path={frPath} es_path={esPath} />
      ) : (
        <Footer en_path={enPath} path={frPath} second_path={esPath} />
      )}
    </div>
  );
}
