import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Intro from "./components/Intro";
import Shooting from "./components/Shooting";

export const metadata = {
  title: {
    absolute: "Lieu de Shooting Photo en Riad à Marrakech Médina | Pure House",
  },
  description:
    "Réservez notre riad de luxe dans la Médina de Marrakech pour vos shootings mode, éditoriaux et mariages : lumière naturelle, zelliges, piscine et toit-terrasse.",
  alternates: {
    canonical: "https://purehousemarrakech.com/fr/photoshooting/",
    languages: {
      en: "https://purehousemarrakech.com/photoshooting/",
      fr: "https://purehousemarrakech.com/fr/photoshooting/",
      es: "https://purehousemarrakech.com/es/sesiones-fotograficas/",
      "x-default": "https://purehousemarrakech.com/photoshooting/",
    },
  },
  openGraph: {
    title:
      "Lieu de Shooting Photo à Marrakech | Riad de Luxe | Pure House Medina",
    description:
      "Réservez le lieu de shooting photo idéal à Marrakech. Notre riad de luxe dans la Médina offre une lumière naturelle, des zelliges traditionnels, et un rooftop pour la photographie de mode et de mariage.",
    url: "https://purehousemarrakech.com/fr/photoshooting/",
    siteName: "Pure House Marrakech",
    images: [
      {
        url: "https://purehousemarrakech.com/images/luxury-riad-marrakech.webp",
        width: 1200,
        height: 630,
        alt: "Lieu de shooting photo dans un riad de luxe à Marrakech Médina - Pure House Medina",
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Lieu de Shooting Photo à Marrakech | Riad de Luxe | Pure House Medina",
    description:
      "Réservez le lieu de shooting photo idéal à Marrakech. Une lumière naturelle exceptionnelle et une architecture traditionnelle pour vos shootings.",
    images: [
      "https://purehousemarrakech.com/images/luxury-riad-marrakech.webp",
    ],
  },
};

const page = () => {
  return (
    <div className="relative flex flex-col">
      <Navbar
        path="/photoshooting/"
        second_path="/es/sesiones-fotograficas/"
        fr_path="/fr/photoshooting/"
        change={true}
      />
      <Intro />
      <Shooting />
      <Footer
        path="/photoshooting/"
        second_path="/es/sesiones-fotograficas/"
        fr_path="/fr/photoshooting/"
      />
    </div>
  );
};

export default page;
