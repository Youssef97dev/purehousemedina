import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Intro from "./components/Intro";
import Shooting from "./components/Shooting";

export const metadata = {
  title: {
    absolute: "Private Riad Photoshoot Location in Marrakech Medina | Pure House",
  },
  description:
    "Hire our minimalist wabi-sabi riad in Marrakech for fashion editorials, brand campaigns & elopement shoots. Natural courtyard light, emerald pool, zellige & rooftop access.",
  alternates: {
    canonical: "https://purehousemarrakech.com/photoshooting/",
    languages: {
      en: "https://purehousemarrakech.com/photoshooting/",
      fr: "https://purehousemarrakech.com/fr/photoshooting/",
      es: "https://purehousemarrakech.com/es/sesiones-fotograficas/",
      "x-default": "https://purehousemarrakech.com/photoshooting/",
    },
  },
  openGraph: {
    title: "Private Riad Photoshoot Location in Marrakech Medina | Pure House",
    description:
      "Hire our minimalist wabi-sabi riad in Marrakech for fashion editorials, brand campaigns & elopement shoots. Natural courtyard light, emerald pool, zellige & rooftop access.",
    url: "https://purehousemarrakech.com/photoshooting/",
    siteName: "Pure House Marrakech",
    images: [
      {
        url: "https://purehousemarrakech.com/images/luxury-riad-marrakech.webp",
        width: 1200,
        height: 630,
        alt: "Luxury riad photoshoot location in Marrakech Medina - Pure House Medina",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Photoshoot Location in Marrakech | Luxury Riad Studio | Pure House",
    description:
      "Book the ultimate photoshoot location in Marrakech. Stunning natural light, traditional architecture, and a rooftop for fashion photography.",
    images: [
      "https://purehousemarrakech.com/images/luxury-riad-marrakech.webp",
    ],
  },
};

const page = () => {
  return (
    <div className="relative flex flex-col">
      <Navbar
        en_path="/photoshooting/"
        path="/fr/photoshooting/"
        second_path="/es/sesiones-fotograficas/"
        change={true}
      />
      <Intro />
      <Shooting />
      <Footer
        en_path="/photoshooting/"
        path="/fr/photoshooting/"
        second_path="/es/sesiones-fotograficas/"
      />
    </div>
  );
};

export default page;
