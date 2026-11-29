"use client";

import React from "react";

export function Layout142() {
  return (
    <section id="Layout142" className="px-[5%] py-16 md:py-24 lg:py-28 bg-black">
      <div className="container">
      <div className="ml-[5%] mb-12 max-w-lg md:mb-18 lg:mb-12">
          <p className="mb-2 font-calibre-regular md:mb-4 text-white">Design Solution</p>
          <h1 className="mb-2 text-5xl font-calibre-regular md:mb-6 md:text-6xl lg:text-7xl text-white">
          “SynapseLearn: Tech So Engaging, Boring’s Not on the Syllabus.”
</h1>
                  <p className = "font-viet-regular text-[#ffffff]">
                  The landing page is designed to showcase how learning tech skills can be engaging and enjoyable, while also being beginner-friendly.
              </p>
        </div>
        <div className="w-full">
          <a href="#">
            <video 
              src="/src/videos/vidd1.mp4" 
              className="w-full aspect-video object-cover" 
              autoPlay 
              loop 
              muted
              playsInline
            />
          </a>
        </div>
      </div>
    </section>
  );
}

