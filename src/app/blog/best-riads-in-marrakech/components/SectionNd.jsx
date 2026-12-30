import Image from "next/image";
import Link from "next/link";
import React from "react";

const COMPARISON_ROWS = [
  {
    factor: "Walkability to Souks & Jemaa el-Fna",
    riad: "5–10 min on foot directly from your door",
    hotel: "15–25 min taxi ride each way from Hivernage or Palmeraie",
  },
  {
    factor: "Privacy & Atmosphere",
    riad: "Intimate scale, quiet courtyard; adults-only options (18+)",
    hotel: "High guest volume, busy lobbies and shared pool decks",
  },
  {
    factor: "Architecture & Craftsmanship",
    riad: "Authentic tadelakt, zellige, carved plaster & rooftop views",
    hotel: "Standardized international hotel corridors and rooms",
  },
  {
    factor: "Service & Personalization",
    riad: "Tailored concierge, airport escort, bespoke dining & hammam",
    hotel: "Front-desk queues and standardized group schedules",
  },
  {
    factor: "Best For",
    riad: "Couples, honeymoons, anniversaries & cultural city breaks",
    hotel: "Large families needing kids clubs or resort-only stays",
  },
];

const SectionNd = () => {
  return (
    <>
      <section className="py-12 bg-[#F9F8F6] px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row-reverse items-center gap-16">
          {/* Text */}
          <div className="w-full md:w-1/2 space-y-4">
            <h2 className="text-[31px] leading-[34px] font-light text-riad_primary border-b-[0.2px] border-riad_primary pb-6">
              The Pure House Difference: Adults-Only Craftsmanship
            </h2>
            <div className="leading-relaxed space-y-6 text-riad_primary text-[14px] font-light">
              <p>
                Among the best luxury riads in Marrakech,{" "}
                <strong>Pure House Marrakech</strong> is crafted specifically
                for adult travelers (18+) who value calm, architectural
                authenticity, and attentive hospitality. Set at 16 Derb Abou El
                Fdail—just 500 meters from Jemaa el-Fna—our boutique riad blends
                handcrafted Moroccan zellige and tadelakt with serene,
                minimalist comfort.
              </p>
              <p>
                Guests enjoy an emerald courtyard plunge pool, a traditional
                private hammam and spa, panoramic rooftop terrace dining, and
                complimentary daily breakfast—with direct rates starting from
                €230 per night. Explore our{" "}
                <Link
                  href="/standard/"
                  className="underline hover:text-riad_secondary transition-colors"
                >
                  Standard Patio Rooms
                </Link>
                ,{" "}
                <Link
                  href="/deluxe/"
                  className="underline hover:text-riad_secondary transition-colors"
                >
                  Deluxe King Rooms
                </Link>
                , and{" "}
                <Link
                  href="/suites/"
                  className="underline hover:text-riad_secondary transition-colors"
                >
                  Luxury King Suites
                </Link>{" "}
                or learn more about our{" "}
                <Link
                  href="/adults-only/"
                  className="underline hover:text-riad_secondary transition-colors"
                >
                  adults-only retreat for couples and honeymoons
                </Link>
                .
              </p>
            </div>
          </div>
          {/* Image */}
          <div className="w-full md:w-1/2 h-[500px]">
            <Image
              src="/images/pure-house-top-luxury-riad-marrakech.webp"
              alt="High-end finishes and authentic artisanal Moroccan craftsmanship inside a luxury riad suite at Pure House Marrakech."
              title="Pure House Marrakech: A Premium Luxury Riad Experience"
              width={1500}
              height={1500}
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Comparison Table & Next Reading */}
      <section className="py-14 px-6 md:px-12 max-w-6xl mx-auto space-y-8">
        <div className="space-y-3 text-center max-w-3xl mx-auto">
          <span className="text-[10px] uppercase tracking-[0.3em] text-riad_secondary">
            Side-by-Side Comparison
          </span>
          <h2 className="text-[26px] md:text-[32px] leading-[34px] font-light text-riad_primary">
            Luxury Medina Riad vs. Traditional Marrakech Hotel
          </h2>
          <p className="text-[14px] text-riad_secondary font-light leading-relaxed">
            Use this quick comparison to decide which style fits your Marrakech
            itinerary, travel pace, and privacy expectations.
          </p>
        </div>

        <div className="overflow-x-auto border border-riad_secondary/35 rounded-lg">
          <table className="w-full text-left border-collapse text-[13px]">
            <thead>
              <tr className="bg-[#edeae6] text-riad_primary border-b border-riad_secondary/35">
                <th className="py-3.5 px-5 font-medium uppercase tracking-wider text-[11px]">
                  Criterion
                </th>
                <th className="py-3.5 px-5 font-medium uppercase tracking-wider text-[11px]">
                  Luxury Medina Riad (e.g., Pure House)
                </th>
                <th className="py-3.5 px-5 font-medium uppercase tracking-wider text-[11px]">
                  Traditional Outskirts Hotel
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-riad_secondary/25 font-light text-riad_primary">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.factor} className="hover:bg-[#edeae6]/40">
                  <td className="py-3.5 px-5 font-medium">{row.factor}</td>
                  <td className="py-3.5 px-5">{row.riad}</td>
                  <td className="py-3.5 px-5 text-riad_primary/80">
                    {row.hotel}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="bg-[#edeae6] border border-riad_secondary/35 rounded-lg p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h3 className="text-[20px] font-light text-riad_primary">
              Not sure which Medina neighborhood fits your stay?
            </h3>
            <p className="text-[13px] font-light text-riad_primary/85 leading-relaxed">
              Compare Mouassine, Kasbah, Jemaa el-Fna, and Riad Zitoun with our
              step-by-step selection checklist.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/blog/where-to-stay-in-marrakech-medina/"
              className="border border-riad_primary text-riad_primary px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] hover:bg-riad_primary hover:text-white transition-colors"
            >
              Read Medina Guide
            </Link>
            <Link
              href="https://pure-house-marrakech.hotelrunner.com/bv3/search"
              target="_blank"
              rel="noopener"
              className="bg-riad_primary text-white px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] hover:bg-riad_secondary transition-colors"
            >
              Check Direct Rates
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default SectionNd;
