import React from "react";
import Link from "next/link";

const Hero = () => {
  return (
    <section className="relative h-[80vh] w-full flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 w-full h-full">
        <picture>
          <source
            media="(min-width: 1024px)"
            srcSet="/images/best-riads-marrakech-medina.webp"
          />
          <img
            src="/images/best-luxury-riads-marrakech-courtyard.webp"
            alt="Tranquil luxury riad courtyard in the Marrakech Medina at Pure House."
            title="Luxury Medina Riad vs. Traditional Hotels in Marrakech"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-bottom"
          />
        </picture>
        {/* Subtle dark overlay for text readability */}
        <div className="absolute inset-0 bg-stone-900/30"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
        <h1 className="text-4xl  font-serif text-white mb-6 drop-shadow-lg">
          Why a Luxury Riad in the Marrakech Medina Beats Traditional Hotels
        </h1>
        <p className="text-lg  text-stone-100 font-light tracking-wide mb-10 drop-shadow-md">
          Discover what separates standard accommodations from the best riads in
          Marrakech.
        </p>
        <Link
          href="https://pure-house-marrakech.hotelrunner.com/bv3/search"
          className="bg-white text-stone-900 px-4 py-3 uppercase tracking-[0.2em] text-sm hover:bg-stone-900 hover:text-stone-100 font-light transition duration-300"
        >
          Check Availability
        </Link>
      </div>
    </section>
  );
};

export default Hero;
