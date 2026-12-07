import Gallery from "./Gallery";
import gallery from "@/data/gallery.json";
import { IMAGES_PER_PAGE } from "@/lib/constants";
import { getGalleryJsonLd, safeJsonLdReplacer } from "@/lib/jsonLd";

const Container = () => {
  const page = 1;

  const images = gallery.slice(0, IMAGES_PER_PAGE);

  const jsonLd = getGalleryJsonLd({
    locale: "fr",
    url: "https://purehousemarrakech.com/fr/gallery/",
    name: "Galerie Photos du Riad de Luxe Pure House Marrakech",
    description:
      "Explorez les espaces magnifiquement conçus du Pure House Marrakech. Découvrez les photos de nos chambres de charme pour adultes, de notre piscine paisible, du hammam authentique et de la terrasse ensoleillée.",
    images: gallery,
    homeName: "Accueil",
    homeUrl: "https://purehousemarrakech.com/fr/",
    crumbName: "Galerie Photos",
  });
  return (
    <div className="relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLdReplacer(jsonLd) }}
      />
      <Gallery
        images={images}
        currentPage={page}
        totalImages={gallery.length}
      />
    </div>
  );
};

export default Container;
