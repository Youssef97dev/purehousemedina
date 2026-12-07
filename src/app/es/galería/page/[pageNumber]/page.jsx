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
  const canonicalUrl = `https://purehousemarrakech.com/es/galería/page/${page}/`;

  return {
    title: {
      absolute: `Galería de Fotos (Página ${page} de ${totalPages}) | Pure House Marrakech`,
    },
    description: `Explora la página ${page} de la galería de Pure House Marrakech: suites solo para adultos, piscina en el patio, hammam tradicional y terraza en la azotea en la Medina.`,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `https://purehousemarrakech.com/gallery/page/${page}/`,
        fr: `https://purehousemarrakech.com/fr/gallery/page/${page}/`,
        es: canonicalUrl,
        "x-default": `https://purehousemarrakech.com/gallery/page/${page}/`,
      },
    },
    openGraph: {
      title: `Galería de Fotos (Página ${page} de ${totalPages}) | Pure House Marrakech`,
      description: `Explora la página ${page} de la galería de Pure House Marrakech en la Medina.`,
      url: canonicalUrl,
      siteName: "Pure House Marrakech",
      locale: "es_ES",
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
