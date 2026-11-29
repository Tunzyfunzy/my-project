"use client";

import React from "react";

export function Content5copy1() {
  return (
    <section id="Content5copy1" className=" bg-[#000000] px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="grid grid-cols-1 items-start gap-x-12 gap-y-16 md:gap-y-20 lg:grid-cols-[1fr_1.5fr] lg:gap-x-20">
          <div className="static top-20"> {/* Removed lg:sticky */}
            <p className="text-[#ffffff] mb-2 font-calibre-regular md:mb-4">Design Solution</p>
            <h1 className="text-[#ffffff] mb-2 text-5xl font-calibre-regular md:mb-6 md:text-6xl lg:text-7xl">
              The Solution
            </h1>
            <div className="prose">
              <div>
                <p className="font-calibre-regular text-[#ffffff]">
               I realized I had to focus on only the most important weather details and make sure the right texts were applied to them. I also removed clutter so users like busy people or travelers can instantly see what they need.


                </p>
                <p className="font-calibre-regular text-[#ffffff]">
                Small, weather-themed motions were added to make the app feel lively and engaging, without overwhelming users.
                I ensured every user interactions were also straightforward.
                </p>
                <p className="font-calibre-regular text-[#ffffff]">
                The result? An app that’s both practical and enjoyable, turning a daily chore into something quick, trustworthy, and even a little charming.
                </p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 md:gap-8">
          <div className="w-full">
          <a href="#">
          <div className="flex justify-center">
  <video 
    src="/src/videos/screen.mp4" 
    className="w-[250px] h-auto md:w-[300px] lg:w-[350px] object-cover"
    autoPlay 
    loop 
    muted
    playsInline
  />
</div>
          </a>
        </div>
          </div>
        </div>
      </div>
    </section>
  );
}