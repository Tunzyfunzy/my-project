// "use client";

// import React from "react";

// export function Testimonial4() {
//   return (
//     <div className="pt-20">
//       <section
//         id="relume"
//         className="bg-custom-light-blue px-[5%] py-16 text-black md:py-24 lg:py-28"
//       >
//         <div className="container">
//           <div className="mx-auto w-full max-w-lg text-center">
//             <blockquote className="text-xl font-calibre-regular !text-[28px] text-[#000000] md:text-4xl">
//               "Working with this designer was a game-changer for our project.
//               Their creativity and attention to detail truly brought our vision
//               to life!"
//             </blockquote>
//             <div className="mt-6 flex w-full flex-col items-center justify-center gap-3 text-center md:mt-8 md:w-auto md:flex-row md:gap-5 md:text-left">
//               <div>
//                 <img
//                   src="src/images/esther.png"
//                   alt="Testimonial avatar 1"
//                   className="size-14 min-h-14 min-w-14 rounded-full object-cover"
//                 />
//               </div>
//               <div className="mb-4 md:mb-0">
//                 <p className="font-viet-regular !text-[16px] text-[#333333]">Kanyin</p>
//                 <p className="text-sm !text-[14px] text-[#4b5563]">LeadDesigner, Axia</p>
//               </div>
             
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }
"use client";

import React from "react";
import { motion } from "framer-motion";

const floatingIcons = [
  { emoji: "🎨", className: "text-pink-400", x: -50, y: 40, duration: 5 },
  { emoji: "🖌️", className: "text-blue-500", x: 60, y: -30, duration: 6 },
  { emoji: "🖍️", className: "text-red-400", x: -70, y: 50, duration: 7 },
  { emoji: "📐", className: "text-yellow-400", x: 50, y: -40, duration: 8 },
  { emoji: "🖥️", className: "text-green-400", x: -40, y: 30, duration: 5.5 },
  { emoji: "📊", className: "text-purple-400", x: 80, y: -35, duration: 6.5 },
];

export function Testimonial4() {
  return (
    <div className="relative pt-14 overflow-hidden bg-[#E3ECFB]">
      {/* Floating Icons (spread out more) */}
      {floatingIcons.map((icon, index) => (
        <motion.div
          key={index}
          initial={{ x: icon.x, y: icon.y, scale: 1 }}
          animate={{ x: -icon.x, y: -icon.y, scale: 1.1 }}
          transition={{
            repeat: Infinity,
            duration: icon.duration,
            ease: "easeInOut",
            repeatType: "reverse",
          }}
          className={`absolute text-5xl opacity-40 ${icon.className}`}
          style={{
            top: `${Math.random() * 80 + 10}%`, // Adjusted range for smaller section
            left: `${Math.random() * 90 + 5}%`,
          }}
        >
          {icon.emoji}
        </motion.div>
      ))}

      <section
        id="Testimonial4"
        className="relative px-[5%] py-10 text-black md:py-24 lg:py-28"
      >
        <div className="container">
          <div className="mx-auto w-full max-w-lg text-center">
            <blockquote className="text-xl font-calibre-regular !text-[28px] text-black md:text-3xl">
              "Working with this designer was a game-changer for our project.
              Their creativity and attention to detail truly brought our vision
              to life!"
            </blockquote>
            <div className="mt-5 flex w-full flex-col items-center justify-center gap-3 text-center md:mt-6 md:w-auto md:flex-row md:gap-5 md:text-left">
              <div>
                <motion.img
                  src="src/images/esther.png"
                  alt="Testimonial avatar 1"
                  className="size-12 min-h-12 min-w-12 rounded-full object-cover shadow-lg"
                  initial={{ scale: 1 }}
                  animate={{ scale: 1.05 }}
                  transition={{
                    repeat: Infinity,
                    duration: 2,
                    ease: "easeInOut",
                    repeatType: "reverse",
                  }}
                />
              </div>
              <div className="mb-3 md:mb-0">
                <p className="font-viet-medium !text-[14px] text-[#222222]">
                  Kanyin
                </p>
                <p className="text-sm !text-[12px] text-[#444444]">
                  Lead Designer, Axia
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}