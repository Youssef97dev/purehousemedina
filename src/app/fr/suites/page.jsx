import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Intro from "./components/Intro";
import Ameneties from "./components/Ameneties";
import RoomBookingCTA from "@/components/RoomBookingCTA";
import WhyBookDirect from "@/components/WhyBookDirect";
import { getRoomJsonLd, safeJsonLdReplacer } from "@/lib/jsonLd";

export const metadata = {
  title: {
    absolute: "Suites King de Luxe pour Couples à Marrakech (dès 330 €) | Pure House",
  },
  description:
    "Vivez le luxe absolu dans nos Suites King au Pure House Marrakech, riad adults-only en Médina. Salon spacieux, lit king-size, équipements haut de gamme pour couples.",
  alternates: {
    canonical: "https://purehousemarrakech.com/fr/suites/",
    languages: {
      en: "https://purehousemarrakech.com/suites/",
      fr: "https://purehousemarrakech.com/fr/suites/",
      es: "https://purehousemarrakech.com/es/suites/",
      "x-default": "https://purehousemarrakech.com/suites/",
    },
  },
  openGraph: {
    title: "Suites King de Luxe pour Couples à Marrakech (dès 330 €) | Pure House",
    description:
      "Vivez le luxe absolu dans nos Suites King au Pure House Marrakech. Grands espaces, équipements haut de gamme et ambiance romantique dans la Médina.",
    url: "https://purehousemarrakech.com/fr/suites/",
    siteName: "Pure House Marrakech",
    images: [
      {
        url: "https://purehousemarrakech.com/images/king-suite-honeymoon-riad-marrakech-pure-house.webp",
        width: 1200,
        height: 630,
        alt: "Opulente suite king offrant un luxe absolu, des équipements haut de gamme et une atmosphère romantique parfaite pour les lunes de miel au Pure House Marrakech",
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Suite avec lit Royal King | Riad de Luxe pour Lune de Miel à Marrakech | Pure House Medina",
    description:
      "Vivez le luxe absolu dans nos Suites King. Des espaces généreux, des équipements haut de gamme et une décoration romantique dans la Médina.",
    images: [
      "https://purehousemarrakech.com/images/king-suite-honeymoon-riad-marrakech-pure-house.webp",
    ],
  },
};

const benefits = [
  {
    title: "Service de transfert depuis l’aéroport",
    description:
      "Un transfert depuis l’aéroport et d’un accompagnement personnalisé jusqu’au riad.",
  },
  {
    title: "Départ tardif",
    description:
      "Profitez d’un départ plus tardif, sous réserve de disponibilité.",
  },
  {
    title: "Paiement sécurisé",
    description:
      "Votre paiement est traité de manière sécurisée via notre système de réservation.",
  },
  {
    title: "Confirmation instantanée",
    description:
      "Recevez directement votre confirmation de réservation par email.",
  },
  {
    title: "Assistance personnalisée",
    description:
      "Échangez directement avec Sara et notre équipe avant et pendant votre séjour.",
  },
  {
    title: "Assistance WhatsApp",
    description:
      "Une question ? Contactez directement notre équipe sur WhatsApp.",
  },
];

const page = () => {
  const jsonLd = getRoomJsonLd({
    url: "https://purehousemarrakech.com/fr/suites/",
    name: "Suite King de Luxe — Pure House Marrakech",
    description:
      "Suites King spacieuses pour couples et lunes de miel dans la Médina de Marrakech, avec coin salon privé, Smart TV et finitions artisanales.",
    bedType: "King",
    numberOfBeds: 1,
    maxOccupancy: 2,
    priceEur: 330,
    image: "/images/king-suite-honeymoon-riad-marrakech-pure-house.webp",
    amenities: [
      "Produits de bain de luxe",
      "Coin salon spacieux",
      "Smart TV avec streaming",
      "Wi-Fi gratuit",
    ],
    homeName: "Accueil",
    homeUrl: "https://purehousemarrakech.com/fr/",
    roomCrumbName: "Suites",
  });
  return (
    <div className="relative flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLdReplacer(jsonLd),
        }}
      />
      <Navbar path="/suites/" second_path="/es/suites/" fr_path="/fr/suites/" change={true} />
      <Intro />
      <RoomBookingCTA
        roomName="Suite"
        fromPrice="À partir de 330 €"
        text="Vérifiez vos dates pour connaître le meilleur tarif disponible."
        btn="Vérifier les disponibilités"
        night="nuit"
      />
      <WhyBookDirect
        title="Réservez en direct"
        subtitle="Pourquoi réserver en direct avec nous ?"
        text="Profitez d’une expérience plus personnalisée en réservant directement avec Pure House Marrakech."
        benefits={benefits}
      />
      <Ameneties />
      <Footer path="/suites/" second_path="/es/suites/" fr_path="/fr/suites/" />
    </div>
  );
};

export default page;
