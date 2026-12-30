const fs = require("fs");
const path = require("path");

// Add this helper function
function escapeXML(str) {
  if (!str) return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

const DOMAIN = "https://purehousemarrakech.com";

// Group your images by the page they actually appear on
const sitePages = [
  // --- ENGLISH PAGES ---
  {
    pageUrl: "/gallery/",
    lastmod: "2026-07-27",
    priority: "1.0",
    images: [
      {
        image: "/images/pure-house-marrakech-luxury-riad-courtyard.webp",
        alt: "Elegant courtyard at Pure House Marrakech Riad featuring authentic Moroccan architecture, handcrafted details and a peaceful luxury atmosphere in the Medina of Marrakech.",
        title: "Luxury Courtyard at Pure House Marrakech Riad",
      },
      {
        image: "/images/pure-house-marrakech-luxury-riad-suite.webp",
        alt: "Luxury suite at Pure House Marrakech Riad combining traditional Moroccan craftsmanship, elegant décor and modern comfort for an authentic stay in Marrakech.",
        title: "Luxury Suite at Pure House Marrakech Riad",
      },
      {
        image: "/images/pure-house-marrakech-rooftop-terrace-medina.webp",
        alt: "Rooftop terrace at Pure House Marrakech Riad with panoramic views over the Medina, traditional Moroccan style and an exclusive luxury experience.",
        title: "Rooftop Terrace at Pure House Marrakech Riad",
      },
      {
        image: "/images/romantic-dining-pure-house-riad-marrakech.webp",
        alt: "Romantic dining table setup offering authentic Moroccan cuisine at Pure House, a luxury adults-only riad in the Marrakech Medina",
        title: "Authentic Moroccan Dining at Pure House Marrakech",
      },
      {
        image: "/images/courtyard-plunge-pool-pure-house-marrakech.webp",
        alt: "Guest relaxing by the tranquil courtyard plunge pool at Pure House, an exclusive adults-only luxury riad offering a peaceful oasis in Morocco",
        title: "Tranquil Courtyard Pool Oasis in Marrakech",
      },
      {
        image: "/images/moroccan-interior-design-boutique-hotel-marrakech.webp",
        alt: "Beautifully decorated seating area highlighting traditional Moroccan craftsmanship, wabi-sabi design, and luxury comfort in a Marrakech riad",
        title: "Traditional Moroccan Interior Design at Pure House",
      },
      {
        image:
          "/images/traditional-carved-doors-riad-marrakech-pure-house.webp",
        alt: "Intricately carved traditional Moroccan wooden doors leading to a private luxury guest suite at Pure House Marrakech",
        title: "Traditional Carved Wooden Doors in Marrakech Riad",
      },
      {
        image: "/images/aerial-view-luxury-riad-marrakech-medina.webp",
        alt: "Aerial view of Pure House Marrakech, showcasing the stunning traditional architecture and hidden courtyard of our luxury adults-only riad",
        title: "Aerial View of Pure House Riad in Marrakech",
      },
      {
        image: "/images/tadelakt-bathroom-luxury-riad-marrakech.webp",
        alt: "Minimalist tadelakt bathroom with a copper soaking tub inside a luxury riad suite in Marrakech",
        title: "Traditional Tadelakt Bathroom in Luxury Marrakech Riad",
      },
      {
        image: "/images/traditional-moroccan-riad-carved-door-entrance.webp",
        alt: "Massive, intricately carved traditional wooden door serving as the grand entrance to a luxury riad in the Marrakech Medina",
        title: "Traditional Carved Door Entrance to Marrakech Riad",
      },
      {
        image: "/images/wabi-sabi-interior-riad-marrakech-pure-house.webp",
        alt: "Minimalist wabi sabi interior design with organic textures and traditional Moroccan pottery inside Pure House riad",
        title: "Wabi Sabi Interior Riad in Marrakech",
      },
      {
        image: "/images/pure-house-luxury-riad-marrakech-courtyard-pool.webp",
        alt: "Lush green courtyard featuring a private pool at Pure House Marrakech, a luxury riad in the heart of the Medina",
        title: "Luxury Riad Marrakech with Private Pool - Pure House Medina",
      },
    ],
  },
  {
    pageUrl: "/gallery/page/2/",
    lastmod: "2026-07-03",
    priority: "0.9",
    images: [
      {
        image: "/images/luxury-zellige-tilework-moroccan-riad-pure-house.webp",
        alt: "Close up of intricate and colorful traditional luxury zellige tilework adorning the walls of Pure House boutique hotel in Morocco",
        title: "Luxury Zellige Tilework in Moroccan Boutique Hotel",
      },
      {
        image: "/images/moroccan-luxury-experience-mint-tea-pouring.webp",
        alt: "A staff member pouring traditional Moroccan mint tea from a silver teapot at the luxury Pure House riad",
        title: "Traditional Mint Tea Service in Marrakech Riad",
      },
      {
        image: "/images/luxury-private-riad-medina-exclusive-hire.webp",
        alt: "Spacious, elegantly furnished living room in a luxury private riad available for exclusive hire in the Marrakech Medina",
        title: "Exclusive Hire Luxury Private Riad in Medina",
      },
      {
        image: "/images/luxury-hammam-spa-riad-marrakech-morocco.webp",
        alt: "Private luxury hammam spa with dim lighting and traditional black soap treatments at a boutique hotel in Marrakech",
        title: "Luxury Hammam Spa in Marrakech Riad",
      },
      {
        image: "/images/luxury-accommodation-morocco-pure-house-details.webp",
        alt: "High-end finishing touches including brass fixtures, premium linens, and fresh roses in a luxury hotel suite in Morocco",
        title: "Premium Amenities at Luxury Accommodation in Morocco",
      },
      {
        image: "/images/adults-only-boutique-hotel-marrakech-lounge.webp",
        alt: "Elegant and peaceful lounge area with a cozy fireplace at Pure House, an adults only boutique hotel in Marrakech",
        title: "Peaceful Lounge at Adults Only Marrakech Hotel",
      },
      {
        image: "/images/biophilic-design-hotel-morocco-green-riad.webp",
        alt: "Lush tropical plants and banana trees filling the sunlit courtyard of Pure House, showcasing biophilic design in a Moroccan hotel",
        title: "Biophilic Design Riad in Morocco",
      },
      {
        image: "/images/rooftop-riad-marrakech-atlas-mountain-views.webp",
        alt: "Sunny rooftop terrace at Pure House riad in Marrakech offering panoramic views of the Medina and Atlas Mountains",
        title: "Rooftop Riad Marrakech with Medina Views",
      },
      {
        image: "/images/pure-house-marrakech-terrace-sunset.webp",
        alt: "Interior patio and plunge pool at Pure House Marrakech, a luxury adults-only riad offering a romantic sanctuary in the Medina",
        title: "Luxury Adults-Only Riad Patio - Pure House Marrakech",
      },
      {
        image: "/images/wellness-products-pure-house-bathroom.webp",
        alt: "Clean, modern ensuite bathroom with traditional Moroccan tadelakt finishes and luxury wellness products in a boutique riad",
        title: "Luxury Tadelakt Bathroom in Moroccan Boutique Riad",
      },
      {
        image: "/images/pure-house-rooftop-dining-area.webp",
        alt: "Serene rooftop dining area at Pure House Marrakech where guests enjoy quiet mornings and the charm of the historic Medina",
        title: "Rooftop Dining Area at Luxury Riad Marrakech",
      },
      {
        image: "/images/luxury-travel-marrakech-morocco.webp",
        alt: "Luxury boutique hotel room featuring a plush bed and sitting area, designed for discerning travelers seeking a peaceful stay in Morocco",
        title: "Peaceful Luxury Hotel Room in Marrakech Medina",
      },
    ],
  },
  {
    pageUrl: "/gallery/page/3/",
    lastmod: "2026-07-03",
    priority: "0.9",
    images: [
      {
        image: "/images/aerial-view-pure-house-marrakech-medina.webp",
        alt: "Aerial view of Pure House Marrakech, showcasing the traditional architecture of an exclusive adults-only riad hidden within the Medina",
        title: "Aerial View of Pure House Luxury Riad in Marrakech Medina",
      },
      {
        image: "/images/riad-room-terrace-view-marrakech.webp",
        alt: "Romantic bedroom view overlooking the riad courtyard at night, featuring warm ambient lighting for an intimate honeymoon stay",
        title: "Romantic Night View from Riad Suite in Marrakech",
      },
      {
        image: "/images/spacious-family-suite-pure-house-marrakech.webp",
        alt: "Close-up of a luxurious grand bed with warm lighting, highlighting the romantic and peaceful atmosphere of this adults-only riad",
        title: "Luxurious Bed in Adults Only Marrakech Riad",
      },
      {
        image: "/images/pure-house-marrakech-staircase-design.webp",
        alt: "Refined lounge area and stunning staircase design at Pure House, offering a quiet space for relaxation and authentic Moroccan hospitality",
        title: "Elegant Lounge and Staircase in Moroccan Boutique Hotel",
      },
      {
        image: "/images/luxury-suite-bedroom-pure-house-marrakech.webp",
        alt: "Soft mood lighting in a luxury suite bedroom, creating a sophisticated and romantic haven for adults visiting Marrakech",
        title: "Romantic Luxury Suite Bedroom in Marrakech",
      },
      {
        image: "/images/artistic-details-pure-house-riad-marrakech.webp",
        alt: "Elegant seating corner adorned with artistic Moroccan details, ideal for quiet reading or intimate conversation in a peaceful riad",
        title: "Quiet Reading Corner with Authentic Moroccan Decor",
      },
      {
        image: "/images/peaceful-lounge-adults-only-riad-marrakech.webp",
        alt: "Cozy and peaceful lounge chair surrounded by authentic Moroccan decor, perfect for quiet relaxation in our child-free boutique hotel",
        title: "Peaceful Lounge Area in Marrakech Boutique Hotel",
      },
      {
        image: "/images/pure-house-marrakech-room-amenities.webp",
        alt: "Warmly lit boutique hotel room at Pure House Marrakech, focusing on premium room amenities, ultimate comfort, and romantic aesthetics",
        title: "Premium Room Amenities in Marrakech Luxury Riad",
      },
      {
        image: "/images/cozy-reading-corner-pure-house-marrakech.webp",
        alt: "Premium linens and comfortable bedding in a cozy, quiet adults-only suite located in the heart of the Marrakech Medina",
        title: "Cozy Suite with Premium Bedding in Medina Riad",
      },
      {
        image: "/images/chic-moroccan-lounge-pure-house-marrakech.webp",
        alt: "Spacious chic Moroccan lounge in a luxury suite at Pure House, combining traditional craftsmanship with modern romantic comfort",
        title: "Chic Moroccan Lounge in Luxury Marrakech Suite",
      },
      {
        image: "/images/relaxing-pool-area-pure-house-riad.webp",
        alt: "Refreshing courtyard plunge pool surrounded by lush plants, serving as a quiet oasis for adults to relax away from the bustling city",
        title: "Relaxing Courtyard Pool Oasis in Marrakech Riad",
      },
      {
        image: "/images/riad-marrakech-with-swimming-pool.webp",
        alt: "Tranquil courtyard swimming pool reflecting traditional Moroccan architecture, offering an exclusive child-free riad experience in Marrakech",
        title: "Luxury Riad with Swimming Pool in Marrakech Medina",
      },
    ],
  },
  {
    pageUrl: "/gallery/page/4/",
    lastmod: "2026-07-03",
    priority: "0.9",
    images: [
      {
        image: "/images/pure-house-marrakech-bathroom-design.webp",
        alt: "Luxury walk-in shower featuring high-end wellness amenities, minimalist design, and traditional Moroccan tadelakt walls",
        title: "Luxury Moroccan Bathroom Design with Tadelakt",
      },
      {
        image: "/images/romantic-suite-decor-pure-house-riad.webp",
        alt: "Stylish romantic guest room featuring a comfortable king bed and a bespoke work desk for the modern discerning digital nomad or luxury traveler",
        title: "Romantic Suite Decor in Luxury Boutique Hotel",
      },
      {
        image: "/images/pure-house-marrakech-night-ambiance.webp",
        alt: "Romantic dining area illuminated by warm lantern lighting, perfect for intimate candlelit dinners in a luxury Marrakech riad",
        title: "Romantic Night Ambiance and Dining at Pure House",
      },
      {
        image: "/images/pure-house-marrakech-yoga-pool-space.webp",
        alt: "Peaceful rooftop pool and yoga space illuminated at night, creating the ultimate romantic and serene spot in the Marrakech Medina",
        title: "Rooftop Pool and Serene Yoga Space at Night",
      },
      {
        image: "/images/best-places-to-stay-in-marrakech.webp",
        alt: "High-end bedroom decor in a quiet luxury riad suite, ensuring a restful, deeply romantic, and peaceful night for traveling couples",
        title: "Restful Luxury Bedroom in the Best Marrakech Riad",
      },
      {
        image: "/images/boutique-marrakech.webp",
        alt: "Beautifully designed wabi-sabi interior of a Pure House Marrakech luxury room, highlighting peace, minimalism, and exclusivity",
        title: "Minimalist Boutique Hotel Room Interior in Marrakech",
      },
      {
        image: "/images/boutique-hotel-marrakech.webp",
        alt: "Serene courtyard swimming pool area surrounded by traditional arches at Pure House, a sophisticated haven for adults only",
        title: "Serene Courtyard Pool at Adults Only Boutique Hotel",
      },
      {
        image: "/images/pure-house-marrakech-hospitality-service.webp",
        alt: "Elegant dining setting at Pure House Marrakech, offering authentic Moroccan cuisine, mint tea, and premium hospitality in a quiet atmosphere",
        title: "Authentic Moroccan Hospitality and Dining Service",
      },
      {
        image:
          "/images/traditional-moroccan-breakfast-luxury-riad-poolside.webp",
        alt: "A lavish traditional Moroccan breakfast spread with fresh pastries, mint tea, and fruit served poolside at Pure House Marrakech",
        title: "Moroccan Breakfast by the Pool at Pure House Riad",
      },
    ],
  },
  {
    pageUrl: "/photoshooting/",
    lastmod: "2026-08-18",
    priority: "0.9",
    images: [
      {
        image: "/images/pure-house-marrakech-luxury-boutique-hotel.webp",
        alt: "Beautiful interior spaces of Pure House Marrakech luxury boutique hotel in the Medina",
        title: "Pure House Marrakech Luxury Boutique Hotel",
      },
      {
        image: "/images/pure-house-riad-patio-swimming-pool.webp",
        alt: "Serene patio and refreshing swimming pool at Pure House Marrakech adults-only riad",
        title: "Relaxing Riad Patio and Swimming Pool",
      },
      {
        image: "/images/best-riad-design-pure-house-marrakech.webp",
        alt: "Elegant Moroccan interior design and authentic decor at Pure House Marrakech",
        title: "Beautiful Riad Design at Pure House",
      },
      {
        image: "/images/pure-house-marrakech-architecture-interior.webp",
        alt: "Stunning traditional Moroccan architecture and intricate interior details at Pure House Riad",
        title: "Authentic Moroccan Architecture and Interiors",
      },
      {
        image: "/images/pure-house-marrakech-entrance-door.webp",
        alt: "Traditional carved wooden entrance door welcoming guests to Pure House Marrakech",
        title: "Welcoming Entrance Door of Pure House Marrakech",
      },
    ],
  },
  {
    pageUrl: "/",
    lastmod: "2026-06-02",
    priority: "0.9",
    images: [
      {
        image: "/images/riad-marrakech-with-private-chef.webp",
        alt: "Exclusive culinary experience with a private chef at Pure House Marrakech, a luxury adults-only riad in the Medina.",
        title: "Luxury Riad in Marrakech with Private Chef - Pure House",
      },
      {
        image: "/images/riad-near-koutoubia-mosque.webp",
        alt: "Peaceful and romantic luxury riad ideally located near the iconic Koutoubia Mosque in the heart of Marrakech.",
        title: "Adults-Only Riad Near Koutoubia Mosque Marrakech",
      },
      {
        image: "/images/riad-marrakech-medina.webp",
        alt: "A hidden oasis of luxury and tranquility inside Pure House, a top-rated traditional riad located in the Marrakech Medina.",
        title: "Peaceful Luxury Riad in the Marrakech Medina",
      },
      {
        image: "/images/hotels-in-marrakech.webp",
        alt: "Experience the finest boutique hotel in Marrakech, featuring serene courtyards and exclusive luxury accommodation designed specifically for couples.",
        title: "Top Luxury Boutique Hotel for Couples in Marrakech",
      },
      {
        image: "/images/top-riad-marrakech.webp",
        alt: "Ranked as a top riad in Marrakech, Pure House provides a hidden, child-free oasis perfect for an unforgettable romantic honeymoon getaway.",
        title: "Top Rated Romantic Honeymoon Riad in Marrakech",
      },
      {
        image: "/images/traditional-moroccan-riad-experience.webp",
        alt: "Immerse yourself in an authentic traditional Moroccan riad experience, blending historic Medina architecture with modern luxury and quiet comfort.",
        title: "Traditional Moroccan Riad Experience in Luxury",
      },
      {
        image: "/images/riad-near-jemaa-el-fna.webp",
        alt: "Stay at a peaceful luxury riad perfectly located near Jemaa el-Fna square, offering a quiet oasis in the bustling Marrakech Medina.",
        title: "Peaceful Luxury Riad Near Jemaa el-Fna",
      },
      {
        image: "/images/romantic-riad-for-couples-marrakech.webp",
        alt: "The perfect romantic riad for couples in Marrakech, designed specifically for unforgettable honeymoons and luxury adults-only escapes.",
        title: "Romantic Riad for Couples in Marrakech",
      },
      {
        image: "/images/pure-house-marrakech-riad-medina.webp",
        alt: "Pure House Marrakech, a beautifully restored luxury riad in the Medina featuring stunning architecture and premium Moroccan hospitality.",
        title: "Pure House Luxury Riad in Marrakech Medina",
      },
      {
        image: "/images/exclusive-use-riad-marrakech.webp",
        alt: "Rent our luxury boutique hotel for exclusive use in Marrakech, the ideal private villa experience for luxury retreats in Morocco.",
        title: "Exclusive Use Luxury Riad in Marrakech",
      },
    ],
  },
  {
    pageUrl: "/standard/",
    lastmod: "2026-06-16",
    priority: "0.8",
    images: [
      {
        image: "/images/standard-room-authentic-riad-marrakech-medina.webp",
        alt: "Elegant and cozy standard room featuring authentic Moroccan decor at Pure House, a quiet adults-only riad in the Marrakech Medina.",
        title: "Authentic Standard Room at Pure House Riad Marrakech",
      },
    ],
  },
  {
    pageUrl: "/deluxe/",
    lastmod: "2026-06-16",
    priority: "0.8",
    images: [
      {
        image: "/images/luxury-deluxe-room-boutique-hotel-marrakech.webp",
        alt: "Spacious luxury deluxe room featuring a plush king bed and traditional tadelakt finishes at the exclusive Pure House boutique hotel.",
        title: "Luxury Deluxe Room in Marrakech Boutique Hotel",
      },
    ],
  },
  {
    pageUrl: "/suites/",
    lastmod: "2026-06-16",
    priority: "0.8",
    images: [
      {
        image: "/images/king-suite-honeymoon-riad-marrakech-pure-house.webp",
        alt: "Opulent king suite offering ultimate luxury, premium amenities, and a romantic atmosphere perfect for honeymooners at Pure House Marrakech.",
        title: "Ultimate Luxury King Suite for Honeymoons in Marrakech",
      },
    ],
  },
  {
    pageUrl: "/adults-only/",
    lastmod: "2026-06-16",
    priority: "0.8",
    images: [
      {
        image: "/images/peaceful-rooftop-terrace-pure-house-marrakech.webp",
        alt: "Sun-drenched peaceful rooftop terrace offering panoramic Medina views and a quiet adults-only escape at Pure House Marrakech.",
        title: "Peaceful Rooftop Terrace at Pure House Riad Marrakech",
      },
      {
        image: "/images/romantic-couple-getaway-medina-marrakech.webp",
        alt: "Romantic luxury boutique suite in the heart of the Marrakech Medina, perfectly designed for a tranquil couples getaway at Pure House.",
        title: "Romantic Couples Getaway Suite in Marrakech Medina",
      },
      {
        image: "/images/adults-only-luxury-riad-marrakech-pool.webp",
        alt: "Serene courtyard pool and traditional Moroccan architecture at Pure House, an exclusive adults-only luxury riad in Marrakech.",
        title: "Adults-Only Luxury Riad Pool in Marrakech",
      },
    ],
  },
  {
    pageUrl: "/blog/best-riads-in-marrakech/",
    lastmod: "2026-06-19",
    priority: "0.9",
    images: [
      {
        image: "/images/best-riads-marrakech-medina.webp",
        alt: "A wide-angle look inside a tranquil luxury riad Marrakech, offering a private oasis away from the busy Medina streets.",
        title: "Welcome to Pure House: A Premier Marrakech Riad",
      },
      {
        image: "/images/best-luxury-riads-marrakech-courtyard.webp",
        alt: "A tranquil interior courtyard featuring a central plunge pool and traditional architecture inside one of the best riads in Marrakech.",
        title: "Discover the Best Luxury Riads in Marrakech",
      },
      {
        image: "/images/riad-marrakech-medina-peaceful-sanctuary.webp",
        alt: "A peaceful and quiet riad Marrakech Medina retreat located just steps away from the bustling Jemaa el-Fnaa and local souks.",
        title: "Find Your Silent Sanctuary in the Marrakech Medina",
      },
      {
        image: "/images/pure-house-top-luxury-riad-marrakech.webp",
        alt: "High-end finishes and authentic artisanal Moroccan craftsmanship inside a luxury riad Marrakech suite at Pure House.",
        title: "Pure House Marrakech: A Premium Luxury Riad Experience",
      },
    ],
  },
  {
    pageUrl: "/blog/new-year-in-marrakech/",
    lastmod: "2026-10-17",
    priority: "0.9",
    images: [
      {
        image: "/images/riad-pure-house-marrakech-deluxe-room.webp",
        alt: "Deluxe room with traditional Moroccan décor at Riad Pure House Marrakech",
        title: "New Year's Eve in Marrakech - Pure House Riad",
      },
      {
        image: "/images/riad-pure-house-marrakech-retreat-corridor-pool.webp",
        alt: "Retreat corridor at Riad Pure House Marrakech, leading to the pool",
        title: "Retreat Corridor & Pool – Riad Pure House Marrakech",
      },
      {
        image: "/images/riad-pure-house-marrakech-retreat-room.webp",
        alt: "Peaceful retreat room at Riad Pure House Marrakech",
        title: "Retreat Room – Riad Pure House Marrakech",
      },
      {
        image: "/images/riad-pure-house-marrakech-suite-room.webp",
        alt: "Elegant suite at Riad Pure House Marrakech in the Medina",
        title: "Suite Room – Riad Pure House Marrakech",
      },
      {
        image: "/images/riad-pure-house-marrakech-terrace-pool-view.webp",
        alt: "Terrace with a view over the pool at Riad Pure House Marrakech",
        title: "Terrace & Pool View – Riad Pure House Marrakech",
      },
    ],
  },
  {
    pageUrl: "/blog/where-to-stay-in-marrakech-medina/",
    lastmod: "2026-10-20",
    priority: "0.9",
    images: [
      {
        image:
          "/images/riad-marrakech-medina-courtyard-decorative-pool-table.webp",
        alt: "Riad courtyard with a decorative pool and a table at Riad Pure House Marrakech, Medina",
        title: "Riad Courtyard & Decorative Pool – Pure House Marrakech",
      },
      {
        image: "/images/riad-marrakech-medina-terrace-guest-rooms.webp",
        alt: "Riad terrace overlooking the guest rooms at Riad Pure House Marrakech in the Medina",
        title: "Riad Terrace & Guest Rooms – Pure House Marrakech",
      },
      {
        image:
          "/images/riad-marrakech-medina-terrace-decorative-pool-tables.webp",
        alt: "Riad terrace with a decorative pool and tables at Riad Pure House Marrakech, Medina",
        title: "Riad Terrace with Decorative Pool – Pure House Marrakech",
      },
      {
        image: "/images/riad-marrakech-medina-interior-lounge-table-chair.webp",
        alt: "Traditional Moroccan riad interior with a table and chair, Riad Pure House Marrakech",
        title: "Moroccan Riad Interior – Pure House Marrakech",
      },
    ],
  },
  {
    pageUrl: "/blog/marrakech-winter-spring-guide/",
    lastmod: "2026-12-30",
    priority: "0.9",
    images: [
      {
        image:
          "/images/pure-house-marrakech-quiet-adults-only-riad-courtyard-pool-medina.webp",
        alt: "Sunlit whitewashed courtyard with turquoise plunge pool, trailing greenery, and minimalist lounge seating at Pure House Marrakech, a quiet 18+ adults-only riad in the Medina",
        title: "Quiet 18+ Riad Courtyard & Plunge Pool at Pure House Marrakech",
      },
      {
        image:
          "/images/pure-house-marrakech-riad-boutique-dining-room-winter-escape.webp",
        alt: "Intimate marble dining table for two beneath a wooden pendant lamp inside Pure House Marrakech, ideal for a cozy winter or Valentine's escape in the Marrakech Medina",
        title:
          "Boutique Indoor Dining for Two at Pure House Marrakech | Winter & Valentine's Escape",
      },
      {
        image:
          "/images/pure-house-marrakech-sunny-rooftop-terrace-dining-winter-spring.webp",
        alt: "Long rustic wooden dining table and woven chairs on the sunny whitewashed rooftop terrace with green scalloped umbrellas and cacti at Pure House Marrakech, enjoying clear winter-spring skies",
        title:
          "Sunny Rooftop Terrace Dining at Pure House Marrakech | Winter & Spring Guide",
      },
    ],
  },
  {
    pageUrl: "/blog/marrakech-3-day-itinerary-medina/",
    lastmod: "2026-12-30",
    priority: "0.9",
    images: [
      {
        image:
          "/images/pure-house-marrakech-medina-riad-courtyard-rooftop-terrace.webp",
        alt: "Sunlit natural stone courtyard with wooden French doors, climbing greenery, and cacti leading up to the whitewashed rooftop terrace with a green scalloped umbrella and dining area at Pure House Marrakech",
        title:
          "Sunlit Courtyard & Rooftop Terrace at Pure House Marrakech | Medina Riad",
      },
      {
        image:
          "/images/koutoubia-mosque-marrakech-medina-souk-sunset-3-day-itinerary.jfif",
        alt: "Warm sunset view down a lively Marrakech Medina souk street lined with brass lanterns and Moroccan rugs leading toward the illuminated Koutoubia Mosque minaret",
        title:
          "Koutoubia Mosque & Medina Souk at Sunset | Marrakech 3-Day Itinerary",
      },
      {
        image:
          "/images/mouassine-museum-art-gallery-marrakech-medina-3-day-itinerary.jfif",
        alt: "Interior hallway of the Mouassine Museum in the Marrakech Medina featuring traditional Moroccan zellige tile arches, cedar wood ceilings, terracotta walls, and contemporary artwork",
        title:
          "Mouassine Museum & Art Gallery in the Medina | Marrakech 3-Day Itinerary",
      },
    ],
  },
  {
    pageUrl: "/blog/honeymoon-romantic-riads-marrakech/",
    lastmod: "2026-12-30",
    priority: "0.9",
    images: [
      {
        image:
          "/images/pure-house-marrakech-romantic-couples-suite-evening-lighting.webp",
        alt: "Intimate evening view of a minimalist couples suite at Pure House Marrakech with crisp white bedding, soft warm woven pendant lighting, framed contemporary art, and a dark wood writing desk",
        title:
          "Intimate Minimalist Couples Suite at Evening | Pure House Marrakech",
      },
      {
        image:
          "/images/pure-house-marrakech-luxury-honeymoon-suite-red-bedding-medina.webp",
        alt: "Romantic luxury suite at Pure House Marrakech featuring a raised king bed with deep red bedding, woven pendant lights, warm framed portrait art, and a beige armchair lounge beside wooden French doors",
        title:
          "Luxury Honeymoon Suite with Lounge at Pure House Marrakech | Couples Escape",
      },
      {
        image:
          "/images/pure-house-marrakech-honeymoon-riad-rooftop-sun-loungers.webp",
        alt: "Dark wood rooftop sun loungers with soft cushions, rolled grey towels, white wrought-iron bistro seating, cacti, and a green scalloped umbrella on the quiet 18+ terrace at Pure House Marrakech",
        title:
          "Private Rooftop Sun Loungers at Pure House Marrakech | Romantic 18+ Riad",
      },
    ],
  },
];

// Build the XML structure
let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n`;

// Loop through each page
sitePages.forEach((page) => {
  const lastmod = page.lastmod || new Date().toISOString().split("T")[0];
  xml += `  <url>\n`;
  xml += `    <loc>${DOMAIN}${page.pageUrl}</loc>\n`; // The specific page (e.g., /fr/galerie)
  xml += `    <lastmod>${lastmod}</lastmod>\n`;
  xml += `    <priority>${page.priority}</priority>\n`;

  // Loop through the images on that specific page (current Google Image Sitemap spec: image:loc only)
  page.images.forEach((item) => {
    xml += `    <image:image>\n`;
    xml += `      <image:loc>${escapeXML(
      `${DOMAIN}${item.image}`
    )}</image:loc>\n`;
    xml += `    </image:image>\n`;
  });

  xml += `  </url>\n`;
});

xml += `</urlset>`;

// Save it
fs.writeFileSync(path.join(__dirname, "public", "image-sitemap.xml"), xml);
console.log("✅ Multi-page Image Sitemap generated successfully!");
