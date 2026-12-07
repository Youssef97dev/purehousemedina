import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Intro from "./components/Intro";
import Shooting from "./components/Shooting";

export const metadata = {
  title: {
    absolute: "Sesiones Fotográficas en Riad de Lujo en Marrakech | Pure House",
  },
  description:
    "Descubre Pure House Marrakech como escenario privado para sesiones fotográficas exclusivas en la Medina: bodas, editoriales, moda y lifestyle con luz natural.",
  alternates: {
    canonical: "https://purehousemarrakech.com/es/sesiones-fotograficas/",
    languages: {
      en: "https://purehousemarrakech.com/photoshooting/",
      fr: "https://purehousemarrakech.com/fr/photoshooting/",
      es: "https://purehousemarrakech.com/es/sesiones-fotograficas/",
      "x-default": "https://purehousemarrakech.com/photoshooting/",
    },
  },
  openGraph: {
    title: "Sesiones Fotográficas en Marrakech | Pure House",
    description:
      "Un escenario privado y elegante para sesiones fotográficas exclusivas en Marrakech. Descubre Pure House, un riad boutique de lujo solo para adultos en la Medina.",
    url: "https://purehousemarrakech.com/es/sesiones-fotograficas/",
    siteName: "Pure House Marrakech",
    locale: "es_ES",
    type: "website",
    images: [
      {
        url: "https://purehousemarrakech.com/images/traditional-moroccan-riad-experience.webp",
        width: 1200,
        height: 800,
        alt: "Escenario de lujo para sesiones fotográficas en Pure House Marrakech",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sesiones Fotográficas en Marrakech | Pure House",
    description:
      "Descubre Pure House Marrakech como escenario privado para sesiones fotográficas exclusivas, editoriales, bodas y fotografía de lifestyle.",
    images: [
      "https://purehousemarrakech.com/images/traditional-moroccan-riad-experience.webp",
    ],
  },
};

const page = () => {
  return (
    <div className="relative flex flex-col">
      <Navbar
        path="/photoshooting/"
        second_path="/fr/photoshooting/"
        es_path="/es/sesiones-fotograficas/"
        change={true}
      />
      <Intro />
      <Shooting />
      <Footer
        path="/photoshooting/"
        second_path="/fr/photoshooting/"
        es_path="/es/sesiones-fotograficas/"
      />
    </div>
  );
};

export default page;
