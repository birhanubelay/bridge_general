"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries";

const heroImages = [
  "/images/bridge1.webp",
  "/images/bridge2.webp",
  "/images/bridge3.webp",
  "/images/bridge4.webp",
  "/images/bridge5.webp",
  "/images/bridge6.webp",
];

const HeroSection = ({ dict }: { dict: Dictionary["hero"] }) => {
  const [currentImage, setCurrentImage] = useState(0);
  const [prevImage, setPrevImage] = useState(heroImages.length - 1);
  // Only the first slide is in the initial HTML; later slides are added one step
  // ahead of when they are shown, so they never compete with the first paint.
  const [loadedUpTo, setLoadedUpTo] = useState(0);

  useEffect(() => {
    const timeout = setTimeout(() => setLoadedUpTo((n) => Math.max(n, 1)), 2500);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const next = (currentImage + 1) % heroImages.length;
      setPrevImage(currentImage);
      setCurrentImage(next);
      setLoadedUpTo((n) => Math.max(n, Math.min(next + 1, heroImages.length - 1)));
    }, 5000);
    return () => clearInterval(interval);
  }, [currentImage]);

  return (
    <section id="home" className="relative flex flex-col justify-center items-center w-full h-screen min-h-[600px] text-white overflow-hidden bg-gray-900">
      {heroImages.map((image, index) => {
        if (index > loadedUpTo) return null;
        const isCurrent = index === currentImage;
        const isPrev = index === prevImage;
        const isFirst = index === 0;

        return (
          <div
            key={image}
            className={`absolute inset-0 w-full h-full transition-opacity duration-[2000ms] ease-in-out ${
              isCurrent ? "opacity-100 z-10" : isPrev ? "opacity-100 z-0" : "opacity-0 z-0"
            }`}
          >
            <Image
              src={image}
              alt=""
              fill
              sizes="100vw"
              loading={isFirst ? "eager" : "lazy"}
              fetchPriority={isFirst ? "high" : "low"}
              className={`object-cover object-center transition-transform duration-[6000ms] ease-linear motion-reduce:transition-none ${
                isCurrent ? "scale-110 motion-reduce:scale-100" : "scale-100"
              }`}
            />
          </div>
        );
      })}

      <div className="absolute inset-0 z-[11] bg-black/60"></div>

      <div className="relative z-[20] max-w-[1400px] w-full text-center px-6">
        <p className="text-sm sm:text-base md:text-lg font-semibold uppercase tracking-[0.2em] text-orange-300 mb-4 md:mb-6">
          {dict.location}
        </p>
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 md:mb-8 leading-tight">
          {dict.titleLine1} <br className="hidden md:block" /> {dict.titleLine2}
        </h1>

        <p className="text-base sm:text-lg md:text-2xl lg:text-3xl font-light mb-8 md:mb-12 max-w-5xl mx-auto leading-relaxed text-gray-200">
          {dict.subtitle}
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6">
          <a
            href="#contact"
            className="w-full sm:w-auto bg-orange-400 hover:bg-orange-500 text-white font-semibold px-6 py-3 sm:px-10 sm:py-5 rounded-lg text-lg sm:text-xl shadow-lg transition-all active:scale-95 text-center"
          >
            {dict.getStarted}
          </a>
          <a
            href="#about"
            className="w-full sm:w-auto bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-6 py-3 sm:px-10 sm:py-5 rounded-lg text-lg sm:text-xl shadow-lg transition-all active:scale-95 text-center"
          >
            {dict.learnMore}
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
