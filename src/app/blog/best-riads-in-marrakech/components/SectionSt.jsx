import Image from "next/image";
import React from "react";

const SectionSt = () => {
  return (
    <section className="py-12 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row items-center gap-16">
        {/* Text Left */}
        <div className="w-full md:w-1/2 space-y-4">
          <h2 className="text-[31px] leading-[34px] font-light text-riad_primary border-b-[0.2px] border-riad_primary pb-6">
            The Heart of the City: A Silent Sanctuary
          </h2>
          <div className="leading-relaxed space-y-6 text-riad_primary text-[14px] font-light">
            <p>
              There is an unmatched geographical advantage to staying in a
              luxury riad inside the Marrakech Medina rather than a large resort
              on the outskirts of town. You are positioned a 5-minute walk from
              the energy of Jemaa el-Fna, the historic souks, Bahia Palace, and
              Koutoubia Mosque—with no daily taxis required to reach the cultural
              center.
            </p>
            <p>
              Yet the real contrast happens the moment you step through the
              carved wooden doors of your riad. Street noise disappears,
              replaced by inward-facing courtyard architecture, birdsong, and
              tranquil plunge-pool acoustics. That balance—immediate walkable
              access to Marrakech&apos;s historic heart paired with a private,
              silent sanctuary—is why discerning couples consistently choose a
              Medina riad over a conventional hotel.
            </p>
          </div>
        </div>
        {/* Image Right */}
        <div className="w-full md:w-1/2 h-[500px]">
          <Image
            src="/images/riad-marrakech-medina-peaceful-sanctuary.webp"
            alt="A peaceful and quiet riad Marrakech Medina retreat located just steps away from the bustling Jemaa el-Fnaa and local souks."
            title="Find Your Silent Sanctuary in the Marrakech Medina"
            width={1500}
            height={1500}
            className="w-full h-full object-cover object-[50%_80%]"
          />
        </div>
      </div>
    </section>
  );
};

export default SectionSt;
