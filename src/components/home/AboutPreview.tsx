"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const AboutUsSection: React.FC = () => (
  <section id="about" className="relative bg-white py-16 md:py-28 max-w-[1600px] mx-auto overflow-hidden">

    <div className="absolute top-0 left-0 w-full h-[1px] bg-gray-200"></div>

    <div className="text-center mb-16 md:mb-24 px-6">
      <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-[#1E2B3E] tracking-tight">
        About Us
      </h2>
    </div>

    <div className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-20 px-6 md:px-10 lg:px-16">

      <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left">
        <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-700 leading-relaxed mb-10 md:mb-12 font-light">
          We are a leading engineering consultancy firm dedicated to delivering
          innovative and sustainable solutions. Our team of experienced engineers
          combines technical expertise with creative problem solving to transform
          your vision into reality.
        </p>

        <Link
          href="/about"
          className="inline-block bg-orange-500 text-white text-lg md:text-xl font-semibold px-8 py-4 md:px-10 md:py-5 rounded-lg shadow-lg hover:bg-orange-600 transition-all hover:scale-105 active:scale-95"
        >
          Learn More
        </Link>
      </div>
      <div className="relative w-full md:w-1/2 flex justify-center items-center">

        <div className="absolute w-[280px] h-[230px] sm:w-[400px] sm:h-[350px] md:w-[500px] md:h-[400px] lg:w-[560px] lg:h-[460px] 
                        bg-blue-50 
                        rounded-[60%_40%_60%_40%/50%_60%_40%_50%] 
                        -z-10 translate-x-4 translate-y-4 md:translate-x-16 md:translate-y-16">
        </div>

        <div className="relative w-full max-w-[560px] h-[350px] sm:h-[450px] md:h-[500px] lg:h-[550px]
                        overflow-hidden 
                        rounded-[60%_40%_50%_50%/60%_50%_60%_40%] 
                        shadow-2xl">
          <Image
            src="/images/about-img.jpg"
            alt="Engineers discussing project"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

      </div>
    </div>
  </section>
);

export default AboutUsSection;