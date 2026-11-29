"use client";

import React from "react";
import { BiLogoInstagram, BiLogoLinkedinSquare } from "react-icons/bi";

export function Footer4() {
  return (
    <footer id="Footer4" className="px-[5%] py-12 md:py-16 lg:py-18">
      <div className="container">
        <div className="h-px w-full border-1.5 bg-[#e8e9ea] mb-8 md:mb-12 lg:mb-14" />
        <div className="grid grid-cols-1 items-center justify-center justify-items-center gap-x-[4vw] gap-y-8 pb-8 md:pb-12 lg:grid-cols-[0.25fr_1fr_0.25fr] lg:justify-between lg:gap-y-4 lg:pb-14">
          <a href="#" className="lg:justify-self-start">
            <img
              src="/src/images/logo_new.png"
              alt="Logo image"
              className="h-16 w-auto md:h-16q lg:h-20 object-contain"
            />
          </a>
          <ul className="grid grid-flow-row grid-cols-1 items-start justify-center justify-items-center gap-6 md:grid-flow-col md:grid-cols-[max-content] md:justify-center md:justify-items-start">
            <li className="font-viet-regular !text-[#3c4043]">
              <a href="/">Home</a>
            </li>
          </ul>
          <div className="flex items-start justify-start justify-items-center gap-x-3 lg:justify-self-end">
            <a
              href="https://www.instagram.com/big_bad_vic/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <BiLogoInstagram className="size-6" />
            </a>
            <a
              href="https://www.linkedin.com/in/tundeoyeleke/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <BiLogoLinkedinSquare className="size-6" />
            </a>
          </div>
        </div>
        <div className="flex flex-col-reverse items-center justify-center justify-items-center pb-2 pt-4 text-sm md:flex-row md:gap-x-6 md:pb-0 md:pt-6">
          <ul className="grid grid-flow-row grid-cols-[max-content] items-center justify-center justify-items-center gap-y-4 text-sm md:grid-flow-col md:gap-x-6 md:gap-y-0">
            <p className="mt-6 md:mt-0 text-[#5c636b] font-viet-regular">
              © 2026 My Portfolio. All rights reserved.
            </p>
          </ul>
        </div>
      </div>
    </footer>
  );
}
