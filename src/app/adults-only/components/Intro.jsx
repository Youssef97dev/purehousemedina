import Image from "next/image";
import Link from "next/link";
import React from "react";

const Intro = () => {
  return (
    <section className="py-12 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row items-center gap-16">
        {/* Text Left */}
        <div className="w-full md:w-1/2 space-y-4">
          <h2 className="text-[31px] leading-[34px] font-light text-riad_primary border-b-[0.2px] border-riad_primary pb-6">
            True luxury begins with absolute tranquility.
          </h2>
          <div className="leading-relaxed space-y-5 text-riad_primary text-[14px] font-light">
            <p>
              At Pure House Marrakech, we believe true luxury begins with
              absolute tranquility. Designed exclusively for adults (18+), our
              boutique riad at 16 Derb Abou El Fdail offers a sophisticated
              haven shielded by thick traditional walls, just a quiet 5-minute
              walk (500 m) from Jemaa el-Fna.
            </p>
            <p>
              Whether you are planning a Marrakech honeymoon, celebrating an
              anniversary, or seeking a private romantic escape with
              personalized service, our child-free atmosphere lets you slow
              down completely. Spend unhurried mornings over complimentary
              fresh vegetarian breakfast, cool off in the secluded courtyard
              plunge pool, unwind in our private traditional Moroccan hammam,
              and share candlelit dinners on our panoramic rooftop terrace.
            </p>
            <p>
              Choose between our intimate{" "}
              <Link
                href="/standard/"
                className="underline underline-offset-4 hover:text-riad_secondary transition-colors"
              >
                Standard Rooms
              </Link>
              , spacious{" "}
              <Link
                href="/deluxe/"
                className="underline underline-offset-4 hover:text-riad_secondary transition-colors"
              >
                Deluxe Rooms
              </Link>
              , and premier{" "}
              <Link
                href="/suites/"
                className="underline underline-offset-4 hover:text-riad_secondary transition-colors"
              >
                Luxury Suites
              </Link>
              , or read our{" "}
              <Link
                href="/blog/where-to-stay-in-marrakech-medina/"
                className="underline underline-offset-4 hover:text-riad_secondary transition-colors"
              >
                Marrakech Medina riad guide
              </Link>{" "}
              to plan your stay.
            </p>
          </div>
        </div>
        {/* Image Right */}
        <div className="w-full md:w-1/2 h-[500px]">
          <Image
            src="/images/peaceful-rooftop-terrace-pure-house-marrakech.webp"
            alt="Sun-drenched peaceful rooftop terrace offering panoramic Medina views and a quiet adults-only escape at Pure House Marrakech."
            title="Peaceful Rooftop Terrace at Pure House Riad Marrakech"
            width={1500}
            height={1500}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Intro;
