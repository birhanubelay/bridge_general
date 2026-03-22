"use client";
import Image from "next/image";
import React from "react";

const AboutIntro: React.FC = () => (
  <section className="py-12 md:py-24 px-6 md:px-12 lg:px-16 bg-white flex flex-col md:flex-row items-start md:items-center gap-10 md:gap-16 max-w-[1600px] mx-auto overflow-hidden">
    
    <div className="flex-1 w-full text-left">
      <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold mb-6 md:mb-8 text-[#1E2B3E] leading-tight text-left">
        Who We Are
      </h2>
      
      <div className="space-y-6 md:space-y-8 text-left">
        <p className="text-base sm:text-xl md:text-2xl text-gray-700 leading-relaxed font-light">
          Established in Mekelle, Ethiopia, Bridge General Engineering Consultant PLC is a multidisciplinary engineering and urban planning consulting firm committed to delivering innovative, sustainable, and reliable engineering solutions.
        </p>
        <p className="text-base sm:text-xl md:text-2xl text-gray-700 leading-relaxed font-light">
          Our team consists of highly qualified engineers, planners, architects, and technical experts who bring together diverse experience from across Ethiopia and beyond. We pride ourselves on maintaining the highest standards of quality, efficiency, and environmental responsibility.
        </p>
      </div>
    </div>

    <div className="flex-1 flex justify-center w-full mt-4 md:mt-0">
      <div className="relative w-full h-[300px] sm:h-[450px] md:h-[550px] lg:h-[600px] transition-all">
        <Image
          src="/images/whoweare.jpg"
          alt="Who We Are"
          fill
          className="rounded-[1.5rem] md:rounded-[2rem] shadow-2xl object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
          priority
        />
      </div>
    </div>
  </section>
);

export default AboutIntro;