"use client";

import React, { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { IoCloseSharp } from "react-icons/io5";
import { FaWhatsapp } from "react-icons/fa";

const POPUP_CONTENT = {
  en: {
    dialogLabel: "New Year's Eve 2027 at Riad Pure House Marrakech",
    closeLabel: "Close popup",
    badge: "New Year's Eve 2027",
    dateText: "December 31, 2026 · 120 € / person",
    imageAlt:
      "New Year's Eve 2027 Gala Dinner Menu at Riad Pure House Marrakech — December 31, 2026",
    imageTitle: "New Year's Eve 2027 — Riad Pure House Marrakech",
    reserveCta: "Reserve on WhatsApp",
    stayCta: "Book Your Stay",
    whatsappMessage:
      "Hello Pure House Marrakech, I would like to reserve for the New Year's Eve 2027 dinner (December 31, 2026).",
  },
  fr: {
    dialogLabel: "Réveillon du Nouvel An 2027 au Riad Pure House Marrakech",
    closeLabel: "Fermer la fenêtre",
    badge: "Réveillon du Nouvel An 2027",
    dateText: "31 Décembre 2026 · 120 € / personne",
    imageAlt:
      "Menu du Réveillon du Nouvel An 2027 au Riad Pure House Marrakech — 31 décembre 2026",
    imageTitle: "Réveillon du Nouvel An 2027 — Riad Pure House Marrakech",
    reserveCta: "Réserver sur WhatsApp",
    stayCta: "Réserver votre séjour",
    whatsappMessage:
      "Bonjour Pure House Marrakech, je souhaite réserver pour le dîner du Réveillon du Nouvel An 2027 (31 décembre 2026).",
  },
  es: {
    dialogLabel: "Nochevieja 2027 en Riad Pure House Marrakech",
    closeLabel: "Cerrar ventana",
    badge: "Nochevieja 2027",
    dateText: "31 de Diciembre de 2026 · 120 € / persona",
    imageAlt:
      "Menú de Cena de Nochevieja 2027 en Riad Pure House Marrakech — 31 de diciembre de 2026",
    imageTitle: "Nochevieja 2027 — Riad Pure House Marrakech",
    reserveCta: "Reservar por WhatsApp",
    stayCta: "Reservar tu estancia",
    whatsappMessage:
      "Hola Pure House Marrakech, me gustaría reservar para la cena de Nochevieja 2027 (31 de diciembre de 2026).",
  },
};

const WHATSAPP_NUMBER = "212682225235";
const POPUP_EXPIRY_ISO = "2027-01-01T00:00:00Z";
const POPUP_DISMISSED_KEY = "purehouse_nye2027_popup_dismissed";

const NewYearPopup = ({ locale = "en" }) => {
  const [isOpen, setIsOpen] = useState(false);
  const content = POPUP_CONTENT[locale] || POPUP_CONTENT.en;

  const handleClose = useCallback(() => {
    setIsOpen(false);
    try {
      window.sessionStorage.setItem(POPUP_DISMISSED_KEY, "1");
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }, []);

  useEffect(() => {
    if (Date.now() >= Date.parse(POPUP_EXPIRY_ISO)) {
      return;
    }

    try {
      if (window.sessionStorage.getItem(POPUP_DISMISSED_KEY) === "1") {
        return;
      }
    } catch {
      // Ignore storage errors in restricted browsing modes
    }

    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 3500);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        handleClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleClose]);

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    content.whatsappMessage
  )}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={content.dialogLabel}
          onClick={handleClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/80 px-3 py-4 backdrop-blur-sm sm:px-6"
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.9, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 18 }}
            transition={{
              duration: 0.55,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative w-full max-w-4xl max-h-[92dvh] overflow-y-auto rounded-sm border border-[#c9a45c]/50 bg-[#120d09] shadow-[0_30px_90px_-15px_rgba(0,0,0,0.9),0_0_45px_rgba(201,164,92,0.2)]"
          >
            {/* Subtle top gold hairline accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] bg-gradient-to-r from-transparent via-[#e5c781] to-transparent opacity-80"
            />

            {/* Close button */}
            <motion.button
              type="button"
              onClick={handleClose}
              aria-label={content.closeLabel}
              whileHover={{ scale: 1.08, rotate: 90 }}
              whileTap={{ scale: 0.94 }}
              transition={{ duration: 0.25 }}
              className="absolute right-3 top-3 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-[#c9a45c]/60 bg-black/70 text-[#f3dfb0] backdrop-blur-sm transition-colors hover:bg-[#c9a45c] hover:text-[#120d09]"
            >
              <IoCloseSharp size={20} />
            </motion.button>

            {/* Poster image with subtle reveal & light sheen */}
            <div className="relative w-full overflow-hidden bg-[#120d09]">
              <motion.div
                initial={{ scale: 1.04, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image
                  src="/riad/nouvel-an-riad-marrakech.jpeg"
                  alt={content.imageAlt}
                  title={content.imageTitle}
                  width={1600}
                  height={800}
                  sizes="(max-width: 768px) 95vw, 896px"
                  className="block h-auto w-full select-none object-contain"
                />
              </motion.div>

              {/* One-time subtle golden shimmer sweep on entrance */}
              <motion.div
                aria-hidden="true"
                initial={{ x: "-120%", opacity: 0 }}
                animate={{ x: "140%", opacity: [0, 0.35, 0] }}
                transition={{
                  delay: 0.45,
                  duration: 1.35,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-[#f5dc9c]/40 to-transparent"
              />
            </div>

            {/* Slim localized action bar */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.45, ease: "easeOut" }}
              className="flex flex-col items-center justify-between gap-3 border-t border-[#c9a45c]/30 bg-gradient-to-b from-[#1a130c] to-[#110c08] px-4 py-3.5 sm:flex-row sm:px-6"
            >
              <div className="text-center sm:text-left">
                <p className="text-[11px] uppercase tracking-[0.25em] text-[#d8b56c]">
                  {content.badge}
                </p>
                <p className="mt-0.5 text-xs font-light tracking-wider text-[#e4e0dc]/85">
                  {content.dateText}
                </p>
              </div>

              <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center sm:gap-3">
                <Link
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleClose}
                  className="flex items-center justify-center gap-2 bg-[#c9a45c] px-5 py-2.5 text-[11px] uppercase tracking-[0.18em] text-[#120d09] transition-all duration-300 hover:bg-[#dfc07c]"
                >
                  <FaWhatsapp size={15} />
                  <span>{content.reserveCta}</span>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default NewYearPopup;
