"use client";
import React from "react";
import { FaBuilding, FaClipboardList } from "react-icons/fa";
import { MdOutlineLightbulb } from "react-icons/md";

const ServicesPreview: React.FC = () => (
  <section id="services" className="py-16 md:py-24 px-4 bg-white max-w-[1600px] mx-auto overflow-hidden transition-all">
    
    <div className="text-center px-4 mb-16 md:mb-24">
      
      <h2 className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-6 text-[#1E2B3E] leading-tight tracking-tight">
        Our Services
      </h2>
      <p className="text-xl sm:text-2xl lg:text-3xl text-gray-500 font-light max-w-4xl mx-auto leading-relaxed">
        Comprehensive Engineering Solutions for Modern Infrastructure
      </p>
    </div>

    <div className="relative w-full px-2 sm:px-10">
      
      <div className="absolute top-1/2 left-20 right-20 h-0.5 bg-gray-100 -z-0 hidden xl:block"></div>

      <div className="flex flex-col lg:flex-row justify-between items-stretch gap-16 lg:gap-8 xl:gap-12">

        <div className="bg-[#fafbfc] rounded-[2rem] md:rounded-[2.5rem] p-8 md:p-12 w-full lg:w-1/3 min-h-[380px] md:min-h-[450px] flex flex-col items-center text-center shadow-lg border border-gray-100 hover:border-[#1E2B3E] transition-all duration-500 relative z-10 group">
          <div className="bg-white rounded-full flex justify-center items-center shadow-md absolute -top-10 md:-top-12 left-1/2 -translate-x-1/2 w-20 h-20 md:w-24 md:h-24 z-20 border border-gray-100 transition-all duration-500 group-hover:scale-110 group-hover:shadow-xl">
            <FaBuilding className="text-gray-500 text-3xl md:text-5xl transition-colors group-hover:text-[#1E2B3E]" />
          </div>
          
          <div className="mt-12 md:mt-16">
            <h3 className="font-bold text-2xl md:text-3xl lg:text-4xl mb-4 md:mb-6 text-[#1E2B3E]">
                Structural Design
            </h3>
            <p className="text-base md:text-xl lg:text-2xl text-gray-600 leading-relaxed font-light">
              Advanced structural engineering and analysis for buildings, bridges, and infrastructure projects.
            </p>
          </div>
        </div>

        <div className="bg-[#fafbfc] rounded-[2rem] md:rounded-[2.5rem] p-8 md:p-12 w-full lg:w-1/3 min-h-[380px] md:min-h-[450px] flex flex-col items-center text-center shadow-lg border-2 border-orange-500/20 lg:border-gray-100 hover:border-[#1E2B3E] transition-all duration-500 relative z-10 group">
          <div className="bg-[#1E2B3E] rounded-full flex justify-center items-center shadow-xl absolute -top-10 md:-top-12 left-1/2 -translate-x-1/2 w-20 h-20 md:w-24 md:h-24 z-20 border-4 border-white transition-all duration-500 group-hover:scale-110 group-hover:bg-orange-500">
            <FaClipboardList className="text-white text-3xl md:text-5xl" />
          </div>
          
          <div className="mt-12 md:mt-16">
            <h3 className="font-bold text-2xl md:text-3xl lg:text-4xl mb-4 md:mb-6">
              <span className="text-orange-500">Project Management</span>
            </h3>
            <p className="text-base md:text-xl lg:text-2xl text-gray-600 leading-relaxed font-light">
              Full-cycle project management from planning to execution, ensuring timely delivery and quality control.
            </p>
          </div>
        </div>

        <div className="bg-[#fafbfc] rounded-[2rem] md:rounded-[2.5rem] p-8 md:p-12 w-full lg:w-1/3 min-h-[380px] md:min-h-[450px] flex flex-col items-center text-center shadow-lg border border-gray-100 hover:border-[#1E2B3E] transition-all duration-500 relative z-10 group">
          <div className="bg-white rounded-full flex justify-center items-center shadow-md absolute -top-10 md:-top-12 left-1/2 -translate-x-1/2 w-20 h-20 md:w-24 md:h-24 z-20 border border-gray-100 transition-all duration-500 group-hover:scale-110 group-hover:shadow-xl">
            <MdOutlineLightbulb className="text-gray-500 text-3xl md:text-5xl transition-colors group-hover:text-[#1E2B3E]" />
          </div>
          
          <div className="mt-12 md:mt-16">
            <h3 className="font-bold text-2xl md:text-3xl lg:text-4xl mb-4 md:mb-6 text-[#1E2B3E]">
                Engineering Consulting
            </h3>
            <p className="text-base md:text-xl lg:text-2xl text-gray-600 leading-relaxed font-light">
              Expert technical consultation for complex engineering challenges and detailed feasibility studies.
            </p>
          </div>
        </div>

      </div>
    </div>
  </section>
);

export default ServicesPreview;