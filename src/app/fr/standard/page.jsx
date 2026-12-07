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
    absolute: "Chambres Standard en Riad à Marrakech (dès 230 €) | Pure House",
  },
  description:
    "Découvrez nos Chambres Standard au Pure House Marrakech, riad adults-only en Médina. Salle de bain privée, climatisation, accès au patio et petit-déjeuner inclus.",
  alternates: {
    canonical: "https://purehousemarrakech.com/fr/standard/",
    languages: {
      en: "https://purehousemarrakech.com/standard/",
      fr: "https://purehousemarrakech.com/fr/standard/",
      es: "https://purehousemarrakech.com/es/estandar/",
      "x-default": "https://purehousemarrakech.com/standard/",
    },
  },
  openGraph: {
    title: "Chambres Standard en Riad à Marrakech (dès 230 €) | Pure House",
    description:
      "Découvrez nos Chambres Standard au Pure House Marrakech, riad adults-only en Médina. Salle de bain privée, climatisation et petit-déjeuner inclus.",
    url: "https://purehousemarrakech.com/fr/standard/",
    siteName: "Pure House Marrakech",
    images: [
      {
        url: "https://purehousemarrakech.com/images/standard-room-authentic-riad-marrakech-medina.webp",
        width: 1200,
        height: 630,
        alt: "Chambre standard élégante et chaleureuse avec une décoration marocaine authentique au Pure House, un riad calme pour adultes dans la médina de Marrakech.",
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Chambres Standards | Riad Authentique à Marrakech Médina | Pure House Medina",
    description:
      "Découvrez l'âme du Maroc dans nos Chambres Standards. Un séjour élégant et calme, idéalement situé dans la Médina de Marrakech.",
    images: [
      "https://purehousemarrakech.com/images/standard-room-authentic-riad-marrakech-medina.webp",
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
    url: "https://purehousemarrakech.com/fr/standard/",
    name: "Chambre Standard — Pure House Marrakech",
    description:
      "Chambres Standard élégantes et calmes pour un séjour authentique réservé aux adultes dans la Médina de Marrakech.",
    bedType: "Queen",
    numberOfBeds: 1,
    maxOccupancy: 2,
    priceEur: 230,
    image: "/images/standard-room-authentic-riad-marrakech-medina.webp",
    homeName: "Accueil",
    homeUrl: "https://purehousemarrakech.com/fr/",
    roomCrumbName: "Chambres Standard",
  });
  return (
    <div className="relative flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLdReplacer(jsonLd),
        }}
      />
      <Navbar path="/standard/" second_path="/es/estandar/" fr_path="/fr/standard/" change={true} />
      <Intro />
      <RoomBookingCTA
        roomName="Chambre Standard"
        fromPrice="À partir de 230 €"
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
      <Footer path="/standard/" second_path="/es/estandar/" fr_path="/fr/standard/" />
    </div>
  );
};

export default page;
