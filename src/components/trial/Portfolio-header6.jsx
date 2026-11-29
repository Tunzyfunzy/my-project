"use client"

import React from "react";

export function Portfolio_header6() {
  return (
    <section id="Portfolio_header6">
      <div className="flex flex-col">
        <div className="relative flex-1 ">
        <img 
  src="./src/images/want.png" 
  className="w-full h-auto object-cover max-w-full mx-auto" 
  alt="Landing Page Design"
/>
        </div>
        <div className="px-[5%]">
          <div className="container max-w-full">
            <div className="grid grid-cols-1 items-start gap-12 py-12 md:grid-cols-[1.5fr_1fr] md:py-16 lg:gap-x-20 lg:py-20">
              <div>
                <h1 className="mb-5 text-5xl font-calibre-semibold md:mb-6 md:text-9xl lg:text-10xl text-[#202124]">
                  SynapseLearn
                </h1>
                <p className="font-viet-regular !text-[#5f636b]">
                  With student engagement in tech education declining and only 50% of learners feeling adequately prepared for real-world skills, there is a clear opportunity to innovate.
                </p>
                <div className="mt-5 flex flex-wrap gap-2 md:mt-6">
                  <li className="flex">
                    <span className="bg-[#E3ecfb] px-2 py-1 !text-[14px] text-[#3c4043] font-viet-medium rounded-[4px]">
                      Web Design
                    </span>
                  </li>
                  <li className="flex">
                    <span className="bg-[#E3ecfb] px-2 py-1 !text-[14px] text-[#3c4043] font-viet-medium rounded-[4px]">
                      Landing Page
                    </span>
                  </li>
                  <li className="flex">
                    <span className="bg-[#E3ecfb] px-2 py-1 !text-[14px] text-[#3c4043] font-viet-medium rounded-[4px]">
                      Responsive Design
                    </span>
                  </li>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <h3 className="mb-2 text-md font-calibre-semibold leading-[1.4] md:text-xl text-[#3c4043]">Client</h3>
                  <p className="font-calibre-regular text-[#5f636b]">Axia Africa</p>
                </div>
                <div>
                  <h3 className="mb-2 text-md font-calibre-semibold leading-[1.4] md:text-xl text-[#3c4043]">Timeline</h3>
                  <p className="font-calibre-regular text-[#5f636b]">August 2023 - October 2023</p>
                </div>
                <div>
                  <h3 className="mb-2 text-md font-calibre-semibold leading-[1.4] md:text-xl text-[#3c4043]">Role</h3>
                  <p className="font-calibre-regular text-[#5f636b]">Designer</p>
                </div>
                <div>
                  <h3 className="mb-2 text-md font-calibre-semibold leading-[1.4] md:text-xl text-[#3c4043]">Website</h3>
                  <a href="#" target="_blank" rel="noopener" className="underline font-calibre-regular text-[#5f636b]">
                    www.synapselearn.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}