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
    absolute: "Habitaciones Deluxe en Marrakech (Desde 280 €) | Pure House",
  },
  description:
    "Descubre las Habitaciones Deluxe de Pure House Marrakech, riad solo para adultos en la Medina. Cama king-size, baño en tadelakt, climatización y desayuno incluido.",
  alternates: {
    canonical: "https://purehousemarrakech.com/es/deluxe/",
    languages: {
      en: "https://purehousemarrakech.com/deluxe/",
      fr: "https://purehousemarrakech.com/fr/deluxe/",
      es: "https://purehousemarrakech.com/es/deluxe/",
      "x-default": "https://purehousemarrakech.com/deluxe/",
    },
  },
  openGraph: {
    title: "Habitaciones Deluxe en Marrakech | Pure House",
    description:
      "Habitaciones Deluxe en un riad de lujo solo para adultos en la Medina de Marrakech, combinando arquitectura marroquí, confort moderno y privacidad.",
    url: "https://purehousemarrakech.com/es/deluxe/",
    siteName: "Pure House Marrakech",
    locale: "es_ES",
    type: "website",
    images: [
      {
        url: "https://purehousemarrakech.com/images/traditional-moroccan-riad-experience.webp",
        width: 1200,
        height: 800,
        alt: "Habitaciones Deluxe de lujo en Pure House Marrakech",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Habitaciones Deluxe en Marrakech | Pure House",
    description:
      "Descubre las Habitaciones Deluxe de Pure House, un riad de lujo solo para adultos en la Medina de Marrakech.",
    images: [
      "https://purehousemarrakech.com/images/traditional-moroccan-riad-experience.webp",
    ],
  },
};

const benefits = [
  {
    title: "Servicio de traslado desde el aeropuerto",
    description:
      "Un traslado desde el aeropuerto y de un acompañamiento personalizado hasta el riad.",
  },
  {
    title: "Salida tardía",
    description: "Disfruta de una salida más tarde, sujeta a disponibilidad.",
  },
  {
    title: "Pago seguro",
    description:
      "Tu pago se procesa de forma segura a través de nuestro sistema de reservas.",
  },
  {
    title: "Confirmación inmediata",
    description: "Recibe directamente por email la confirmación de tu reserva.",
  },
  {
    title: "Atención personalizada",
    description:
      "Habla directamente con Sara y nuestro equipo antes y durante tu estancia.",
  },
  {
    title: "Asistencia por WhatsApp",
    description:
      "¿Tienes alguna pregunta? Contacta directamente con nuestro equipo por WhatsApp.",
  },
];

const page = () => {
  const jsonLd = getRoomJsonLd({
    url: "https://purehousemarrakech.com/es/deluxe/",
    name: "Habitación Deluxe — Pure House Marrakech",
    description:
      "Habitaciones Deluxe íntimas y cuidadosamente decoradas en Pure House Marrakech, combinando patrimonio de la Medina con confort contemporáneo.",
    bedType: "King",
    numberOfBeds: 1,
    maxOccupancy: 2,
    priceEur: 280,
    image: "/images/luxury-deluxe-room-boutique-hotel-marrakech.webp",
    amenities: [
      "Baño privado con ducha",
      "Wi-Fi",
      "Aire acondicionado con control individual",
      "Secador de pelo",
      "Caja fuerte en la habitación",
      "No se permite fumar",
    ],
    homeName: "Inicio",
    homeUrl: "https://purehousemarrakech.com/es/",
    roomCrumbName: "Habitaciones Deluxe",
  });
  return (
    <div className="relative flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLdReplacer(jsonLd),
        }}
      />
      <Navbar path="/deluxe/" second_path="/fr/deluxe/" es_path="/es/deluxe/" change={true} />
      <Intro />
      <RoomBookingCTA
        roomName="Habitación Deluxe"
        fromPrice="Desde 280 €"
        text="Consulta tus fechas para conocer la mejor tarifa disponible."
        btn="Ver disponibilidad"
        night="noche"
      />
      <WhyBookDirect
        title="Reserva directamente"
        subtitle="¿Por qué reservar directamente con nosotros?"
        text="Disfruta de una experiencia más personalizada al reservar directamente con Pure House Marrakech."
        benefits={benefits}
      />
      <Ameneties />
      <Footer path="/deluxe/" second_path="/fr/deluxe/" es_path="/es/deluxe/" />
    </div>
  );
};

export default page;
