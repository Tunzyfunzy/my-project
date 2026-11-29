"use client";

import React from "react";

export function Layout24() {
  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28 bg-custom-light-blue">
      <div className="container">
        <div className="grid grid-cols-1 gap-y-12 md:grid-cols-2 md:items-center md:gap-x-12 lg:gap-x-20">
          <div>
          <p className="mb-3 font-semibold md:mb-4">Design Solution</p>
            <h3 className="mb-5 text-4xl font-bold leading-[1.2] md:mb-6 md:text-5xl lg:text-6xl">
              The Solution
            </h3>
            <p className="md:text-md">
              I am a passionate UI/UX designer dedicated to creating
              user-friendly and visually appealing digital experiences. My goal
              is to blend creativity with functionality to enhance user
              satisfaction.
            </p>
          </div>
          <div>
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
      </div>
    </section>
  );
}
