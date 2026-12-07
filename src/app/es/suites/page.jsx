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
    absolute: "Suites de Lujo para Parejas en Marrakech (Desde 330 €) | Pure House",
  },
  description:
    "Descubre las Suites de Lujo de Pure House Marrakech, riad boutique solo para adultos en la Medina. Espacios amplios para dos, cama king-size y máxima privacidad.",
  alternates: {
    canonical: "https://purehousemarrakech.com/es/suites/",
    languages: {
      en: "https://purehousemarrakech.com/suites/",
      fr: "https://purehousemarrakech.com/fr/suites/",
      es: "https://purehousemarrakech.com/es/suites/",
      "x-default": "https://purehousemarrakech.com/suites/",
    },
  },
  openGraph: {
    title: "Suites de Lujo en Marrakech | Pure House",
    description:
      "Suites amplias y elegantes para dos en Pure House Marrakech, un riad boutique de lujo solo para adultos en la Medina.",
    url: "https://purehousemarrakech.com/es/suites/",
    siteName: "Pure House Marrakech",
    locale: "es_ES",
    type: "website",
    images: [
      {
        url: "https://purehousemarrakech.com/images/king-suite-honeymoon-riad-marrakech-pure-house.webp",
        width: 1200,
        height: 800,
        alt: "Suite de lujo en Pure House Marrakech",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Suites de Lujo en Marrakech | Pure House",
    description:
      "Descubre las suites de lujo de Pure House Marrakech, un riad boutique solo para adultos en la Medina.",
    images: [
      "https://purehousemarrakech.com/images/king-suite-honeymoon-riad-marrakech-pure-house.webp",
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
    url: "https://purehousemarrakech.com/es/suites/",
    name: "Suite de Lujo — Pure House Marrakech",
    description:
      "Suite de lujo espaciosa y elegante para dos personas en Pure House Marrakech, riad boutique solo para adultos en la Medina.",
    bedType: "King",
    numberOfBeds: 1,
    maxOccupancy: 2,
    priceEur: 330,
    image: "/images/king-suite-honeymoon-riad-marrakech-pure-house.webp",
    amenities: [
      "Baño privado con ducha",
      "Wi-Fi",
      "Aire acondicionado con control individual",
      "Secador de pelo",
      "Caja fuerte en la habitación",
      "Smart TV con servicios de streaming",
      "Smartphone local gratuito",
      "Ropa de cama de alta calidad",
      "No se permite fumar",
    ],
    homeName: "Inicio",
    homeUrl: "https://purehousemarrakech.com/es/",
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
      <Navbar path="/suites/" second_path="/fr/suites/" es_path="/es/suites/" change={true} />
      <Intro />
      <RoomBookingCTA
        roomName="Suite"
        fromPrice="Desde 330 €"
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
      <Footer path="/suites/" second_path="/fr/suites/" es_path="/es/suites/" />
    </div>
  );
};

export default page;
