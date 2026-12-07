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
  const canonicalUrl = `https://purehousemarrakech.com/gallery/page/${page}/`;

  return {
    title: {
      absolute: `Photo Gallery (Page ${page} of ${totalPages}) | Pure House Marrakech`,
    },
    description: `Browse page ${page} of the Pure House Marrakech photo gallery: adults-only luxury riad suites, courtyard pool, tadelakt details, hammam, and rooftop terrace in the Medina.`,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: canonicalUrl,
        fr: `https://purehousemarrakech.com/fr/gallery/page/${page}/`,
        es: `https://purehousemarrakech.com/es/galería/page/${page}/`,
        "x-default": canonicalUrl,
      },
    },
    openGraph: {
      title: `Photo Gallery (Page ${page} of ${totalPages}) | Pure House Marrakech`,
      description: `Browse page ${page} of the Pure House Marrakech photo gallery in the Medina.`,
      url: canonicalUrl,
      siteName: "Pure House Marrakech",
      locale: "en_US",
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
