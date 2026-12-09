import React from "react";
import type { IconType } from "react-icons";
import { 
  FaMapMarkedAlt, 
  FaDraftingCompass, 
  FaUsers, 
  FaRoad, 
  FaGlobeAfrica, 
  FaClipboardCheck 
} from "react-icons/fa";

import type { Dictionary } from "@/i18n/dictionaries";

// Icon and card colour for each service, in the same order as the translated items.
const serviceStyles: { icon: IconType; dark: boolean }[] = [
  { icon: FaMapMarkedAlt, dark: true },
  { icon: FaDraftingCompass, dark: false },
  { icon: FaUsers, dark: false },
  { icon: FaRoad, dark: true },
  { icon: FaGlobeAfrica, dark: true },
  { icon: FaClipboardCheck, dark: false },
];

const DetailedServices = ({ dict }: { dict: Dictionary["aboutPage"]["services"] }) => (
  <section className="pt-8 md:pt-24 pb-16 md:pb-24 px-4 md:px-6 max-w-[1600px] mx-auto overflow-hidden transition-all">
    
    <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold mb-12 md:mb-16 text-[#1E2B3E] px-4 tracking-tight">
      {dict.title}
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-32 lg:gap-x-48 gap-y-12 md:gap-y-16 px-4">
      {dict.items.map((service, idx) => {
        const { icon: Icon, dark } = serviceStyles[idx];

        return (
          <div
            key={idx}
            className={`relative p-8 sm:p-10 rounded-[2rem] shadow-2xl flex flex-col min-h-[350px] md:min-h-[400px] transition-all duration-300 hover:scale-[1.01] ${
              dark
                ? "bg-[#1E2B3E] text-white"
                : "bg-white text-[#1E2B3E] border border-gray-100"
            }`}
          >
            <span className={`absolute -top-7 left-8 md:left-10 rounded-full p-4 shadow-lg border border-gray-50 transition-colors ${dark ? "bg-white" : "bg-[#1E2B3E]"}`}>
              <Icon 
                size={30} 
                className={dark ? "text-[#1E2B3E]" : "text-white"}
                aria-hidden="true"
              />
            </span>

            <h3
              className={`font-bold text-2xl md:text-3xl mb-6 mt-4 md:mt-6 ${
                dark ? "text-white" : "text-[#1E2B3E]"
              }`}
            >
              {service.title}
            </h3>

            <ul className="list-disc ml-6 space-y-3">
              {service.points.map((point) => (
                <li key={point} className="text-base md:text-xl font-light leading-relaxed opacity-90">
                  {point}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  </section>
);

export default DetailedServices;