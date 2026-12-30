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
            srcSet="/images/romantic-couple-getaway-medina-marrakech.webp"
          />
          <img
            src="/images/adults-only-luxury-riad-marrakech-pool.webp"
            alt="Adults-only luxury riad suite and courtyard pool at Pure House Marrakech in the Medina."
            title="Adults-Only Luxury Riad in Marrakech Medina — Pure House"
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
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="flex items-center justify-center gap-2 text-xs uppercase tracking-[0.2em] text-stone-200/90">
            <li>
              <Link href="/" className="hover:text-white underline-offset-4 hover:underline">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-white font-medium" aria-current="page">
              Adults Only (18+)
            </li>
          </ol>
        </nav>
        <h1 className="text-4xl md:text-6xl font-serif text-white mb-6 drop-shadow-lg">
          Adults-Only Riad in Marrakech for Couples &amp; Honeymoons
        </h1>
        <p className="text-base md:text-xl text-stone-100 font-light tracking-wide mb-10 drop-shadow-md max-w-2xl mx-auto">
          Strictly 18+ child-free sanctuary in the Medina — 5 minutes from Jemaa el-Fna, with direct rates from €230/night including daily breakfast.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="https://pure-house-marrakech.hotelrunner.com/bv3/search"
            target="_blank"
            rel="noopener"
            className="bg-white text-stone-900 px-6 py-3 uppercase tracking-[0.2em] text-xs md:text-sm hover:bg-stone-100 transition duration-300"
          >
            Check Availability
          </Link>
          <Link
            href="/suites/"
            className="border border-white/80 text-white px-6 py-3 uppercase tracking-[0.2em] text-xs md:text-sm hover:bg-white/15 transition duration-300"
          >
            Explore Suites
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
