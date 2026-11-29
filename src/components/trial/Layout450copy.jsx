"use client";

import { Button } from "@relume_io/relume-ui";
import React from "react";
import { RxChevronRight } from "react-icons/rx";

export function Layout450copy() {
  return (
    <section id="Layout450copy" className="px-[5%] py-12 md:py-24 lg:py-16  bg-custom-light-blue">
      <div className="container">
        <div className="mb-12 max-w-lg md:mb-18 lg:mb-20">
          <p className="mb-3 font-calibre-regular md:mb-4 text-[#3c4043]">Design Iteration</p>
          <h1 className="mb-2 text-5xl font-calibre-regular md:mb-6 md:text-6xl lg:text-7xl text-[#202124]">
              The Iteration
           </h1>
                  <div className="prose">
              <div>
              <p className = "font-viet-regular text-[#5f636b]">
I conducted two rounds of usability studies. The findings from the first study helped guide the design process from wireframes to mockups. In the second study, a high-fidelity prototype was used to reveal which aspects of the mockups needed refining.
                  </p>
                  <p className = "font-viet-regular text-[#5f636b]">
                  Early designs allowed for some customization, but after the usability studies, I made the necessary adjustments. My aim is to conduct more user research to determine any new areas of need.
                  </p>
              </div>
            </div>
                  

                  
        </div>
        <div className="mb-12 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 md:gap-16">
        <div className="text-center">
  <p className="mb-1 font-calibre-semibold">Old Design</p>
  <div className="flex flex-col items-center">
    <img
      src="/src/images/old_1.png"
      className="w-[350px] h-auto md:w-[350px] lg:w-[350px] object-contain"
      alt="Old Design"
    />
  </div>
</div>
           <div className="text-center">
          <p className="mb-1 font-calibre-semibold">New Design</p>
          <div className="flex justify-center">
          <video 
      src="/src/videos/new_1.mp4" 
      className="w-[350px] h-auto md:w-[350px] lg:w-[350px] object-cover outline-none border-none"
      alt="New Mobile Design"
      autoPlay 
      loop 
      muted
      playsInline
    />
</div>
        </div>
        </div>
      </div>
    </section>
  );
}
