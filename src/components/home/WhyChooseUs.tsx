"use client";
import React from "react";
import { FaUsers, FaAward } from "react-icons/fa";
import { MdOutlineBolt } from "react-icons/md";

const WhyChooseUs: React.FC = () => (
  <section id="why-choose-us" className="relative bg-white py-16 md:py-28 px-4 max-w-[1600px] mx-auto overflow-hidden transition-all">

    <div className="absolute top-0 left-10 right-10 h-[1px] bg-gray-100 hidden md:block"></div>

    <div className="text-center mb-16 md:mb-24 px-6">
      <h2 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-[#1E2B3E] tracking-tight">
        Why Choose Us
      </h2>
      <div className="h-1.5 w-20 bg-orange-500 mx-auto mt-4 rounded-full"></div>
    </div>

    <div className="flex flex-col gap-8 md:gap-16 px-4 md:px-10 lg:px-20">

      <div className="flex items-center justify-start">
        <div className="flex flex-row items-center gap-6 md:gap-10 border-2 border-gray-100 rounded-[2rem] md:rounded-full py-6 px-6 md:py-8 md:px-10 w-full md:max-w-[850px] bg-white shadow-lg hover:shadow-xl transition-all duration-300 hover:border-orange-500/30 group">
          
          <div className="flex-shrink-0 bg-[#1E2B3E] w-16 h-16 md:w-24 md:h-24 rounded-full flex items-center justify-center shadow-md transition-transform duration-500 group-hover:rotate-[360deg] group-hover:bg-orange-500">
            <FaUsers className="text-white text-2xl md:text-4xl" />
          </div>

          <div className="flex-1">
            <p className="text-xl md:text-3xl font-bold text-orange-500 mb-1 md:mb-2">
              Expert Team
            </p>
            <p className="text-sm md:text-xl text-gray-700 leading-relaxed font-light">
              Highly qualified engineers with extensive industry experience.
            </p>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-end">
        <div className="flex flex-row items-center gap-6 md:gap-10 border-2 border-gray-100 rounded-[2rem] md:rounded-full py-6 px-6 md:py-8 md:px-10 w-full md:max-w-[850px] bg-white shadow-lg hover:shadow-xl transition-all duration-300 hover:border-orange-500/30 group">

          <div className="flex-shrink-0 bg-[#1E2B3E] w-16 h-16 md:w-24 md:h-24 rounded-full flex items-center justify-center shadow-md transition-transform duration-500 group-hover:rotate-[360deg] group-hover:bg-orange-500">
            <FaAward className="text-white text-2xl md:text-4xl" />
          </div>

          <div className="flex-1">
            <p className="text-xl md:text-3xl font-bold text-orange-500 mb-1 md:mb-2">
              Quality Standards
            </p>
            <p className="text-sm md:text-xl text-gray-600 leading-relaxed font-light">
              Commitment to international quality and safety standards.
            </p>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-start">
        <div className="flex flex-row items-center gap-6 md:gap-10 border-2 border-gray-100 rounded-[2rem] md:rounded-full py-6 px-6 md:py-8 md:px-10 w-full md:max-w-[850px] bg-white shadow-lg hover:shadow-xl transition-all duration-300 hover:border-orange-500/30 group">

          <div className="flex-shrink-0 bg-[#1E2B3E] w-16 h-16 md:w-24 md:h-24 rounded-full flex items-center justify-center shadow-md transition-transform duration-500 group-hover:rotate-[360deg] group-hover:bg-orange-500">
            <MdOutlineBolt className="text-white text-2xl md:text-4xl" />
          </div>

          <div className="flex-1">
            <p className="text-xl md:text-3xl font-bold text-orange-500 mb-1 md:mb-2">
              Innovation
            </p>
            <p className="text-sm md:text-xl text-gray-700 leading-relaxed font-light">
              Cutting-edge engineering solutions using latest technology.
            </p>
          </div>
        </div>
      </div>

    </div>
  </section>
);

export default WhyChooseUs;