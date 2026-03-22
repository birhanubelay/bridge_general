
"use client";
import React from "react";
import { IconType } from "react-icons"; 
import { 
  FaMapMarkedAlt, 
  FaDraftingCompass, 
  FaUsers, 
  FaRoad, 
  FaGlobeAfrica, 
  FaClipboardCheck 
} from "react-icons/fa";

interface Service {
  title: string;
  icon: IconType; 
  points: string[];
  dark: boolean;
}

const services: Service[] = [
  {
    title: "Urban Planning & Development",
    icon: FaMapMarkedAlt, 
    points: [
      "Urban master planning and land-use studies",
      "City structure and local development planning",
      "Sustainable urban infrastructure design",
      "Community and environmental planning",
    ],
    dark: true,
  },
  {
    title: "Structure Plans & LDPs",
    icon: FaDraftingCompass,
    points: [
      "Urban renewal and redevelopment studies",
      "Detailed neighborhood and site planning",
      "Land use and zoning analysis",
      "Spatial and infrastructure integration planning",
    ],
    dark: false,
  },
  {
    title: "Socio-Economic Studies",
    icon: FaUsers,
    points: [
      "Socio-economic baseline assessments",
      "Environmental and social impact assessments (ESIA)",
      "Community consultation and stakeholder engagement",
      "Sustainable development strategies",
    ],
    dark: false,
  },
  {
    title: "Infrastructure Planning",
    icon: FaRoad,
    points: [
      "Transportation and road network planning",
      "Urban drainage and utility layout planning",
      "Public facility and open-space planning",
      "Infrastructure optimization studies",
    ],
    dark: true,
  },
  {
    title: "GIS & Data Management",
    icon: FaGlobeAfrica,
    points: [
      "GIS-based spatial analysis",
      "Land use mapping and urban database creation",
      "Remote sensing applications for urban development",
      "Digital mapping and surveying services",
    ],
    dark: true,
  },
  {
    title: "Project Management",
    icon: FaClipboardCheck,
    points: [
      "Professional project coordination, technical supervision, and institutional capacity building.",
      "Project planning, control and technical supervision",
      "Institutional capacity development",
      "Policy and strategy formulation support",
      "Quality assurance and project monitoring",
    ],
    dark: false,
  },
];

const DetailedServices: React.FC = () => (
  <section className="pt-8 md:pt-24 pb-16 md:pb-24 px-4 md:px-6 max-w-[1600px] mx-auto overflow-hidden transition-all">
    
    <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold mb-12 md:mb-16 text-[#1E2B3E] px-4 tracking-tight">
      Our Services
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-32 lg:gap-x-48 gap-y-12 md:gap-y-16 px-4">
      {services.map((service, idx) => {
        const Icon = service.icon;

        return (
          <div
            key={idx}
            className={`relative p-8 sm:p-10 rounded-[2rem] shadow-2xl flex flex-col min-h-[350px] md:min-h-[400px] transition-all duration-300 hover:scale-[1.01] ${
              service.dark 
                ? "bg-[#1E2B3E] text-white" 
                : "bg-white text-[#1E2B3E] border border-gray-100"
            }`}
          >
            <span className={`absolute -top-7 left-8 md:left-10 rounded-full p-4 shadow-lg border border-gray-50 transition-colors ${service.dark ? "bg-white" : "bg-[#1E2B3E]"}`}>
              <Icon 
                size={30} 
                className={service.dark ? "text-[#1E2B3E]" : "text-white"} 
              />
            </span>

            <h4
              className={`font-bold text-2xl md:text-3xl mb-6 mt-4 md:mt-6 ${
                service.dark ? "text-white" : "text-[#1E2B3E]"
              }`}
            >
              {service.title}
            </h4>

            <ul className="list-disc ml-6 space-y-3">
              {service.points.map((point, i) => (
                <li key={i} className="text-base md:text-xl font-light leading-relaxed opacity-90">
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