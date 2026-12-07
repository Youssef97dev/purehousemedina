import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "./Hero";
import SectionSt from "./SectionSt";
import Footer from "@/components/Footer";
import ButtonWtsp from "@/components/ButtonWtsp";
import SectionNd from "./SectionNd";
import { getBestRiadsJsonLd, safeJsonLdReplacer } from "@/lib/jsonLd";

const Loader = () => {
  const jsonLd = getBestRiadsJsonLd();
  return (
    <div className="relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLdReplacer(jsonLd),
        }}
      />
      <Navbar en_path="/blog/best-riads-in-marrakech/" path="/fr/blog/" second_path="/es/blog/" />
      <Hero />
      <SectionSt />
      <SectionNd />
      <Footer en_path="/blog/best-riads-in-marrakech/" path="/fr/blog/" second_path="/es/blog/" />
      <div className="fixed bottom-7 right-6 text-riad_primary z-50">
        <ButtonWtsp />
      </div>
    </div>
  );
};

export default Loader;
