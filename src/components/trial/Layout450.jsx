"use client";

import { Button } from "@relume_io/relume-ui";
import React from "react";
import { RxChevronRight } from "react-icons/rx";

export function Layout450() {
  return (
    <section id="Layout450" className="px-[5%] py-12 md:py-24 lg:py-16  bg-custom-light-blue">
      <div className="container">
        <div className="mb-12 max-w-lg md:mb-18 lg:mb-12">
          <p className="mb-3 font-calibre-regular md:mb-4 text-[#3c4043]">Design Iteration</p>
          <h1 className="mb-2 text-5xl font-calibre-regular md:mb-6 md:text-6xl lg:text-7xl text-[#202124]">
              The Iteration
           </h1>
                  <div className="prose">
              <div>
              <p className = "font-viet-regular text-[#5f636b]">
                   I started by designing the desktop version first, then adjusted the layout and features to create a mobile-friendly experience. My initial design for the landing page was functional but lacked visual energy. 
                  </p>
                  <p className = "font-viet-regular text-[#5f636b]">
                   After collaborating with the product managers and incorporating their feedback, I refined the layout, visuals, and user flow. The final design was approved by the team and praised for its balance of creativity and clarity. 
                  </p>
              </div>
            </div>
                  

                  
        </div>
        <div className="mb-12 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 md:gap-16">
        <div className="text-left">
        <p className="mb-1 font-calibre-semibold">New Design</p>
            <img
              src="/src/images/Final.png"
              className="mt-2 w-full object-cover sm:h-auto h-auto"
              alt="New Landing Page"
            />
        </div>
           <div className="text-left">
           <p className="mb-1 font-calibre-semibold">Old Design</p>
            <img
              src="/src/images/Landing.png"
              className="mt-2 w-full object-cover sm:h-auto h-auto"
              alt="Old Landing Page"
            />
        </div>
        </div>
      </div>
    </section>
  );
}
