import Link from "next/link";
import React from "react";
import Image from "next/image";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";

const Footer = ({ path, second_path, es_path = "/es/" }) => {
  return (
    <footer className="bg-riad_background text-riad_primary px-6 py-10 border-t border-riad_secondary/25">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Navegación del Pie de Página */}
        <nav
          aria-label="Navegación del pie de página"
          className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-[12px] pb-6 border-b border-riad_secondary/25"
        >
          <div>
            <p className="uppercase tracking-[0.2em] text-[10px] text-riad_secondary mb-3">
              Habitaciones
            </p>
            <ul className="space-y-1.5 font-light">
              <li>
                <Link href="/es/estandar/" className="hover:text-riad_secondary transition-colors">
                  Habitaciones Estándar
                </Link>
              </li>
              <li>
                <Link href="/es/deluxe/" className="hover:text-riad_secondary transition-colors">
                  Habitaciones Deluxe
                </Link>
              </li>
              <li>
                <Link href="/es/suites/" className="hover:text-riad_secondary transition-colors">
                  Suites de Lujo
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="uppercase tracking-[0.2em] text-[10px] text-riad_secondary mb-3">
              El Riad
            </p>
            <ul className="space-y-1.5 font-light">
              <li>
                <Link href="/es/solo-adultos/" className="hover:text-riad_secondary transition-colors">
                  Riad Solo Adultos
                </Link>
              </li>
              <li>
                <Link href="/es/galería/" className="hover:text-riad_secondary transition-colors">
                  Galería de Fotos
                </Link>
              </li>
              <li>
                <Link href="/es/sesiones-fotograficas/" className="hover:text-riad_secondary transition-colors">
                  Sesiones Fotográficas
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="uppercase tracking-[0.2em] text-[10px] text-riad_secondary mb-3">
              Diario de Marrakech
            </p>
            <ul className="space-y-1.5 font-light">
              <li>
                <Link href="/es/blog/" className="hover:text-riad_secondary transition-colors">
                  Todas las Guías
                </Link>
              </li>
              <li>
                <Link
                  href="/es/blog/donde-alojarse-medina-marrakech-elegir-riad/"
                  className="hover:text-riad_secondary transition-colors"
                >
                  Dónde alojarse en la Medina
                </Link>
              </li>
              <li>
                <Link
                  href="/es/blog/fin-de-ano-en-marrakech/"
                  className="hover:text-riad_secondary transition-colors"
                >
                  Fin de Año en Marrakech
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
                <Link href="/es/" className="hover:text-riad_secondary transition-colors">
                  Pure House Marrakech (Medina)
                </Link>
              </li>
              <li>
                <Link
                  href="https://purefarmhouse.com/"
                  target="_blank"
                  rel="noopener"
                  className="hover:text-riad_secondary transition-colors"
                >
                  Pure FarmHouse
                </Link>
              </li>
              <li>
                <Link
                  href="https://purehouseonthelake.com/es/"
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
          <Link href="/es/" aria-label="Inicio Pure House Marrakech">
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
              <Link rel="alternate" hrefLang="fr" lang="fr" href={second_path || "/fr/"} className="hover:text-riad_secondary">
                {"FR"}
              </Link>
              <Link rel="alternate" hrefLang="es" lang="es" href={es_path || "/es/"} className="hover:text-riad_secondary">
                {"ES"}
              </Link>
            </div>
          </div>

          {/* Center Section */}
          <div className="text-[12px] text-center text-riad_primary italic">
            <span>
              <FaLocationDot className="inline mr-1" />
              {
                "RIAD PURE HOUSE MARRAKECH 16 Derb Abou El Fdail, Marrakech 40000 Marruecos"
              }
            </span>
          </div>

          {/* Right Section */}
          <div className="flex space-x-4 mt-4 md:mt-0 text-riad_primary">
            <Link
              href="https://www.instagram.com/pure_house_marrakech/"
              aria-label="Pure House Marrakech en Instagram"
              className="hover:text-riad_secondary"
            >
              <FaInstagram />
            </Link>
            <Link
              href="https://wa.me/212682225235"
              aria-label="Contactar con Pure House Marrakech por WhatsApp"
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
