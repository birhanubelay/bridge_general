import Image from "next/image";
import React from "react";
import type { Dictionary } from "@/i18n/dictionaries";

const AboutIntro = ({ dict }: { dict: Dictionary["aboutPage"]["intro"] }) => (
  <section className="py-12 md:py-24 px-6 md:px-12 lg:px-16 bg-white flex flex-col md:flex-row items-start md:items-center gap-10 md:gap-16 max-w-[1600px] mx-auto overflow-hidden">
    
    <div className="flex-1 w-full text-left">
      <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold mb-6 md:mb-8 text-[#1E2B3E] leading-tight text-left">
        {dict.title}
      </h2>
      
      <div className="space-y-6 md:space-y-8 text-left">
        <p className="text-base sm:text-xl md:text-2xl text-gray-700 leading-relaxed font-light">
          {dict.p1}
        </p>
        <p className="text-base sm:text-xl md:text-2xl text-gray-700 leading-relaxed font-light">
          {dict.p2}
        </p>
      </div>
    </div>

    <div className="flex-1 flex justify-center w-full mt-4 md:mt-0">
      <div className="relative w-full h-[300px] sm:h-[450px] md:h-[550px] lg:h-[600px] transition-all">
        <Image
          src="/images/whoweare.webp"
          alt={dict.imageAlt}
          fill
          className="rounded-[1.5rem] md:rounded-[2rem] shadow-2xl object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
    </div>
  </section>
);

export default AboutIntro;