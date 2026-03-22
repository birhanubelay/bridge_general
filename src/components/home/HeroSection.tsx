"use client";
import React, { useState, useEffect } from "react";

const heroImages = [
  "/images/bridge1.jpg",
  "/images/bridge2.jpg",
  "/images/bridge3.jpg",
  "/images/bridge4.jpg",
  "/images/bridge5.jpg",
  "/images/bridge6.jpg",
  "/images/bridge7.jpg",
];

const HeroSection: React.FC = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const [prevImage, setPrevImage] = useState(heroImages.length - 1);

  useEffect(() => {
    const interval = setInterval(() => {
      setPrevImage(currentImage);
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000); 
    return () => clearInterval(interval);
  }, [currentImage]);

  return (
    <section id="home" className="relative flex flex-col justify-center items-center w-full h-screen min-h-[600px] text-white overflow-hidden bg-gray-900">
      
      {heroImages.map((image, index) => {
        const isCurrent = index === currentImage;
        const isPrev = index === prevImage;

        return (
          <div
            key={index}
            className={`absolute inset-0 w-full h-full transition-opacity duration-[2000ms] ease-in-out ${
              isCurrent ? "opacity-100 z-10" : isPrev ? "opacity-100 z-0" : "opacity-0 z-0"
            }`}
          >
            <div 
                className={`absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat transition-transform duration-[6000ms] ease-linear ${
                    isCurrent ? "scale-110" : "scale-100"
                }`}
                style={{ backgroundImage: `url(${image})` }}
            />
          </div>
        );
      })}

      <div className="absolute inset-0 z-[11] bg-black/60"></div>

      <div className="relative z-[20] max-w-[1400px] w-full text-center px-6">
       
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 md:mb-8 leading-tight">
          Building Excellence Through <br className="hidden md:block" /> Engineering Innovation
        </h1>
        
        <p className="text-base sm:text-lg md:text-2xl lg:text-3xl font-light mb-8 md:mb-12 max-w-5xl mx-auto leading-relaxed text-gray-200">
          Bridge General Engineering Consultant provides world-class engineering solutions
          for infrastructure, construction, and development projects.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6">
          <a
            href="#contact"
            className="w-full sm:w-auto bg-orange-400 hover:bg-orange-500 text-white font-semibold px-6 py-3 sm:px-10 sm:py-5 rounded-lg text-lg sm:text-xl shadow-lg transition-all active:scale-95 text-center"
          >
            Get Started
          </a>
          <a
            href="#about"
            className="w-full sm:w-auto bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-6 py-3 sm:px-10 sm:py-5 rounded-lg text-lg sm:text-xl shadow-lg transition-all active:scale-95 text-center"
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;