import React from "react";
import Link from "next/link";
import { homeContent } from "@/data/homeContent";

const QUICK_FACTS = {
  en: {
    heading: "Pure House Marrakech at a Glance",
    facts: [
      { label: "Concept", value: "Adults-Only Boutique Riad (18+)" },
      { label: "Location", value: "Medina · 500 m (5 min walk) to Jemaa el-Fna" },
      { label: "Direct Rates", value: "From €230 / night · Daily breakfast included" },
      { label: "Wellness & Spaces", value: "Courtyard plunge pool, private hammam & rooftop" },
      { label: "Guest Rating", value: "4.9★ on Google · English, French & Spanish team" },
      { label: "Check-in / Out", value: "Check-in 15:00 · Check-out 12:00" },
    ],
    links: [
      { href: "/adults-only/", label: "Explore our Adults-Only Retreat" },
      { href: "/suites/", label: "View Luxury Suites" },
      { href: "/blog/marrakech-winter-spring-guide/", label: "Winter & Spring 2027 Guide" },
      { href: "/blog/honeymoon-romantic-riads-marrakech/", label: "Honeymoon & Couples Guide" },
      { href: "/blog/marrakech-3-day-itinerary-medina/", label: "3- & 4-Day Medina Itinerary" },
    ],
  },
  fr: {
    heading: "Pure House Marrakech en un coup d’œil",
    facts: [
      { label: "Concept", value: "Riad Boutique Adults-Only (18+)" },
      { label: "Emplacement", value: "Médina · à 500 m (5 min à pied) de Jemaa el-Fna" },
      { label: "Tarifs directs", value: "Dès 230 € / nuit · Petit-déjeuner inclus" },
      { label: "Bien-être & Espaces", value: "Bassin dans le patio, hammam privé & rooftop" },
      { label: "Note clients", value: "4,9★ sur Google · Équipe FR, EN & ES" },
      { label: "Arrivée / Départ", value: "Check-in 15h00 · Check-out 12h00" },
    ],
    links: [
      { href: "/fr/adults-only/", label: "Découvrir l’expérience Adults-Only" },
      { href: "/fr/suites/", label: "Voir les Suites de Luxe" },
      { href: "/fr/blog/marrakech-hiver-printemps-guide/", label: "Guide Hiver & Printemps 2027" },
      { href: "/fr/blog/meilleur-riad-marrakech/", label: "Meilleur Riad pour Couples" },
      { href: "/fr/blog/itineraire-marrakech-3-jours-medina/", label: "Itinéraire 3 & 4 Jours" },
    ],
  },
  es: {
    heading: "Pure House Marrakech de un vistazo",
    facts: [
      { label: "Concepto", value: "Riad Boutique Solo Adultos (+18)" },
      { label: "Ubicación", value: "Medina · a 500 m (5 min a pie) de Jemaa el-Fna" },
      { label: "Tarifa directa", value: "Desde 230 € / noche · Desayuno diario incluido" },
      { label: "Bienestar y Espacios", value: "Piscina en el patio, hammam privado y azotea" },
      { label: "Valoración", value: "4,9★ en Google · Equipo ES, EN y FR" },
      { label: "Check-in / Out", value: "Check-in 15:00 · Check-out 12:00" },
    ],
    links: [
      { href: "/es/solo-adultos/", label: "Explorar la experiencia Solo Adultos" },
      { href: "/es/suites/", label: "Ver Suites de Lujo" },
      { href: "/es/blog/marrakech-invierno-primavera-guia/", label: "Guía Invierno y Primavera 2027" },
      { href: "/es/blog/mejores-riads-marrakech/", label: "Mejores Riads para Parejas" },
      { href: "/es/blog/itinerario-marrakech-3-dias-medina/", label: "Itinerario 3 y 4 Días" },
    ],
  },
};

export default function WhyChooseUs({ locale = "en" }) {
  const content = homeContent[locale]?.whyChoose || homeContent.en.whyChoose;
  const quick = QUICK_FACTS[locale] || QUICK_FACTS.en;

  return (
    <section
      id="why-choose-us"
      className="w-full px-6 py-14 lg:py-20 border-t-[0.2px] border-riad_secondary/40"
      aria-labelledby="why-choose-heading"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <span className="text-[10px] uppercase tracking-[0.35em] text-riad_secondary block mb-3">
            {content.tag}
          </span>
          <h2
            id="why-choose-heading"
            className="text-[26px] md:text-[34px] leading-[32px] md:leading-[40px] font-light text-riad_primary"
          >
            {content.title}
          </h2>
          <p className="mt-4 text-[13px] md:text-[14px] leading-[22px] text-riad_secondary font-light">
            {content.subtitle}
          </p>
        </div>

        {/* 6 USP Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {content.items.map((item, idx) => (
            <div
              key={idx}
              className="border-[0.2px] border-riad_secondary/60 bg-transparent p-7 lg:p-8 flex flex-col justify-start transition-colors duration-300 hover:border-riad_primary"
            >
              <span className="text-[11px] font-light text-riad_secondary tracking-widest mb-4">
                0{idx + 1}
              </span>
              <h3 className="text-[19px] md:text-[21px] leading-[26px] font-light text-riad_primary">
                {item.title}
              </h3>
              <div className="w-8 h-[1px] bg-riad_secondary my-4"></div>
              <p className="text-[13px] leading-[22px] text-riad_primary/90 font-light">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Structured Quick Facts Bar (Helpful for Guests & AI Search Clarity) */}
        <div className="mt-12 border-[0.2px] border-riad_secondary/50 p-6 lg:p-8">
          <h3 className="text-[12px] uppercase tracking-[0.25em] text-riad_secondary mb-6 text-center">
            {quick.heading}
          </h3>
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 text-[13px]">
            {quick.facts.map((fact) => (
              <div
                key={fact.label}
                className="border-l border-riad_secondary/40 pl-4 space-y-1"
              >
                <dt className="text-[10px] uppercase tracking-[0.2em] text-riad_secondary">
                  {fact.label}
                </dt>
                <dd className="font-light text-riad_primary leading-[20px]">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 pt-5 border-t border-riad_secondary/25 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12px] font-light text-riad_primary">
            {quick.links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="underline underline-offset-4 hover:text-riad_secondary transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
