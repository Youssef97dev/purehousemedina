import React from "react";
import Navbar from "../../components/Navbar";
import Hero from "./Hero";
import Intro from "./Intro";
import Experience from "./Experience";
import Footer from "../../components/Footer";
import ButtonWtsp from "@/components/ButtonWtsp";
import { getAdultsOnlyJsonLd, safeJsonLdReplacer } from "@/lib/jsonLd";

const Loader = () => {
  const jsonLd = getAdultsOnlyJsonLd("es");
  return (
    <div className="relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLdReplacer(jsonLd),
        }}
      />
      <Navbar path="/adults-only/" second_path="/fr/adults-only/" es_path="/es/solo-adultos/" />
      <Hero />
      <Intro />
      <Experience />
      <Footer path="/adults-only/" second_path="/fr/adults-only/" es_path="/es/solo-adultos/" />
      <div className="fixed bottom-7 right-6 text-riad_primary z-50">
        <ButtonWtsp />
      </div>
    </div>
  );
};

export default Loader;
