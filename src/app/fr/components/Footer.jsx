import Link from "next/link";
import React from "react";
import Image from "next/image";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";

const Footer = ({ path, second_path, fr_path = "/fr/" }) => {
  return (
    <footer className="bg-riad_background text-riad_primary px-6 py-10 border-t border-riad_secondary/25">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Navigation Pied de Page */}
        <nav
          aria-label="Navigation pied de page"
          className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-[12px] pb-6 border-b border-riad_secondary/25"
        >
          <div>
            <p className="uppercase tracking-[0.2em] text-[10px] text-riad_secondary mb-3">
              Hébergements
            </p>
            <ul className="space-y-1.5 font-light">
              <li>
                <Link href="/fr/standard/" className="hover:text-riad_secondary transition-colors">
                  Chambres Standard
                </Link>
              </li>
              <li>
                <Link href="/fr/deluxe/" className="hover:text-riad_secondary transition-colors">
                  Chambres Deluxe
                </Link>
              </li>
              <li>
                <Link href="/fr/suites/" className="hover:text-riad_secondary transition-colors">
                  Suites de Luxe
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="uppercase tracking-[0.2em] text-[10px] text-riad_secondary mb-3">
              Le Riad
            </p>
            <ul className="space-y-1.5 font-light">
              <li>
                <Link href="/fr/adults-only/" className="hover:text-riad_secondary transition-colors">
                  Séjour Adults Only
                </Link>
              </li>
              <li>
                <Link href="/fr/gallery/" className="hover:text-riad_secondary transition-colors">
                  Galerie Photos
                </Link>
              </li>
              <li>
                <Link href="/fr/photoshooting/" className="hover:text-riad_secondary transition-colors">
                  Lieu de Shooting Photo
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="uppercase tracking-[0.2em] text-[10px] text-riad_secondary mb-3">
              Journal de Marrakech
            </p>
            <ul className="space-y-1.5 font-light">
              <li>
                <Link href="/fr/blog/" className="hover:text-riad_secondary transition-colors">
                  Tous nos Guides
                </Link>
              </li>
              <li>
                <Link
                  href="/fr/blog/ou-loger-medina-marrakech-choisir-riad/"
                  className="hover:text-riad_secondary transition-colors"
                >
                  Où dormir dans la Médina
                </Link>
              </li>
              <li>
                <Link
                  href="/fr/blog/nouvel-an-a-marrakech/"
                  className="hover:text-riad_secondary transition-colors"
                >
                  Nouvel An à Marrakech
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="uppercase tracking-[0.2em] text-[10px] text-riad_secondary mb-3">
              Pure House Collection
            </p>
            <ul className="space-y-1.5 font-light">
              <li>
                <Link href="/fr/" className="hover:text-riad_secondary transition-colors">
                  Pure House Marrakech (Médina)
                </Link>
              </li>
              <li>
                <Link
                  href="https://purefarmhouse.com/fr/"
                  target="_blank"
                  rel="noopener"
                  className="hover:text-riad_secondary transition-colors"
                >
                  Pure FarmHouse
                </Link>
              </li>
              <li>
                <Link
                  href="https://purehouseonthelake.com/fr/"
                  target="_blank"
                  rel="noopener"
                  className="hover:text-riad_secondary transition-colors"
                >
                  Pure House On The Lake
                </Link>
              </li>
            </ul>
          </div>
        </nav>

        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          {/* Left Section */}
          <Link href="/fr/" aria-label="Accueil Pure House Marrakech">
            <Image
              src="/riad/riad-logo-gray.png"
              alt="Pure House Marrakech"
              width={100}
              height={100}
              className="object-cover w-40"
            />
          </Link>

          <div className="flex flex-col justify-center items-center md:items-start space-y-2 text-[12px] text-riad_primary">
            <span>
              <Link
                href="mailto:reservations@purehousemarrakech.com"
                className="underline"
              >
                reservations@purehousemarrakech.com
              </Link>
            </span>
            <span>+212 6 82 22 52 35</span>
            <div className="w-full flex justify-center items-center gap-4 lg:hidden text-[14px] font-light">
              <Link rel="alternate" hrefLang="en" lang="en" href={path || "/"} className="hover:text-riad_secondary">
                {"EN"}
              </Link>
              <Link rel="alternate" hrefLang="fr" lang="fr" href={fr_path || "/fr/"} className="hover:text-riad_secondary">
                {"FR"}
              </Link>
              <Link rel="alternate" hrefLang="es" lang="es" href={second_path || "/es/"} className="hover:text-riad_secondary">
                {"ES"}
              </Link>
            </div>
          </div>

          {/* Center Section */}
          <div className="text-[12px] text-center text-riad_primary italic">
            <span>
              <FaLocationDot className="inline mr-1" />
              {
                "RIAD PURE HOUSE MARRAKECH 16 Derb Abou El Fdail, Marrakech 40000 Maroc"
              }
            </span>
          </div>

          {/* Right Section */}
          <div className="flex space-x-4 mt-4 md:mt-0 text-riad_primary">
            <Link
              href="https://www.instagram.com/pure_house_marrakech/"
              aria-label="Pure House Marrakech sur Instagram"
              className="hover:text-riad_secondary"
            >
              <FaInstagram />
            </Link>
            <Link
              href="https://wa.me/212682225235"
              aria-label="Contacter Pure House Marrakech sur WhatsApp"
              className="hover:text-riad_secondary"
            >
              <FaWhatsapp />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
