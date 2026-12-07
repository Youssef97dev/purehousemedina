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
    absolute: "Habitaciones Estándar en Marrakech (Desde 230 €) | Pure House",
  },
  description:
    "Descubre las Habitaciones Estándar de Pure House Marrakech, un riad de lujo solo para adultos en la Medina. Confort, encanto marroquí, baño privado y desayuno incluido.",
  alternates: {
    canonical: "https://purehousemarrakech.com/es/estandar/",
    languages: {
      en: "https://purehousemarrakech.com/standard/",
      fr: "https://purehousemarrakech.com/fr/standard/",
      es: "https://purehousemarrakech.com/es/estandar/",
      "x-default": "https://purehousemarrakech.com/standard/",
    },
  },
  openGraph: {
    title: "Habitaciones Estándar en Marrakech | Pure House",
    description:
      "Habitaciones Estándar en un riad de lujo solo para adultos en la Medina de Marrakech, combinando encanto marroquí, confort moderno y privacidad.",
    url: "https://purehousemarrakech.com/es/estandar/",
    siteName: "Pure House Marrakech",
    locale: "es_ES",
    type: "website",
    images: [
      {
        url: "https://purehousemarrakech.com/images/traditional-moroccan-riad-experience.webp",
        width: 1200,
        height: 800,
        alt: "Habitación Estándar en Pure House Marrakech",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Habitaciones Estándar en Marrakech | Pure House",
    description:
      "Descubre las Habitaciones Estándar de Pure House, un riad de lujo solo para adultos en la Medina de Marrakech.",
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
    url: "https://purehousemarrakech.com/es/estandar/",
    name: "Habitación Estándar — Pure House Marrakech",
    description:
      "Habitaciones Estándar íntimas y acogedoras en Pure House Marrakech, riad de lujo solo para adultos en la Medina de Marrakech.",
    bedType: "Queen",
    numberOfBeds: 1,
    maxOccupancy: 2,
    priceEur: 230,
    image: "/images/standard-room-authentic-riad-marrakech-medina.webp",
    amenities: [
      "Baño privado con ducha a ras de suelo",
      "Wi-Fi",
      "Aire acondicionado con control individual",
      "Secador de pelo",
      "Caja fuerte en la habitación",
      "No se permite fumar",
    ],
    homeName: "Inicio",
    homeUrl: "https://purehousemarrakech.com/es/",
    roomCrumbName: "Habitaciones Estándar",
  });

  return (
    <div className="relative flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLdReplacer(jsonLd),
        }}
      />
      <Navbar path="/standard/" second_path="/fr/standard/" es_path="/es/estandar/" change={true} />
      <Intro />
      <RoomBookingCTA
        roomName="Habitación Estándar"
        fromPrice="Desde 230 €"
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
      <Footer path="/standard/" second_path="/fr/standard/" es_path="/es/estandar/" />
    </div>
  );
};

export default page;
