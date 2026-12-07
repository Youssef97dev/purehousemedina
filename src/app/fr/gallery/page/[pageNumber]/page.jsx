import gallery from "@/data/gallery.json";
import Gallery from "../../components/Gallery";
import { IMAGES_PER_PAGE } from "@/lib/constants";

export function generateStaticParams() {
  const totalPages = Math.ceil(gallery.length / IMAGES_PER_PAGE);

  return Array.from({ length: totalPages - 1 }, (_, index) => ({
    pageNumber: String(index + 2),
  }));
}

export async function generateMetadata({ params }) {
  const { pageNumber } = await params;
  const page = Number(pageNumber);
  const totalPages = Math.ceil(gallery.length / IMAGES_PER_PAGE);
  const canonicalUrl = `https://purehousemarrakech.com/fr/gallery/page/${page}/`;

  return {
    title: {
      absolute: `Galerie Photos (Page ${page} sur ${totalPages}) | Pure House Marrakech`,
    },
    description: `Découvrez la page ${page} de la galerie photos du Pure House Marrakech : suites de luxe pour adultes, bassin du patio, hammam traditionnel et toit-terrasse dans la Médina.`,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `https://purehousemarrakech.com/gallery/page/${page}/`,
        fr: canonicalUrl,
        es: `https://purehousemarrakech.com/es/galería/page/${page}/`,
        "x-default": `https://purehousemarrakech.com/gallery/page/${page}/`,
      },
    },
    openGraph: {
      title: `Galerie Photos (Page ${page} sur ${totalPages}) | Pure House Marrakech`,
      description: `Découvrez la page ${page} de la galerie photos du Pure House Marrakech dans la Médina.`,
      url: canonicalUrl,
      siteName: "Pure House Marrakech",
      locale: "fr_FR",
      type: "website",
    },
  };
}

export default async function Page({ params }) {
  const { pageNumber } = await params;

  const page = Number(pageNumber);

  const start = (page - 1) * IMAGES_PER_PAGE;
  const end = start + IMAGES_PER_PAGE;

  const images = gallery.slice(start, end);

  return (
    <Gallery images={images} currentPage={page} totalImages={gallery.length} />
  );
}
