/**
 * JSON-LD Structured Data Generator for Pure House Marrakech
 * Creates a single unified @graph containing Organization, WebSite, Hotel, BreadcrumbList, and FAQPage.
 * Validated against Schema.org and Google Rich Results guidelines.
 */

import { homeContent } from "@/data/homeContent";
import { newYearBlogData } from "@/data/newYearBlogData";
import { whereToStayMedinaBlogData } from "@/data/whereToStayMedinaBlogData";
import { blogIndexData } from "@/data/blogIndexData";

export function safeJsonLdReplacer(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function getHomeJsonLd(locale = "en") {
  const content = homeContent[locale] || homeContent.en;
  const baseUrl = "https://purehousemarrakech.com";
  const localizedUrl =
    locale === "en" ? `${baseUrl}/` : `${baseUrl}/${locale}/`;

  // FAQPage mainEntity derived directly from visible FAQ items
  const faqEntities = content.faq.items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  }));

  const graph = [
    // 1. Organization
    {
      "@type": "Organization",
      "@id": `${baseUrl}/#organization`,
      name: "Pure House Marrakech",
      url: baseUrl,
      logo: {
        "@type": "ImageObject",
        "@id": `${baseUrl}/#logo`,
        url: `${baseUrl}/riad/riad-logo-gray.png`,
        caption: "Pure House Marrakech",
      },
      sameAs: [
        "https://www.instagram.com/pure_house_marrakech",
        // TODO: Supply verified Google Business / Google Maps profile URL when confirmed:
        "https://maps.app.goo.gl/KKjtKS4jqiuKYuzm9",
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+212682225235",
          contactType: "reservations",
          availableLanguage: ["en", "fr", "es"],
        },
      ],
    },

    // 2. WebSite
    {
      "@type": "WebSite",
      "@id": `${baseUrl}/#website`,
      url: baseUrl,
      name: "Pure House Marrakech",
      inLanguage: locale,
      publisher: {
        "@id": `${baseUrl}/#organization`,
      },
    },

    // 3. Hotel (with additionalType LodgingBusiness)
    {
      "@type": "Hotel",
      additionalType: "https://schema.org/LodgingBusiness",
      "@id": `${baseUrl}/#hotel`,
      name: "Pure House Marrakech",
      description: content.hotelDescription,
      url: localizedUrl,
      image: [
        `${baseUrl}/images/luxury-riad-marrakech.webp`,
        `${baseUrl}/images/traditional-moroccan-riad-experience.webp`,
        `${baseUrl}/images/top-riad-marrakech.webp`,
        `${baseUrl}/images/riad-marrakech-medina.webp`,
        `${baseUrl}/images/marrakech-riad-with-hammam-and-spa.webp`,
      ],
      telephone: "+212682225235",
      email: "reservations@purehousemarrakech.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "16 Derb Abou El Fdail",
        addressLocality: "Marrakech",
        postalCode: "40000",
        addressCountry: "MA",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 31.625729913736237,
        longitude: -7.986598584656735,
      },
      hasMap: "https://maps.app.goo.gl/KKjtKS4jqiuKYuzm9",
      availableLanguage: ["English", "French", "Spanish"],
      amenityFeature: [
        {
          "@type": "LocationFeatureSpecification",
          name: "Adults only",
          value: true,
        },
        {
          "@type": "LocationFeatureSpecification",
          name: "Swimming pool",
          value: true,
        },
        {
          "@type": "LocationFeatureSpecification",
          name: "Rooftop terrace",
          value: true,
        },
        {
          "@type": "LocationFeatureSpecification",
          name: "Air conditioning",
          value: true,
        },
        {
          "@type": "LocationFeatureSpecification",
          name: "Hammam and spa",
          value: true,
        },
        {
          "@type": "LocationFeatureSpecification",
          name: "Free Wi-Fi",
          value: true,
        },
        {
          "@type": "LocationFeatureSpecification",
          name: "Bar",
          value: true,
        },
        {
          "@type": "LocationFeatureSpecification",
          name: "Vegetarian breakfast",
          value: true,
        },
        {
          "@type": "LocationFeatureSpecification",
          name: "Multilingual staff",
          value: true,
        },
      ],
      priceRange: "From €230 per night",
      checkinTime: "15:00",
      checkoutTime: "12:00",
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        bestRating: "5",
        worstRating: "1",
        reviewCount: "173",
      },
      parentOrganization: {
        "@id": `${baseUrl}/#organization`,
      },
    },

    // 4. FAQPage (Note: Google retired FAQ rich results in May 2026; retained only for semantic parity with visible FAQs)
    {
      "@type": "FAQPage",
      "@id": `${localizedUrl}#faq`,
      mainEntity: faqEntities,
    },
  ];

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function getNewYearBlogJsonLd(locale = "en") {
  const data = newYearBlogData[locale] || newYearBlogData.en;
  const baseUrl = "https://purehousemarrakech.com";
  const postUrl = data.canonicalUrl;

  const faqEntities = data.faq.items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  }));

  const graph = [
    // 1. Organization
    {
      "@type": "Organization",
      "@id": `${baseUrl}/#organization`,
      name: "Pure House Marrakech",
      url: baseUrl,
      logo: {
        "@type": "ImageObject",
        "@id": `${baseUrl}/#logo`,
        url: `${baseUrl}/riad/riad-logo-gray.png`,
        caption: "Pure House Marrakech",
      },
      sameAs: [
        "https://www.instagram.com/pure_house_marrakech",
        "https://maps.app.goo.gl/KKjtKS4jqiuKYuzm9",
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+212682225235",
          contactType: "reservations",
          availableLanguage: ["en", "fr", "es"],
        },
      ],
    },

    // 2. WebSite
    {
      "@type": "WebSite",
      "@id": `${baseUrl}/#website`,
      url: baseUrl,
      name: "Pure House Marrakech",
      inLanguage: locale,
      publisher: {
        "@id": `${baseUrl}/#organization`,
      },
    },

    // 3. Hotel (reused stable entity)
    {
      "@type": "Hotel",
      additionalType: "https://schema.org/LodgingBusiness",
      "@id": `${baseUrl}/#hotel`,
      name: "Pure House Marrakech",
      description:
        "Pure House Marrakech is an adults-only luxury boutique riad nestled in the Marrakech Medina near Jemaa el-Fna, featuring an intimate courtyard pool, traditional hammam, and rooftop terrace.",
      url: baseUrl,
      image: [
        `${baseUrl}/images/riad-pure-house-marrakech-deluxe-room.webp`,
        `${baseUrl}/images/riad-pure-house-marrakech-retreat-corridor-pool.webp`,
        `${baseUrl}/images/riad-pure-house-marrakech-retreat-room.webp`,
        `${baseUrl}/images/riad-pure-house-marrakech-suite-room.webp`,
        `${baseUrl}/images/riad-pure-house-marrakech-terrace-pool-view.webp`,
      ],
      telephone: "+212682225235",
      email: "reservations@purehousemarrakech.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "16 Derb Abou El Fdail",
        addressLocality: "Marrakech",
        postalCode: "40000",
        addressCountry: "MA",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 31.625729913736237,
        longitude: -7.986598584656735,
      },
      hasMap: "https://maps.app.goo.gl/KKjtKS4jqiuKYuzm9",
      availableLanguage: ["English", "French", "Spanish"],
      priceRange: "From €230 per night",
      checkinTime: "15:00",
      checkoutTime: "12:00",
      parentOrganization: {
        "@id": `${baseUrl}/#organization`,
      },
    },

    // 4. BlogPosting
    {
      "@type": "BlogPosting",
      "@id": `${postUrl}#article`,
      isPartOf: {
        "@type": "WebPage",
        "@id": postUrl,
      },
      headline: data.h1,
      description: data.metaDescription,
      image: `${baseUrl}${data.heroImage}`,
      inLanguage: locale,
      mainEntityOfPage: postUrl,
      datePublished: data.publishDate,
      dateModified: data.modifiedDate,
      author: {
        "@id": `${baseUrl}/#organization`,
      },
      publisher: {
        "@id": `${baseUrl}/#organization`,
      },
    },

    // 5. BreadcrumbList
    {
      "@type": "BreadcrumbList",
      "@id": `${postUrl}#breadcrumb`,
      itemListElement: data.breadcrumbs.map((crumb, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: crumb.name,
        item: crumb.url,
      })),
    },

    // 6. FAQPage matching visible FAQ exactly
    {
      "@type": "FAQPage",
      "@id": `${postUrl}#faq`,
      mainEntity: faqEntities,
    },
  ];

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function getWhereToStayBlogJsonLd(locale = "en") {
  const data =
    whereToStayMedinaBlogData[locale] || whereToStayMedinaBlogData.en;
  const baseUrl = "https://purehousemarrakech.com";
  const postUrl = data.canonicalUrl;

  const faqEntities = data.faq.items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  }));

  const graph = [
    // 1. Organization
    {
      "@type": "Organization",
      "@id": `${baseUrl}/#organization`,
      name: "Pure House Marrakech",
      url: baseUrl,
      logo: {
        "@type": "ImageObject",
        "@id": `${baseUrl}/#logo`,
        url: `${baseUrl}/riad/riad-logo-gray.png`,
        caption: "Pure House Marrakech",
      },
      sameAs: [
        "https://www.instagram.com/pure_house_marrakech",
        "https://maps.app.goo.gl/KKjtKS4jqiuKYuzm9",
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+212682225235",
          contactType: "reservations",
          availableLanguage: ["en", "fr", "es"],
        },
      ],
    },

    // 2. WebSite
    {
      "@type": "WebSite",
      "@id": `${baseUrl}/#website`,
      url: baseUrl,
      name: "Pure House Marrakech",
      inLanguage: locale,
      publisher: {
        "@id": `${baseUrl}/#organization`,
      },
    },

    // 3. Hotel
    {
      "@type": "Hotel",
      additionalType: "https://schema.org/LodgingBusiness",
      "@id": `${baseUrl}/#hotel`,
      name: "Pure House Marrakech",
      description:
        "Pure House Marrakech is an adults-only luxury boutique riad nestled in the Marrakech Medina near Jemaa el-Fna, featuring an intimate courtyard pool, traditional hammam, and rooftop terrace.",
      url: baseUrl,
      image: [
        `${baseUrl}/images/riad-marrakech-medina-courtyard-decorative-pool-table.webp`,
        `${baseUrl}/images/riad-marrakech-medina-interior-lounge-table-chair.webp`,
        `${baseUrl}/images/riad-marrakech-medina-terrace-decorative-pool-tables.webp`,
        `${baseUrl}/images/riad-marrakech-medina-terrace-guest-rooms.webp`,
      ],
      telephone: "+212682225235",
      email: "reservations@purehousemarrakech.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "16 Derb Abou El Fdail",
        addressLocality: "Marrakech",
        postalCode: "40000",
        addressCountry: "MA",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 31.625729913736237,
        longitude: -7.986598584656735,
      },
      hasMap: "https://maps.app.goo.gl/KKjtKS4jqiuKYuzm9",
      availableLanguage: ["English", "French", "Spanish"],
      priceRange: "From €230 per night",
      checkinTime: "15:00",
      checkoutTime: "12:00",
      parentOrganization: {
        "@id": `${baseUrl}/#organization`,
      },
    },

    // 4. BlogPosting
    {
      "@type": "BlogPosting",
      "@id": `${postUrl}#article`,
      isPartOf: {
        "@type": "WebPage",
        "@id": postUrl,
      },
      headline: data.h1,
      description: data.metaDescription,
      image: `${baseUrl}${data.heroImage}`,
      inLanguage: locale,
      mainEntityOfPage: postUrl,
      datePublished: data.publishDate,
      dateModified: data.modifiedDate,
      author: {
        "@id": `${baseUrl}/#organization`,
      },
      publisher: {
        "@id": `${baseUrl}/#organization`,
      },
    },

    // 5. BreadcrumbList
    {
      "@type": "BreadcrumbList",
      "@id": `${postUrl}#breadcrumb`,
      itemListElement: data.breadcrumbs.map((crumb, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: crumb.name,
        item: crumb.url,
      })),
    },

    // 6. FAQPage matching visible FAQ exactly
    {
      "@type": "FAQPage",
      "@id": `${postUrl}#faq`,
      mainEntity: faqEntities,
    },
  ];

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function getBlogIndexJsonLd(locale = "en") {
  const content = blogIndexData[locale] || blogIndexData.en;
  const baseUrl = "https://purehousemarrakech.com";
  const pageUrl = content.canonicalUrl;

  const faqEntities = (content.faqItems || []).map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  }));

  const blogPostEntities = content.articles.map((post) => ({
    "@type": "BlogPosting",
    "@id": `${baseUrl}${post.slug}#article`,
    headline: post.title,
    description: post.excerpt,
    url: `${baseUrl}${post.slug}`,
    image: `${baseUrl}${post.image}`,
    inLanguage: post.lang,
    datePublished: post.dateIso,
    dateModified: post.modifiedIso || post.dateIso,
    author: {
      "@type": "Person",
      name: "Sara",
      jobTitle: "Host & Co-founder",
      worksFor: {
        "@id": `${baseUrl}/#organization`,
      },
    },
    publisher: {
      "@id": `${baseUrl}/#organization`,
    },
  }));

  const graph = [
    {
      "@type": "Organization",
      "@id": `${baseUrl}/#organization`,
      name: "Pure House Marrakech",
      url: baseUrl,
      logo: {
        "@type": "ImageObject",
        "@id": `${baseUrl}/#logo`,
        url: `${baseUrl}/riad/riad-logo-gray.png`,
        caption: "Pure House Marrakech",
      },
      sameAs: [
        "https://www.instagram.com/pure_house_marrakech",
        "https://maps.app.goo.gl/KKjtKS4jqiuKYuzm9",
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+212682225235",
          contactType: "reservations",
          availableLanguage: ["en", "fr", "es"],
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${baseUrl}/#website`,
      url: baseUrl,
      name: "Pure House Marrakech",
      description: "Adults-Only Luxury Riad in the Marrakech Medina",
      publisher: {
        "@id": `${baseUrl}/#organization`,
      },
      inLanguage: ["en", "fr", "es"],
    },
    {
      "@type": "CollectionPage",
      "@id": pageUrl,
      url: pageUrl,
      name: content.metaTitle,
      description: content.metaDescription,
      isPartOf: {
        "@id": `${baseUrl}/#website`,
      },
      breadcrumb: {
        "@id": `${pageUrl}#breadcrumb`,
      },
      inLanguage: locale,
    },
    {
      "@type": "Blog",
      "@id": `${pageUrl}#blog`,
      name: content.h1,
      description: content.metaDescription,
      url: pageUrl,
      publisher: {
        "@id": `${baseUrl}/#organization`,
      },
      inLanguage: locale,
      blogPost: blogPostEntities,
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: content.breadcrumbs.map((crumb, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: crumb.name,
        item: crumb.url,
      })),
    },
    {
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: faqEntities,
    },
  ];

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function getRoomJsonLd({
  url,
  name,
  description,
  bedType,
  numberOfBeds = 1,
  maxOccupancy = 2,
  priceEur,
  image,
  amenities = [],
  homeName,
  homeUrl,
  roomCrumbName,
}) {
  const baseUrl = "https://purehousemarrakech.com";
  const imageList = (Array.isArray(image) ? image : [image]).map((img) =>
    img.startsWith("http") ? img : `${baseUrl}${img}`
  );

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HotelRoom",
        "@id": `${url}#room`,
        name,
        description,
        url,
        image: imageList,
        bed: {
          "@type": "BedDetails",
          typeOfBed: bedType,
          numberOfBeds,
        },
        occupancy: {
          "@type": "QuantitativeValue",
          maxValue: maxOccupancy,
        },
        ...(amenities.length > 0
          ? {
              amenityFeature: amenities.map((amenityName) => ({
                "@type": "LocationFeatureSpecification",
                name: amenityName,
                value: true,
              })),
            }
          : {}),
        ...(priceEur
          ? {
              offers: {
                "@type": "Offer",
                priceCurrency: "EUR",
                price: String(priceEur),
                url: "https://pure-house-marrakech.hotelrunner.com/bv3/search",
                availability: "https://schema.org/InStock",
              },
            }
          : {}),
        containedInPlace: {
          "@type": "Hotel",
          "@id": `${baseUrl}/#hotel`,
          name: "Pure House Marrakech",
          url: homeUrl,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: homeName,
            item: homeUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: roomCrumbName,
            item: url,
          },
        ],
      },
    ],
  };
}

export function getAdultsOnlyJsonLd(locale = "en") {
  const baseUrl = "https://purehousemarrakech.com";
  const config = {
    en: {
      url: `${baseUrl}/adults-only/`,
      homeUrl: `${baseUrl}/`,
      homeName: "Home",
      crumbName: "Adults Only",
      name: "Adults-Only Riad in Marrakech for Couples & Honeymoons | Pure House",
      description:
        "Strictly 18+ child-free sanctuary in the Marrakech Medina. Quiet courtyard plunge pool, candlelit rooftop dinners, private hammam & boutique suites designed for couples.",
    },
    fr: {
      url: `${baseUrl}/fr/adults-only/`,
      homeUrl: `${baseUrl}/fr/`,
      homeName: "Accueil",
      crumbName: "Adults Only",
      name: "Riad Réservé aux Adultes à Marrakech pour Couples | Pure House",
      description:
        "Sanctuaire 18+ sans enfants dans la Médina de Marrakech. Piscine paisible, hammam privé, dîners aux chandelles sur le rooftop et suites romantiques.",
    },
    es: {
      url: `${baseUrl}/es/solo-adultos/`,
      homeUrl: `${baseUrl}/es/`,
      homeName: "Inicio",
      crumbName: "Solo Adultos",
      name: "Riad Solo para Adultos en Marrakech para Parejas | Pure House",
      description:
        "Santuario exclusivo para adultos (+18) en la Medina de Marrakech. Piscina tranquila en el patio, hammam privado, cenas en la azotea y suites para parejas.",
    },
  }[locale];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${config.url}#webpage`,
        url: config.url,
        name: config.name,
        description: config.description,
        inLanguage: locale,
        isPartOf: { "@id": `${baseUrl}/#website` },
        about: {
          "@type": "Hotel",
          "@id": `${baseUrl}/#hotel`,
          name: "Pure House Marrakech",
          url: config.homeUrl,
        },
        publisher: {
          "@type": "Organization",
          "@id": `${baseUrl}/#organization`,
          name: "Pure House Marrakech",
          url: baseUrl,
        },
        image: [
          `${baseUrl}/images/peaceful-rooftop-terrace-pure-house-marrakech.webp`,
          `${baseUrl}/images/romantic-couple-getaway-medina-marrakech.webp`,
          `${baseUrl}/images/adults-only-luxury-riad-marrakech-pool.webp`,
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${config.url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: config.homeName, item: config.homeUrl },
          { "@type": "ListItem", position: 2, name: config.crumbName, item: config.url },
        ],
      },
    ],
  };
}

export function getBestRiadsJsonLd() {
  const baseUrl = "https://purehousemarrakech.com";
  const url = `${baseUrl}/blog/best-riads-in-marrakech/`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: "Why a Luxury Riad in the Marrakech Medina Beats Traditional Hotels",
        description:
          "Comparing a luxury Medina riad with traditional hotels in Marrakech: walkability, privacy, courtyard calm, personalized hospitality, and how to choose for your stay.",
        url,
        mainEntityOfPage: url,
        inLanguage: "en",
        datePublished: "2026-06-19",
        dateModified: "2026-12-29",
        author: {
          "@type": "Organization",
          "@id": `${baseUrl}/#organization`,
          name: "Pure House Marrakech",
          url: baseUrl,
        },
        publisher: {
          "@type": "Organization",
          "@id": `${baseUrl}/#organization`,
          name: "Pure House Marrakech",
          url: baseUrl,
          logo: {
            "@type": "ImageObject",
            url: `${baseUrl}/riad/riad-logo-gray.png`,
          },
        },
        image: [
          `${baseUrl}/images/best-riads-marrakech-medina.webp`,
          `${baseUrl}/images/best-luxury-riads-marrakech-courtyard.webp`,
          `${baseUrl}/images/riad-marrakech-medina-peaceful-sanctuary.webp`,
          `${baseUrl}/images/pure-house-top-luxury-riad-marrakech.webp`,
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${baseUrl}/` },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${baseUrl}/blog/` },
          { "@type": "ListItem", position: 3, name: "Medina Riad vs. Hotels", item: url },
        ],
      },
    ],
  };
}

export function getGalleryJsonLd({
  locale = "en",
  url,
  name,
  description,
  images = [],
  homeName,
  homeUrl,
  crumbName,
}) {
  const baseUrl = "https://purehousemarrakech.com";
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ImageGallery",
        "@id": `${url}#gallery`,
        name,
        description,
        url,
        inLanguage: locale,
        image: images.map((img) => {
          const src = typeof img === "string" ? img : img.src;
          return src.startsWith("http") ? src : `${baseUrl}${src}`;
        }),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: homeName, item: homeUrl },
          { "@type": "ListItem", position: 2, name: crumbName, item: url },
        ],
      },
    ],
  };
}

export function getEditorialGuideJsonLd(data, locale = "en") {
  const baseUrl = "https://purehousemarrakech.com";
  const postUrl = data.canonicalUrl;

  const faqEntities = (data.faq?.items || []).map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  }));

  const graph = [
    {
      "@type": "Organization",
      "@id": `${baseUrl}/#organization`,
      name: "Pure House Marrakech",
      url: baseUrl,
      logo: {
        "@type": "ImageObject",
        "@id": `${baseUrl}/#logo`,
        url: `${baseUrl}/riad/riad-logo-gray.png`,
        caption: "Pure House Marrakech",
      },
      sameAs: [
        "https://www.instagram.com/pure_house_marrakech",
        "https://maps.app.goo.gl/KKjtKS4jqiuKYuzm9",
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+212682225235",
          contactType: "reservations",
          availableLanguage: ["en", "fr", "es"],
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${baseUrl}/#website`,
      url: baseUrl,
      name: "Pure House Marrakech",
      inLanguage: locale,
      publisher: { "@id": `${baseUrl}/#organization` },
    },
    {
      "@type": "Hotel",
      additionalType: "https://schema.org/LodgingBusiness",
      "@id": `${baseUrl}/#hotel`,
      name: "Pure House Marrakech",
      description:
        "Pure House Marrakech is an adults-only (18+) luxury boutique riad in the Marrakech Medina, 500 m from Jemaa el-Fna, featuring a courtyard plunge pool, private traditional hammam, and panoramic rooftop terrace.",
      url: baseUrl,
      image: [
        `${baseUrl}/images/pure-house-marrakech-luxury-riad-courtyard.webp`,
        `${baseUrl}/images/pure-house-marrakech-rooftop-terrace-medina.webp`,
        `${baseUrl}/images/king-suite-honeymoon-riad-marrakech-pure-house.webp`,
      ],
      telephone: "+212682225235",
      email: "reservations@purehousemarrakech.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "16 Derb Abou El Fdail",
        addressLocality: "Marrakech",
        postalCode: "40000",
        addressCountry: "MA",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 31.625729913736237,
        longitude: -7.986598584656735,
      },
      hasMap: "https://maps.app.goo.gl/KKjtKS4jqiuKYuzm9",
      availableLanguage: ["English", "French", "Spanish"],
      priceRange: "From €230 per night",
      checkinTime: "15:00",
      checkoutTime: "12:00",
      parentOrganization: { "@id": `${baseUrl}/#organization` },
    },
    {
      "@type": "BlogPosting",
      "@id": `${postUrl}#article`,
      isPartOf: { "@type": "WebPage", "@id": postUrl },
      headline: data.h1,
      description: data.metaDescription,
      image: `${baseUrl}${data.heroImage}`,
      inLanguage: locale,
      mainEntityOfPage: postUrl,
      datePublished: data.publishDate,
      dateModified: data.modifiedDate,
      author: { "@id": `${baseUrl}/#organization` },
      publisher: { "@id": `${baseUrl}/#organization` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${postUrl}#breadcrumb`,
      itemListElement: data.breadcrumbs.map((crumb, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: crumb.name,
        item: crumb.url,
      })),
    },
    ...(faqEntities.length > 0
      ? [
          {
            "@type": "FAQPage",
            "@id": `${postUrl}#faq`,
            mainEntity: faqEntities,
          },
        ]
      : []),
  ];

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
