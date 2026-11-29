"use client";

import React from "react";

export function Cta7() {
  return (
    <section id="Cta7" className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container grid w-full grid-cols-1 items-center justify-between gap-6 md:grid-cols-[1fr_max-content] md:gap-x-12 md:gap-y-8 lg:gap-x-20">
        <div className="md:mr-12 lg:mr-0">
          <div className="w-full max-w-lg">
            <h2 className="mb-3 text-4xl font-calibre-semibold leading-[1.2] !text-[32px] text-[#3c4043] md:mb-4 md:text-5xl lg:text-6xl">
              Let's work and Create Something Amazing Together
            </h2>
            <p className="md:text-md font-viet-regular !text-[20px] !text-[#5f636b]">
              I’m here to bring your ideas to life.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-center md:justify-start gap-auto">
          <a
            href="mailto:product@otdesign.org"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="text-[#4b5563] font-viet-regular text-[18px] w-full md:w-auto px-16 py-2 rounded-[4px] border border-[#3c4043] bg-transparent hover:bg-[#f0f0f0] transition-colors">
              product@otdesign.org
            </button>
          </a>
        </div>
      </div>
    </section>
  );
}
