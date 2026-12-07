import Container from "./components/Container";

export const metadata = {
  title: {
    absolute: "Galería de Fotos — Patio, Suites y Azotea | Pure House Marrakech",
  },
  description:
    "Explora la galería de Pure House Marrakech, un riad boutique de lujo solo para adultos en la Medina. Descubre nuestras habitaciones, patios, piscina, hammam y terraza con vistas a Marrakech.",
  alternates: {
    canonical: "https://purehousemarrakech.com/es/galería/",
    languages: {
      en: "https://purehousemarrakech.com/gallery/",
      fr: "https://purehousemarrakech.com/fr/gallery/",
      es: "https://purehousemarrakech.com/es/galería/",
      "x-default": "https://purehousemarrakech.com/gallery/",
    },
  },
  openGraph: {
    title: "Galería de Fotos — Patio, Suites y Azotea | Pure House Marrakech",
    description:
      "Descubre en imágenes Pure House Marrakech, un riad de lujo solo para adultos en la Medina, con habitaciones elegantes, piscina, hammam y terraza panorámica.",
    url: "https://purehousemarrakech.com/es/galería/",
    siteName: "Pure House Marrakech",
    locale: "es_ES",
    type: "website",
    images: [
      {
        url: "https://purehousemarrakech.com/images/traditional-moroccan-riad-experience.webp",
        width: 1200,
        height: 800,
        alt: "Pure House Marrakech, riad de lujo solo para adultos en la Medina",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Galería | Pure House Marrakech",
    description:
      "Explora las imágenes de Pure House Marrakech, un riad boutique de lujo solo para adultos en la Medina de Marrakech.",
    images: [
      "https://purehousemarrakech.com/images/traditional-moroccan-riad-experience.webp",
    ],
  },
};

const page = () => {
  return <Container />;
};

export default page;
