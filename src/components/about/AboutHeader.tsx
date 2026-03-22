"use client";
import React from "react";

const AboutHeader: React.FC = () => (
  <section className="bg-[#0a192f] text-white px-6 py-20 md:py-32 min-h-[50vh] flex items-center">
    <div className="max-w-screen-xl mx-auto text-center">
      
      <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 md:mb-8 tracking-tight leading-tight">
        About Bridge General Engineering
      </h1>
      <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-light leading-relaxed max-w-5xl mx-auto opacity-90">
        Bridge General Engineering Consultant PLC is a multidisciplinary engineering 
        and urban planning consulting firm based in Mekelle, Ethiopia. We deliver 
        innovative, sustainable, and reliable engineering solutions.
      </p>
      
    </div>
  </section>
);

export default AboutHeader;