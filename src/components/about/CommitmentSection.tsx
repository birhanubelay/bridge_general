import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import type { Dictionary } from "@/i18n/dictionaries";

const CommitmentSection = ({ dict }: { dict: Dictionary["aboutPage"]["commitment"] }) => (
  <section className="pt-8 md:pt-24 pb-16 md:pb-24 px-6 md:px-12 lg:px-16 max-w-[1600px] mx-auto overflow-hidden transition-all">
    <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold mb-4 text-[#1E2B3E] leading-tight transition-all tracking-tight">
      {dict.title}
    </h2>

    <p className="mb-10 md:mb-16 text-lg sm:text-xl md:text-2xl text-gray-500 font-light transition-all">
      {dict.subtitle}
    </p>

    <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 lg:gap-12">
      {dict.points.map((item) => (
        <li
          key={item}
          className="bg-white rounded-2xl shadow-lg p-6 md:p-8 flex items-center border border-gray-50 transition-all duration-300 hover:shadow-xl hover:border-orange-100 hover:-translate-y-1 group w-full lg:max-w-[650px]"
        >
          <div className="flex-shrink-0 mr-4 md:mr-6">
            <FaCheckCircle className="text-orange-400 text-2xl md:text-3xl transition-transform group-hover:scale-110" aria-hidden="true" />
          </div>

          <span className="text-[#1E2B3E] text-base sm:text-lg md:text-xl lg:text-2xl font-medium leading-snug">
            {item}
          </span>
        </li>
      ))}
    </ul>
  </section>
);

export default CommitmentSection;
