"use client";
import React from "react";

const VisionMission: React.FC = () => {
  const coreValues = [
    {
      title: "Professionalism",
      desc: "Upholding high ethical and technical standards",
    },
    {
      title: "Sustainability",
      desc: "Promoting environmentally and socially responsible solutions",
    },
    {
      title: "Innovation",
      desc: "Utilizing modern planning tools, GIS, and design technologies",
    },
    {
      title: "Client Satisfaction",
      desc: "Meeting client needs efficiently and effectively",
    },
  ];

  return (
    <section className="py-16 md:py-24 px-4 bg-white max-w-[1600px] mx-auto font-sans transition-all">
      
      <div className="flex flex-col md:flex-row gap-8 md:gap-12 mb-20 md:mb-32 px-2 md:px-4">
        
        <div className="relative bg-white rounded-[1.5rem] md:rounded-[2rem] shadow-[0_10px_40px_rgba(0,0,0,0.06)] p-8 md:p-12 flex-1 overflow-hidden border border-gray-50">
          <div className="absolute left-0 top-0 bottom-0 w-2 md:w-4 bg-orange-400 rounded-r-2xl"></div>
          <h3 className="font-bold text-2xl md:text-4xl mb-4 md:mb-6 text-[#1E2B3E]">Vision</h3>
          <p className="text-base sm:text-lg md:text-2xl text-slate-600 leading-relaxed font-light">
            To become one of Ethiopia's leading engineering consulting firms, recognized for innovative designs, sustainable solutions, and professional excellence.
          </p>
        </div>

        <div className="relative bg-white rounded-[1.5rem] md:rounded-[2rem] shadow-[0_10px_40px_rgba(0,0,0,0.06)] p-8 md:p-12 flex-1 overflow-hidden border border-gray-50">
          <div className="absolute left-0 top-0 bottom-0 w-2 md:w-4 bg-orange-400 rounded-r-2xl"></div>
          <h3 className="font-bold text-2xl md:text-4xl mb-4 md:mb-6 text-[#1E2B3E]">Mission</h3>
          <p className="text-base sm:text-lg md:text-2xl text-slate-600 leading-relaxed font-light">
            To deliver high-quality consulting services that promote safe, efficient, and sustainable infrastructure development.
          </p>
        </div>
      </div>
      <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-[#1E2B3E] mb-12 md:mb-20 px-4 md:px-6 tracking-tight">
        Core Values
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 lg:gap-x-12 gap-y-16 md:gap-y-20 px-4">
        {coreValues.map((value, index) => (
          <div key={index} className="flex flex-col w-full max-w-[320px] sm:max-w-[400px] mx-auto group">
            
            <div className="relative border-t-2 border-r-2 border-b-2 border-slate-200 rounded-tr-[2.5rem] md:rounded-tr-[3rem] rounded-bl-[2.5rem] md:rounded-bl-[3rem] p-4 pb-6 bg-white z-10 transition-colors group-hover:border-orange-200">
              
              <div className="absolute -top-3 -left-1 w-5 h-5 md:w-6 md:h-6 rounded-full border-2 border-slate-300 bg-white z-30"></div>
              
              <div className="bg-[#1E2B3E] text-white rounded-full py-4 md:py-6 px-4 text-center shadow-lg transition-transform group-hover:scale-[1.02]">
                <span className="text-lg md:text-2xl font-bold tracking-tight block">
                  {value.title}
                </span>
              </div>
            </div>
            <div className="relative border-l-2 border-b-2 border-slate-200 rounded-bl-[2.5rem] md:rounded-bl-[3rem] rounded-br-[1rem] p-8 md:p-10 pt-10 md:pt-14 min-h-[180px] md:min-h-[220px] flex items-center bg-white -mt-[2px] z-0 transition-colors group-hover:border-orange-200">
              
              <p className="text-lg md:text-2xl text-slate-700 leading-snug font-medium">
                {value.desc}
              </p>
              
              <div className="absolute -bottom-3 -right-1 w-5 h-5 md:w-6 md:h-6 rounded-full bg-orange-400 shadow-md z-30 transition-transform group-hover:scale-125"></div>
            </div>
            
          </div>
        ))}
      </div>
    </section>
  );
};

export default VisionMission;