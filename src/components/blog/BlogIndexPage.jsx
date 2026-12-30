"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaSearch,
  FaClock,
  FaCalendarAlt,
  FaArrowRight,
  FaTimes,
  FaChevronDown,
  FaChevronUp,
  FaCheckCircle,
} from "react-icons/fa";
import { MdLanguage } from "react-icons/md";
import Navbar from "@/components/Navbar";
import NavbarFR from "@/app/fr/components/Navbar";
import NavbarES from "@/app/es/components/Navbar";
import Footer from "@/components/Footer";
import FooterFR from "@/app/fr/components/Footer";
import FooterES from "@/app/es/components/Footer";

export default function BlogIndexPage({ data, locale = "en", allLocalesData }) {
  const [selectedLanguage, setSelectedLanguage] = useState("all"); // "all", "en", "fr", "es"
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  // Compile articles from all 3 languages if "all" is selected, or current language
  const allArticlesAcrossLanguages = useMemo(() => {
    if (!allLocalesData) return data.articles;
    const enArticles = (allLocalesData.en?.articles || []).map((a) => ({
      ...a,
      localeKey: "en",
      localeLabel: "English",
      localeFlag: "🇬🇧",
    }));
    const frArticles = (allLocalesData.fr?.articles || []).map((a) => ({
      ...a,
      localeKey: "fr",
      localeLabel: "Français",
      localeFlag: "🇫🇷",
    }));
    const esArticles = (allLocalesData.es?.articles || []).map((a) => ({
      ...a,
      localeKey: "es",
      localeLabel: "Español",
      localeFlag: "🇪🇸",
    }));
    return [...enArticles, ...frArticles, ...esArticles];
  }, [allLocalesData, data.articles]);

  // Filter logic
  const filteredArticles = useMemo(() => {
    let pool =
      selectedLanguage === "all"
        ? allArticlesAcrossLanguages
        : allArticlesAcrossLanguages.filter(
            (a) => a.localeKey === selectedLanguage || a.lang === selectedLanguage
          );

    if (selectedCategory !== "all") {
      pool = pool.filter(
        (a) =>
          a.categorySlug === selectedCategory ||
          a.category?.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      pool = pool.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q)
      );
    }

    return pool;
  }, [allArticlesAcrossLanguages, selectedLanguage, selectedCategory, searchQuery]);

  // Featured article (first matching or default)
  const featuredArticle = useMemo(() => {
    if (selectedLanguage !== "all" && selectedLanguage !== locale) {
      return (
        filteredArticles.find((a) => a.localeKey === selectedLanguage) ||
        filteredArticles[0]
      );
    }
    return (
      data.articles.find((a) => a.slug === data.featuredArticleSlug) ||
      data.articles[0]
    );
  }, [data, selectedLanguage, locale, filteredArticles]);

  // Other articles excluding the featured one (if displayed)
  const gridArticles = useMemo(() => {
    if (!featuredArticle) return filteredArticles;
    // If user is searching or filtering by specific category, show all matching in grid
    if (searchQuery.trim() || selectedCategory !== "all") {
      return filteredArticles;
    }
    return filteredArticles.filter((a) => a.slug !== featuredArticle.slug);
  }, [filteredArticles, featuredArticle, searchQuery, selectedCategory]);

  // Toggle FAQ accordion
  const toggleFaq = (idx) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  // Cross-lingual routing paths for Navbar and Footer
  const enNavPath = data.alternateUrls?.en || "/blog/";
  const frNavPath = data.alternateUrls?.fr || "/fr/blog/";
  const esNavPath = data.alternateUrls?.es || "/es/blog/";

  return (
    <div className="relative min-h-screen bg-riad_background text-riad_primary selection:bg-riad_secondary selection:text-white">
      {/* 1. TOP NAVBAR */}
      {locale === "en" && (
        <Navbar
          en_path={enNavPath}
          path={frNavPath}
          second_path={esNavPath}
          change={true}
        />
      )}
      {locale === "fr" && (
        <NavbarFR
          path={enNavPath}
          second_path={esNavPath}
          fr_path={frNavPath}
          change={true}
        />
      )}
      {locale === "es" && (
        <NavbarES
          path={enNavPath}
          second_path={frNavPath}
          es_path={esNavPath}
          change={true}
        />
      )}

      {/* 2. HERO SECTION */}
      <header className="relative w-full pt-28 lg:pt-36 pb-16 lg:pb-24 px-6 md:px-12 bg-[#2a2725] text-[#f7f5f2] overflow-hidden">
        {/* Subtle patterned overlay with authentic Moroccan ambiance */}
        <div
          className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#d6cec7_1px,transparent_1px)] [background-size:24px_24px]"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center justify-center gap-2 text-xs uppercase tracking-[0.2em] text-[#d6cec7]/75">
              {data.breadcrumbs.map((crumb, idx) => (
                <li key={crumb.name} className="flex items-center gap-2">
                  {idx > 0 && <span className="opacity-40">/</span>}
                  {idx === data.breadcrumbs.length - 1 ? (
                    <span className="text-[#f7f5f2] font-medium" aria-current="page">
                      {crumb.name}
                    </span>
                  ) : (
                    <Link
                      href={crumb.url}
                      className="hover:text-white transition-colors underline-offset-4 hover:underline"
                    >
                      {crumb.name}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#9c9289]/40 bg-[#3c3936]/60 backdrop-blur text-[11px] uppercase tracking-[0.25em] text-[#e4e0dc] mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c8b18d] animate-pulse" />
            {data.heroBadge}
          </div>

          {/* H1 Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light font-serif tracking-tight leading-[1.2] text-[#f7f5f2] mb-6 max-w-4xl">
            {data.h1}
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg md:text-xl font-light leading-relaxed text-[#d6cec7] max-w-3xl mb-8">
            {data.heroSubtitle}
          </p>

          {/* Author/Curator pill & Language Hub Indicator */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-[#d6cec7]/80">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#b49763]" />
              {data.authorIntro}
            </span>
            <span className="hidden sm:inline opacity-40">•</span>
            <span className="flex items-center gap-1.5">
              <MdLanguage className="text-sm text-[#b49763]" />
              {locale === "en" && "Articles published in English, French & Spanish"}
              {locale === "fr" && "Articles rédigés en français, anglais & espagnol"}
              {locale === "es" && "Artículos disponibles en español, inglés y francés"}
            </span>
          </div>
        </div>
      </header>

      {/* 3. MULTILINGUAL & TOPIC FILTER BAR */}
      <section className="sticky top-0 z-40 bg-[#f7f5f2]/95 backdrop-blur-md border-y border-riad_secondary/30 shadow-sm transition-all">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col lg:flex-row items-center justify-between gap-4">
          {/* Language Selector Tabs */}
          <div className="flex items-center gap-2 w-full lg:w-auto overflow-x-auto no-scrollbar pb-1 lg:pb-0">
            <div className="text-[11px] uppercase tracking-[0.15em] text-riad_secondary flex items-center gap-1 mr-1 shrink-0 font-medium">
              <MdLanguage size={15} />
              <span>{data.ui.allLanguages}:</span>
            </div>

            <button
              onClick={() => setSelectedLanguage("all")}
              className={`px-3 py-1.5 text-xs rounded-full transition-all shrink-0 ${
                selectedLanguage === "all"
                  ? "bg-riad_primary text-white font-medium shadow-sm"
                  : "bg-white/70 text-riad_primary hover:bg-white border border-riad_secondary/25"
              }`}
            >
              {data.ui.allLanguages} ({allArticlesAcrossLanguages.length})
            </button>

            <button
              onClick={() => setSelectedLanguage("en")}
              className={`px-3 py-1.5 text-xs rounded-full transition-all flex items-center gap-1.5 shrink-0 ${
                selectedLanguage === "en"
                  ? "bg-riad_primary text-white font-medium shadow-sm"
                  : "bg-white/70 text-riad_primary hover:bg-white border border-riad_secondary/25"
              }`}
            >
              <span>🇬🇧</span>
              <span>English ({allLocalesData?.en?.articles?.length || 0})</span>
            </button>

            <button
              onClick={() => setSelectedLanguage("fr")}
              className={`px-3 py-1.5 text-xs rounded-full transition-all flex items-center gap-1.5 shrink-0 ${
                selectedLanguage === "fr"
                  ? "bg-riad_primary text-white font-medium shadow-sm"
                  : "bg-white/70 text-riad_primary hover:bg-white border border-riad_secondary/25"
              }`}
            >
              <span>🇫🇷</span>
              <span>Français ({allLocalesData?.fr?.articles?.length || 0})</span>
            </button>

            <button
              onClick={() => setSelectedLanguage("es")}
              className={`px-3 py-1.5 text-xs rounded-full transition-all flex items-center gap-1.5 shrink-0 ${
                selectedLanguage === "es"
                  ? "bg-riad_primary text-white font-medium shadow-sm"
                  : "bg-white/70 text-riad_primary hover:bg-white border border-riad_secondary/25"
              }`}
            >
              <span>🇪🇸</span>
              <span>Español ({allLocalesData?.es?.articles?.length || 0})</span>
            </button>
          </div>

          {/* Search Input Box */}
          <div className="relative w-full lg:w-72 shrink-0">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={data.ui.searchPlaceholder}
              className="w-full bg-white text-riad_primary placeholder-riad_secondary/70 text-xs pl-9 pr-8 py-2 rounded-full border border-riad_secondary/30 focus:outline-none focus:border-riad_primary transition-colors"
            />
            <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-riad_secondary text-xs pointer-events-none" />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-riad_secondary hover:text-riad_primary"
              >
                <FaTimes size={12} />
              </button>
            )}
          </div>
        </div>

        {/* Secondary Category Filters */}
        <div className="max-w-7xl mx-auto px-6 pb-3 pt-1 flex items-center gap-2 overflow-x-auto no-scrollbar border-t border-riad_secondary/15">
          {data.categories.map((cat, idx) => {
            const isAll = idx === 0;
            const active =
              (isAll && selectedCategory === "all") ||
              selectedCategory === cat.toLowerCase();
            return (
              <button
                key={cat}
                onClick={() =>
                  setSelectedCategory(isAll ? "all" : cat.toLowerCase())
                }
                className={`text-[11px] uppercase tracking-wider py-1 px-3 rounded-md transition-all shrink-0 ${
                  active
                    ? "text-riad_primary font-bold border-b-2 border-riad_primary"
                    : "text-riad_secondary hover:text-riad_primary"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. MAIN CONTENT CONTAINER */}
      <main className="max-w-7xl mx-auto px-6 md:px-12 py-12 lg:py-16">
        {/* Active Filters Notification / Reset */}
        {(selectedLanguage !== "all" ||
          selectedCategory !== "all" ||
          searchQuery.trim()) && (
          <div className="mb-8 flex items-center justify-between flex-wrap gap-3 bg-white/60 border border-riad_secondary/30 rounded-lg p-3 px-4 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-riad_primary">
                {filteredArticles.length} {filteredArticles.length === 1 ? "article" : "articles"} found
              </span>
              {selectedLanguage !== "all" && (
                <span className="px-2 py-0.5 rounded bg-riad_primary/10 text-riad_primary">
                  Language: {selectedLanguage.toUpperCase()}
                </span>
              )}
              {selectedCategory !== "all" && (
                <span className="px-2 py-0.5 rounded bg-riad_primary/10 text-riad_primary">
                  Category: {selectedCategory}
                </span>
              )}
              {searchQuery && (
                <span className="px-2 py-0.5 rounded bg-riad_primary/10 text-riad_primary">
                  &ldquo;{searchQuery}&rdquo;
                </span>
              )}
            </div>
            <button
              onClick={() => {
                setSelectedLanguage("all");
                setSelectedCategory("all");
                setSearchQuery("");
              }}
              className="text-xs text-[#9c9289] hover:text-riad_primary underline transition-colors"
            >
              {data.ui.resetFilters}
            </button>
          </div>
        )}

        {/* 4.1 FEATURED ARTICLE SPOTLIGHT (Shown when no search/custom category active) */}
        {!searchQuery.trim() &&
          selectedCategory === "all" &&
          featuredArticle && (
            <section
              aria-label={data.ui.featuredBadge}
              className="mb-16 lg:mb-20"
            >
              <article className="group bg-white rounded-xl overflow-hidden border border-riad_secondary/25 shadow-sm hover:shadow-md transition-all duration-300 grid grid-cols-1 lg:grid-cols-12">
                {/* Visual */}
                <div className="relative lg:col-span-7 h-72 sm:h-96 lg:h-auto min-h-[300px] overflow-hidden">
                  <Image
                    src={featuredArticle.image}
                    alt={featuredArticle.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    priority
                    className={`object-cover ${featuredArticle.imageClass || "object-center"} group-hover:scale-105 transition-transform duration-700 ease-out`}
                  />
                  <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                    <span className="px-3 py-1 bg-[#2a2725]/85 backdrop-blur-sm text-[#f7f5f2] text-[11px] uppercase tracking-[0.2em] rounded-full font-medium">
                      ★ {data.ui.featuredBadge}
                    </span>
                    <span className="px-2.5 py-1 bg-white/90 backdrop-blur-sm text-riad_primary text-[11px] font-semibold rounded-full uppercase tracking-wider">
                      {featuredArticle.langBadge || featuredArticle.lang?.toUpperCase()}
                    </span>
                  </div>
                </div>

                {/* Editorial Content */}
                <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-white">
                  <div>
                    {/* Meta info */}
                    <div className="flex items-center gap-3 text-xs text-riad_secondary uppercase tracking-widest mb-3">
                      <span>{featuredArticle.category}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <FaClock className="text-[10px]" />
                        {featuredArticle.readTime}
                      </span>
                    </div>

                    {/* Headline */}
                    <h2 className="text-2xl sm:text-3xl font-serif font-light text-riad_primary leading-snug group-hover:text-[#6a5e54] transition-colors mb-4">
                      <Link href={featuredArticle.slug}>
                        {featuredArticle.title}
                      </Link>
                    </h2>

                    {/* Excerpt */}
                    <p className="text-sm sm:text-base text-riad_secondary font-light leading-relaxed mb-6">
                      {featuredArticle.excerpt}
                    </p>
                  </div>

                  <div>
                    {/* Translation badges */}
                    {featuredArticle.translations &&
                      featuredArticle.translations.length > 0 && (
                        <div className="pt-4 border-t border-riad_secondary/15 mb-6 flex flex-wrap items-center gap-2 text-xs">
                          <span className="text-riad_secondary/90 flex items-center gap-1">
                            <MdLanguage size={14} />
                            {data.ui.alsoAvailableIn}:
                          </span>
                          {featuredArticle.translations.map((trans) => (
                            <Link
                              key={trans.lang}
                              href={trans.slug}
                              className="px-2.5 py-0.5 rounded-full border border-riad_secondary/30 bg-riad_background/40 hover:bg-riad_background text-riad_primary font-medium transition-colors text-[11px]"
                            >
                              {trans.label}
                            </Link>
                          ))}
                        </div>
                      )}

                    {/* Action Link */}
                    <Link
                      href={featuredArticle.slug}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-riad_primary hover:bg-[#252321] text-white text-xs uppercase tracking-[0.15em] rounded transition-all duration-200"
                    >
                      <span>{data.ui.readArticle}</span>
                      <FaArrowRight size={11} />
                    </Link>
                  </div>
                </div>
              </article>
            </section>
          )}

        {/* 4.2 ARTICLES GRID */}
        <section aria-label="Blog posts list">
          <div className="flex items-center justify-between mb-8 pb-3 border-b border-riad_secondary/30">
            <h2 className="text-xl sm:text-2xl font-serif font-light text-riad_primary">
              {selectedLanguage === "all"
                ? locale === "en"
                  ? "All Guides & Articles Across 3 Languages"
                  : locale === "fr"
                  ? "Tous les Guides et Récits dans les 3 Langues"
                  : "Todas las Guías y Artículos en los 3 Idiomas"
                : `${data.langName} Articles`}
            </h2>
            <span className="text-xs text-riad_secondary tracking-wider uppercase">
              {gridArticles.length} {gridArticles.length === 1 ? "Story" : "Stories"}
            </span>
          </div>

          {gridArticles.length === 0 ? (
            <div className="text-center py-16 bg-white/60 rounded-xl border border-dashed border-riad_secondary/40 p-8">
              <p className="text-riad_primary text-base font-light mb-4">
                {data.ui.noResults}
              </p>
              <button
                onClick={() => {
                  setSelectedLanguage("all");
                  setSelectedCategory("all");
                  setSearchQuery("");
                }}
                className="px-4 py-2 bg-riad_primary text-white text-xs uppercase tracking-widest rounded"
              >
                {data.ui.resetFilters}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {gridArticles.map((article) => {
                const articleLang =
                  article.langBadge ||
                  (article.localeKey ? article.localeKey.toUpperCase() : "EN");

                return (
                  <article
                    key={article.id || article.slug}
                    className="group flex flex-col bg-white rounded-xl overflow-hidden border border-riad_secondary/25 shadow-sm hover:shadow-md transition-all duration-300"
                  >
                    {/* Visual Card Image */}
                    <Link
                      href={article.slug}
                      className="relative block h-56 sm:h-60 overflow-hidden bg-[#2a2725]"
                    >
                      <Image
                        src={article.image}
                        alt={article.imageAlt || article.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className={`object-cover ${article.imageClass || "object-center"} group-hover:scale-105 transition-transform duration-700 ease-out`}
                      />
                      {/* Top Badges */}
                      <div className="absolute top-3 left-3 z-10 flex items-center gap-2">
                        <span className="px-2.5 py-1 bg-riad_primary/90 backdrop-blur-sm text-white text-[10px] uppercase tracking-wider rounded-md font-medium">
                          {article.category}
                        </span>
                      </div>
                      <div className="absolute top-3 right-3 z-10">
                        <span className="px-2 py-0.5 bg-white/95 text-riad_primary text-[10px] font-bold rounded shadow-sm tracking-wide">
                          {article.localeFlag || ""} {articleLang}
                        </span>
                      </div>
                    </Link>

                    {/* Card Body */}
                    <div className="flex flex-col flex-1 p-6 justify-between">
                      <div>
                        {/* Meta info (date & read time) */}
                        <div className="flex items-center gap-3 text-[11px] text-riad_secondary tracking-wider uppercase mb-2.5">
                          <span className="flex items-center gap-1">
                            <FaCalendarAlt className="text-[10px]" />
                            {article.date}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <FaClock className="text-[10px]" />
                            {article.readTime}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="text-lg sm:text-xl font-serif font-light text-riad_primary leading-snug group-hover:text-[#6a5e54] transition-colors mb-3">
                          <Link href={article.slug}>{article.title}</Link>
                        </h3>

                        {/* Excerpt */}
                        <p className="text-xs sm:text-sm text-riad_secondary font-light leading-relaxed line-clamp-3 mb-5">
                          {article.excerpt}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-riad_secondary/15 flex flex-col gap-3">
                        {/* Cross language link pills */}
                        {article.translations && article.translations.length > 0 && (
                          <div className="flex items-center gap-1.5 flex-wrap text-[11px] text-riad_secondary">
                            <span className="opacity-75">{data.ui.alsoAvailableIn}:</span>
                            {article.translations.map((tr) => (
                              <Link
                                key={tr.lang}
                                href={tr.slug}
                                className="px-1.5 py-0.5 rounded border border-riad_secondary/25 bg-riad_background/30 hover:bg-riad_background text-riad_primary text-[10px] transition-colors font-medium"
                              >
                                {tr.label}
                              </Link>
                            ))}
                          </div>
                        )}

                        {/* Read link */}
                        <Link
                          href={article.slug}
                          className="inline-flex items-center justify-between text-xs uppercase tracking-wider text-riad_primary hover:text-[#252321] font-medium transition-colors pt-1"
                        >
                          <span>{data.ui.readArticle}</span>
                          <FaArrowRight
                            size={10}
                            className="group-hover:translate-x-1 transition-transform"
                          />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* 5. EDITORIAL PROPERTY HIGHLIGHT BAND */}
        <section
          aria-label="Pure House Medina Sanctuary Highlights"
          className="my-16 lg:my-24 bg-white rounded-2xl p-8 sm:p-12 border border-riad_secondary/25 shadow-sm"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-[11px] uppercase tracking-[0.25em] text-[#b49763] font-semibold">
                {locale === "en" && "Adults-Only Medina Sanctuary"}
                {locale === "fr" && "Sanctuaire Réservé aux Adultes"}
                {locale === "es" && "Santuario Solo para Adultos"}
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-light text-riad_primary leading-snug">
                {locale === "en" && "Pure House Medina: Where Ancient Marrakech Meets Restorative Calm"}
                {locale === "fr" && "Pure House Medina : Quand la Magie de Marrakech Rencontre la Sérénité"}
                {locale === "es" && "Pure House Medina: Donde la Tradición se Une a la Calma Absoluta"}
              </h2>
              <p className="text-sm font-light text-riad_secondary leading-relaxed">
                {locale === "en" &&
                  "Located at 16 Derb Abou El Fdail in the heart of the Medina, Pure House is designed exclusively for discerning adult travelers seeking an intimate escape. An emerald courtyard plunge pool, bespoke Moroccan breakfast, and serene rooftop lounge await."}
                {locale === "fr" &&
                  "Niché au 16 Derb Abou El Fdail au cœur de la Médina, Pure House est conçu exclusivement pour les voyageurs adultes en quête d'intimité. Patio avec bassin rafraîchissant, petits-déjeuners marocains raffinés et toit-terrasse panoramique."}
                {locale === "es" &&
                  "Ubicado en 16 Derb Abou El Fdail en el corazón de la Medina, Pure House está concebido exclusivamente para adultos que buscan una estancia íntima. Patio con alberca, desayuno marroquí artesanal y terraza soleada."}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-xl bg-riad_background/40 border border-riad_secondary/20 flex items-start gap-3">
                <FaCheckCircle className="text-[#b49763] text-lg shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-medium text-riad_primary mb-1">
                    {locale === "en" && "Exclusively Adults-Only"}
                    {locale === "fr" && "100% Réservé aux Adultes"}
                    {locale === "es" && "Exclusivo Solo Adultos"}
                  </h3>
                  <p className="text-xs text-riad_secondary leading-relaxed font-light">
                    {locale === "en" && "Uninterrupted quiet for romantic escapes and thoughtful retreats."}
                    {locale === "fr" && "Un calme préservé pour les séjours romantiques et le repos."}
                    {locale === "es" && "Silencio total para escapadas románticas y descanso."}
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-xl bg-riad_background/40 border border-riad_secondary/20 flex items-start gap-3">
                <FaCheckCircle className="text-[#b49763] text-lg shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-medium text-riad_primary mb-1">
                    {locale === "en" && "Prime Medina Location"}
                    {locale === "fr" && "Emplacement Idéal Médina"}
                    {locale === "es" && "Ubicación Privilegiada"}
                  </h3>
                  <p className="text-xs text-riad_secondary leading-relaxed font-light">
                    {locale === "en" && "Minutes from Jemaa el-Fnaa yet insulated in an ultra-peaceful derb."}
                    {locale === "fr" && "À quelques minutes de Jemaa el-Fna dans une ruelle très paisible."}
                    {locale === "es" && "A minutos de Jemaa el-Fnaa en un callejón sumamente tranquilo."}
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-xl bg-riad_background/40 border border-riad_secondary/20 flex items-start gap-3">
                <FaCheckCircle className="text-[#b49763] text-lg shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-medium text-riad_primary mb-1">
                    {locale === "en" && "Courtyard Pool & Rooftop"}
                    {locale === "fr" && "Bassin de Patio & Rooftop"}
                    {locale === "es" && "Alberca de Patio y Azotea"}
                  </h3>
                  <p className="text-xs text-riad_secondary leading-relaxed font-light">
                    {locale === "en" && "Cool off after visiting the souks and dine under starlit skies."}
                    {locale === "fr" && "Rafraîchissez-vous après les souks et dînez sous les étoiles."}
                    {locale === "es" && "Refrésquese tras los zocos y cene bajo las estrellas."}
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-xl bg-riad_background/40 border border-riad_secondary/20 flex items-start gap-3">
                <FaCheckCircle className="text-[#b49763] text-lg shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-medium text-riad_primary mb-1">
                    {locale === "en" && "Direct Host Care by Sara"}
                    {locale === "fr" && "Accueil Chaleureux par Sara"}
                    {locale === "es" && "Atención Cercana de Sara"}
                  </h3>
                  <p className="text-xs text-riad_secondary leading-relaxed font-light">
                    {locale === "en" && "Personal concierge, curated restaurant reservations, and airport escort."}
                    {locale === "fr" && "Conseils sur-mesure, réservations de tables et accueil aéroport."}
                    {locale === "es" && "Conserjería personalizada, reservas gastronómicas y recogida."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. FAQ ACCORDION SECTION (Rich Snippet Backed) */}
        {data.faqItems && data.faqItems.length > 0 && (
          <section
            aria-label="Frequently Asked Questions"
            className="my-16 lg:my-20 max-w-4xl mx-auto"
          >
            <div className="text-center mb-10">
              <span className="text-[11px] uppercase tracking-[0.25em] text-riad_secondary font-semibold">
                FAQ
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-light text-riad_primary mt-2 mb-3">
                {data.ui.faqHeading}
              </h2>
              <p className="text-sm text-riad_secondary font-light max-w-2xl mx-auto">
                {data.ui.faqSubheading}
              </p>
            </div>

            <div className="space-y-4">
              {data.faqItems.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={item.question}
                    className="border border-riad_secondary/25 bg-white rounded-xl overflow-hidden transition-colors"
                  >
                    <button
                      onClick={() => toggleFaq(idx)}
                      className="w-full flex items-center justify-between p-5 text-left text-riad_primary hover:text-[#252321] transition-colors"
                      aria-expanded={isOpen}
                    >
                      <span className="font-serif text-base sm:text-lg font-light pr-4">
                        {item.question}
                      </span>
                      <span className="text-riad_secondary shrink-0">
                        {isOpen ? <FaChevronUp size={14} /> : <FaChevronDown size={14} />}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-xs sm:text-sm text-riad_secondary font-light leading-relaxed border-t border-riad_secondary/15 pt-3">
                        <p>{item.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* 7. DIRECT BOOKING CTA BAND */}
        <section
          aria-label="Direct Booking Advantages"
          className="my-16 lg:my-20 bg-gradient-to-r from-[#2a2725] to-[#3a3532] text-white rounded-2xl p-8 sm:p-12 text-center shadow-lg relative overflow-hidden"
        >
          <div
            className="absolute -right-10 -bottom-10 w-64 h-64 rounded-full bg-[#b49763]/10 pointer-events-none blur-3xl"
            aria-hidden="true"
          />
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] text-[#d6cec7] font-medium">
              Pure House Marrakech
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-light text-[#f7f5f2] leading-tight">
              {data.ui.directBookingTitle}
            </h2>
            <p className="text-xs sm:text-sm font-light text-[#d6cec7] leading-relaxed">
              {data.ui.directBookingSubtitle}
            </p>
            <div className="pt-4 flex flex-wrap justify-center gap-4">
              <Link
                href="https://pure-house-marrakech.hotelrunner.com/bv3/search"
                target="_blank"
                rel="noopener"
                className="px-6 py-3 bg-[#b49763] hover:bg-[#9d8253] text-[#1f1d1b] font-medium text-xs uppercase tracking-[0.2em] rounded transition-all shadow"
              >
                {data.ui.directBookingBtn}
              </Link>
              <Link
                href="https://wa.me/212682225235"
                target="_blank"
                rel="noopener"
                className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white text-xs uppercase tracking-[0.2em] rounded border border-white/20 transition-all"
              >
                WhatsApp Concierge
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* 8. FOOTER */}
      {locale === "en" && <Footer en_path={enNavPath} path={frNavPath} second_path={esNavPath} />}
      {locale === "fr" && <FooterFR path={enNavPath} second_path={esNavPath} fr_path={frNavPath} />}
      {locale === "es" && <FooterES path={enNavPath} second_path={frNavPath} es_path={esNavPath} />}
    </div>
  );
}
