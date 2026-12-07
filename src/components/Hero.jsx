"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import HotelRunnerSearch from "./HotelRunnerSearch";
import heroMobile from "@/data/heroMobile.json";
import heroDesktop from "@/data/heroDesktop.json";

const Hero = () => {
  const [currentIndexDesktop, setCurrentIndexDesktop] = useState(0);
  const [currentIndexMobile, setCurrentIndexMobile] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const desktopInterval = setInterval(() => {
      setCurrentIndexDesktop((prev) => (prev + 1) % heroDesktop.length);
    }, 5000);

    const mobileInterval = setInterval(() => {
      setCurrentIndexMobile((prev) => (prev + 1) % heroMobile.length);
    }, 5000);

    return () => {
      clearInterval(desktopInterval);
      clearInterval(mobileInterval);
    };
  }, []);

  const firstDesktop = heroDesktop[0];
  const firstMobile = heroMobile[0];

  return (
    <section
      id="hero"
      aria-label="Hero Image Carousel"
      className="relative w-full h-screen bg-gray-900 overflow-hidden"
    >
      {/* Slide 0: Single responsive <picture> so only 1 LCP image downloads per viewport */}
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ${
          currentIndexDesktop === 0 ? "lg:opacity-100 lg:z-10" : "lg:opacity-0 lg:z-0"
        } ${
          currentIndexMobile === 0 ? "opacity-100 z-10" : "opacity-0 z-0"
        }`}
      >
        <picture>
          <source media="(min-width: 1024px)" srcSet={firstDesktop.src} />
          <img
            src={firstMobile.src}
            alt={firstDesktop.en.alt}
            title={firstDesktop.en.title}
            fetchPriority="high"
            decoding="async"
            className={`w-full h-full object-cover ${firstDesktop.class}`}
          />
        </picture>
      </div>

      {/* Remaining desktop slides lazy-mounted after hydration */}
      {mounted && (
        <div className="hidden lg:block w-full h-full">
          {heroDesktop.slice(1).map((image, idx) => {
            const index = idx + 1;
            const isActive = index === currentIndexDesktop;
            return (
              <div
                key={image.src}
                className={`absolute inset-0 transition-opacity duration-1000 ${
                  isActive ? "opacity-100 z-10" : "opacity-0 z-0"
                }`}
                aria-hidden={!isActive}
              >
                <Image
                  src={image.src}
                  alt={image.en.alt}
                  title={image.en.title}
                  fill
                  sizes="100vw"
                  className={`object-cover ${image.class}`}
                />
              </div>
            );
          })}
        </div>
      )}

      {/* Remaining mobile slides lazy-mounted after hydration */}
      {mounted && (
        <div className="block lg:hidden w-full h-full">
          {heroMobile.slice(1).map((image, idx) => {
            const index = idx + 1;
            const isActive = index === currentIndexMobile;
            return (
              <div
                key={image.src}
                className={`absolute inset-0 transition-all duration-1000 ${
                  isActive
                    ? "opacity-100 blur-0 scale-100 z-10"
                    : "opacity-0 blur-sm scale-105 z-0"
                }`}
                aria-hidden={!isActive}
              >
                <Image
                  src={image.src}
                  alt={image.en.alt}
                  title={image.en.title}
                  fill
                  sizes="100vw"
                  className={`object-cover ${image.class}`}
                />
              </div>
            );
          })}
        </div>
      )}

      {/* HotelRunner */}
      <div className="absolute top-32 left-1/2 z-40 w-full max-w-6xl -translate-x-1/2 px-4">
        <HotelRunnerSearch />
      </div>

      {/* --- SCROLL DOWN ARROW --- */}
      <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 text-white z-30">
        <a
          href="#about"
          aria-label="Scroll down to About section"
          className="p-3 block"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 animate-bounce drop-shadow-md"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M5 15l7 7 7-7"
            />
          </svg>
        </a>
      </div>
    </section>
  );
};

export default Hero;
