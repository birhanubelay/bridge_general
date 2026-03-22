// "use client";
// import React from "react";
// import { FaCheckCircle } from "react-icons/fa";

// const points = [
//   "Comprehensive multidisciplinary expertise",
//   "Commitment to sustainable development",
//   "State-of-the-art GIS and planning tools",
//   "Strong stakeholder engagement practices",
//   "Deep understanding of Ethiopian context",
//   "Timely project delivery and quality assurance",
// ];

// const CommitmentSection: React.FC = () => (
//   // Updated to max-w-[1600px] and reduced px-4 to match your wide layout preference
//   <section className="py-24 px-4 max-w-[1600px] mx-auto">
    
//     {/* Title updated to theme color #1E2B3E and kept at a powerful size */}
//     <h2 className="text-5xl md:text-6xl font-bold mb-4 text-[#1E2B3E] px-4">
//       What Sets Us Apart
//     </h2>
    
//     {/* Subtitle font size matches the premium look */}
//     <p className="mb-16 text-2xl text-gray-600 font-light px-4">
//       Our commitment to excellence in every project
//     </p>

//     {/* Grid with wide gap; max-w on items makes the boxes "thinner" */}
//     <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 px-4">
//       {points.map((item, idx) => (
//         <div 
//           key={idx} 
//           // Added max-w-[650px] to make the boxes thinner and mx-auto/ml-0 to align them
//           className="bg-white rounded-2xl shadow-lg p-8 flex items-center border border-gray-100 transition-all hover:shadow-xl w-full max-w-[650px]"
//         >
//           {/* Icon stays orange for that professional pop */}
//           <FaCheckCircle className="text-orange-400 mr-6 text-3xl flex-shrink-0" />
          
//           {/* List item text size kept large and readable */}
//           <span className="text-[#1E2B3E] text-xl md:text-2xl font-medium">
//             {item}
//           </span>
//         </div>
//       ))}
//     </div>
//   </section>
// );

// export default CommitmentSection;

"use client";
import React from "react";
import { FaCheckCircle } from "react-icons/fa";

const points = [
  "Comprehensive multidisciplinary expertise",
  "Commitment to sustainable development",
  "State-of-the-art GIS and planning tools",
  "Strong stakeholder engagement practices",
  "Deep understanding of Ethiopian context",
  "Timely project delivery and quality assurance",
];

const CommitmentSection: React.FC = () => (
  // Reduced pt-8 on mobile to remove the "too much space" at the top
  <section className="pt-8 md:pt-24 pb-16 md:pb-24 px-6 md:px-12 lg:px-16 max-w-[1600px] mx-auto overflow-hidden transition-all">
    
    {/* Title: text-3xl matches your "Core Values" mobile size exactly */}
    <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold mb-4 text-[#1E2B3E] leading-tight transition-all  tracking-tight">
      What Sets Us Apart
    </h2>
    
    {/* Subtitle: Scaled down for mobile to keep the header compact */}
    <p className="mb-10 md:mb-16 text-lg sm:text-xl md:text-2xl text-gray-500 font-light transition-all">
      Our commitment to excellence in every project
    </p>

    {/* Grid: 1 column on mobile, 2 columns on desktop */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 lg:gap-12">
      {points.map((item, idx) => (
        <div 
          key={idx} 
          // max-w-[650px] on desktop, w-full on mobile
          className="bg-white rounded-2xl shadow-lg p-6 md:p-8 flex items-center border border-gray-50 transition-all duration-300 hover:shadow-xl hover:border-orange-100 hover:-translate-y-1 group w-full lg:max-w-[650px]"
        >
          {/* Icon stays proportional */}
          <div className="flex-shrink-0 mr-4 md:mr-6">
            <FaCheckCircle className="text-orange-400 text-2xl md:text-3xl transition-transform group-hover:scale-110" />
          </div>
          
          {/* List item text: text-base on mobile, text-2xl on desktop */}
          <span className="text-[#1E2B3E] text-base sm:text-lg md:text-xl lg:text-2xl font-medium leading-snug">
            {item}
          </span>
        </div>
      ))}
    </div>
  </section>
);

export default CommitmentSection;