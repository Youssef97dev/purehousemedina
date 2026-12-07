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
    absolute: "Chambres Deluxe avec Lit King à Marrakech (dès 280 €) | Pure House",
  },
  description:
    "Détendez-vous dans nos Chambres Deluxe au Pure House, riad adults-only en Médina. Lit king-size, salle de bain en tadelakt, climatisation et petit-déjeuner inclus.",
  alternates: {
    canonical: "https://purehousemarrakech.com/fr/deluxe/",
    languages: {
      en: "https://purehousemarrakech.com/deluxe/",
      fr: "https://purehousemarrakech.com/fr/deluxe/",
      es: "https://purehousemarrakech.com/es/deluxe/",
      "x-default": "https://purehousemarrakech.com/deluxe/",
    },
  },
  openGraph: {
    title: "Chambres Deluxe avec Lit King à Marrakech (dès 280 €) | Pure House",
    description:
      "Détendez-vous dans nos Chambres Deluxe au Pure House, riad adults-only en Médina. Lit king-size, salle de bain en tadelakt et décoration romantique.",
    url: "https://purehousemarrakech.com/fr/deluxe/",
    siteName: "Pure House Marrakech",
    images: [
      {
        url: "https://purehousemarrakech.com/images/luxury-deluxe-room-boutique-hotel-marrakech.webp",
        width: 1200,
        height: 630,
        alt: "Spacieuse chambre deluxe comprenant un lit king-size moelleux et des finitions traditionnelles en tadelakt au boutique-hôtel exclusif Pure House.",
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Chambres Deluxe | Riad Boutique de Luxe à Marrakech | Pure House Medina",
    description:
      "Détendez-vous dans nos Chambres Deluxe au Pure House. Lits king-size, salles de bains en tadelakt et décoration romantique dans la Médina.",
    images: [
      "https://purehousemarrakech.com/images/luxury-deluxe-room-boutique-hotel-marrakech.webp",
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
    url: "https://purehousemarrakech.com/fr/deluxe/",
    name: "Chambre Deluxe — Pure House Marrakech",
    description:
      "Chambres Deluxe spacieuses équipées d'un lit king-size, d'une salle de bain traditionnelle en tadelakt et d'une décoration marocaine raffinée.",
    bedType: "King",
    numberOfBeds: 1,
    maxOccupancy: 2,
    priceEur: 280,
    image: "/images/luxury-deluxe-room-boutique-hotel-marrakech.webp",
    homeName: "Accueil",
    homeUrl: "https://purehousemarrakech.com/fr/",
    roomCrumbName: "Chambres Deluxe",
  });
  return (
    <div className="relative flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLdReplacer(jsonLd),
        }}
      />
      <Navbar path="/deluxe/" second_path="/es/deluxe/" fr_path="/fr/deluxe/" change={true} />
      <Intro />
      <RoomBookingCTA
        roomName="Chambre Deluxe"
        fromPrice="À partir de 280 €"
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
      <Footer path="/deluxe/" second_path="/es/deluxe/" fr_path="/fr/deluxe/" />
    </div>
  );
};

export default page;
