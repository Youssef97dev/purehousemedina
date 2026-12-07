import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";

const Footer = ({ path, second_path, en_path = "/" }) => {
  return (
    <footer className="bg-riad_background text-riad_primary px-6 py-10 border-t border-riad_secondary/25">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Crawlable Site Navigation */}
        <nav
          aria-label="Footer navigation"
          className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-[12px] pb-6 border-b border-riad_secondary/25"
        >
          <div>
            <p className="uppercase tracking-[0.2em] text-[10px] text-riad_secondary mb-3">
              Accommodations
            </p>
            <ul className="space-y-1.5 font-light">
              <li>
                <Link href="/standard/" className="hover:text-riad_secondary transition-colors">
                  Standard Rooms
                </Link>
              </li>
              <li>
                <Link href="/deluxe/" className="hover:text-riad_secondary transition-colors">
                  Deluxe Rooms
                </Link>
              </li>
              <li>
                <Link href="/suites/" className="hover:text-riad_secondary transition-colors">
                  Luxury Suites
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="uppercase tracking-[0.2em] text-[10px] text-riad_secondary mb-3">
              The Riad
            </p>
            <ul className="space-y-1.5 font-light">
              <li>
                <Link href="/adults-only/" className="hover:text-riad_secondary transition-colors">
                  Adults-Only Experience
                </Link>
              </li>
              <li>
                <Link href="/gallery/" className="hover:text-riad_secondary transition-colors">
                  Photo Gallery
                </Link>
              </li>
              <li>
                <Link href="/photoshooting/" className="hover:text-riad_secondary transition-colors">
                  Photoshooting Location
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="uppercase tracking-[0.2em] text-[10px] text-riad_secondary mb-3">
              Marrakech Journal
            </p>
            <ul className="space-y-1.5 font-light">
              <li>
                <Link href="/blog/" className="hover:text-riad_secondary transition-colors">
                  All Travel Guides
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/where-to-stay-in-marrakech-medina/"
                  className="hover:text-riad_secondary transition-colors"
                >
                  Where to Stay in the Medina
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/new-year-in-marrakech/"
                  className="hover:text-riad_secondary transition-colors"
                >
                  New Year&apos;s Eve in Marrakech
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/best-riads-in-marrakech/"
                  className="hover:text-riad_secondary transition-colors"
                >
                  Medina Riad vs. Hotels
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
                <Link href="/" className="hover:text-riad_secondary transition-colors">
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
                  href="https://purehouseonthelake.com/"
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

        {/* Brand, Contact, Address & Social */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <Link href="/" aria-label="Pure House Marrakech Home">
            <Image
              src="/riad/riad-logo-gray.png"
              alt="Pure House Marrakech"
              width={100}
              height={100}
              className="object-cover w-40"
            />
          </Link>

          {/* Left Section */}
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
              <Link rel="alternate" hrefLang="en" lang="en" href={en_path || "/"} className="hover:text-riad_secondary">
                {"EN"}
              </Link>
              <Link rel="alternate" hrefLang="fr" lang="fr" href={path || "/fr/"} className="hover:text-riad_secondary">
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
                "RIAD PURE HOUSE MARRAKECH 16 Derb Abou El Fdail, Marrakech 40000 Morocco"
              }
            </span>
          </div>

          {/* Right Section */}
          <div className="flex space-x-4 mt-4 md:mt-0 text-riad_primary">
            <Link
              href="https://www.instagram.com/pure_house_marrakech"
              aria-label="Pure House Marrakech on Instagram"
              className="hover:text-riad_secondary"
            >
              <FaInstagram />
            </Link>
            <Link
              href="https://wa.me/212682225235"
              aria-label="Contact Pure House Marrakech on WhatsApp"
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
