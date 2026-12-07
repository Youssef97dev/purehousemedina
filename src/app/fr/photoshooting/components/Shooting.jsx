import Image from "next/image";
import shooting from "@/data/shooting.json";
import { getGalleryJsonLd, safeJsonLdReplacer } from "@/lib/jsonLd";

const GalleryVideo = [
  {
    video: "/videos/stay-at-pure-house-marrakech-reviews.mp4",
  },
  {
    video: "/videos/pure-house-marrakech-clean-design.mp4",
  },
];

const Shooting = () => {
  const jsonLd = getGalleryJsonLd({
    locale: "fr",
    url: "https://purehousemarrakech.com/fr/photoshooting/",
    name: "Photographie Lifestyle et Ambiance - Pure House Marrakech",
    description:
      "Découvrez l'élégance et l'atmosphère exclusive du Pure House Marrakech à travers une série de photographies lifestyle dans notre riad réservé aux adultes.",
    images: shooting,
    homeName: "Accueil",
    homeUrl: "https://purehousemarrakech.com/fr/",
    crumbName: "Séance photo",
  });
  return (
    <section className="px-6 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLdReplacer(jsonLd),
        }}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
        {shooting.map((image, index) => (
          <figure key={image.src}>
            <Image
              src={image.src}
              alt={image.alt.fr}
              title={image.title.fr}
              width={900}
              height={1200}
              priority={index < 2}
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 33vw, 25vw"
              className="rounded-sm w-full h-full aspect-[3/4] object-cover"
            />

            <figcaption className="sr-only">{image.title.fr}</figcaption>
          </figure>
        ))}
        {GalleryVideo.map((category, index) => (
          <div key={index} className="flex flex-col">
            <div className="relative w-full h-[65vh]">
              <video
                src={category.video}
                preload="metadata"
                autoPlay
                muted
                loop
                playsInline
                className="object-cover w-full h-full"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Shooting;
