"use client";

import React from "react";

export function Content5copy() {
  return (
    <section id="Content5copy" className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="grid grid-cols-1 items-start gap-x-12 gap-y-16 md:gap-y-20 lg:grid-cols-[1fr_1.5fr] lg:gap-x-20">
          <div className="static top-20 lg:sticky">
          <p className="mb-2 font-calibre-regular md:mb-4 text-[#3c4043]">Design System</p>
          <h1 className="mb-2 text-5xl font-calibre-regular md:mb-6 md:text-6xl lg:text-7xl text-[#202124]">
  The System
</h1>
            <div className="prose">
              <div>
                <p className = "font-calibre-regular text-[#5f636b]">
                I aimed for a design that feels both lively and polished. I chose a unique color scheme to make the App stand out from competitor's Apps. 
                </p>
                <p className = "font-calibre-regular text-[#5f636b]">
                As the project grew, I built a design system with reusable styles and components. This kept the look consistent, saved time, and made it easier for me to make adjustments where necessary.
                </p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 md:gap-8">
            <div>
              <img
                src="/src/images/fig5.png"
                alt="Design System"
              />
            </div>
            <div>
              <img
                src="/src/images/fig6.png"
                alt="Components"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
