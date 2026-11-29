"use client";

import { Button } from "@relume_io/relume-ui";
import React from "react";
import { RxChevronRight } from "react-icons/rx";

export function Portfolio8() {
  return (
    <section id="relume" className="px-[5%] py-12 md:py-16 lg:py-16">
      <div className="container">
        <div className="grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-2 md:gap-y-12 lg:gap-x-12">
          <article className="bg-[#ffffff] border border-[#e8e9ea] rounded-[8px]">
            <div>
              <a href="#">
                <img
                  src="https://d22po4pjz3o32e.cloudfront.net/placeholder-image-landscape.svg"
                  className="w-full rounded-[8px]  object-cover"
                  alt="Relume placeholder image"
                />
              </a>
            </div>
            <div className="px-5 py-6 sm:px-6">
              <h3 className="mb-2 text-xl font-calibre-semibold md:text-2xl">
                <a href="#">Website Redesign</a>
              </h3>
              <p className="font-calibre-regular !text-[18px]">A fresh look for a local business's online presence.</p>
              <ul className="mt-3 flex flex-wrap gap-2 md:mt-4">
                <li className="flex">
                  <a
                    href="#"
                    className="bg-[#E3ecfb] px-2 py-1 !text-[14px] text-[#000000] font-calibre-medium rounded-[4px]"
                  >
                    Web Design
                  </a>
                </li>
                <li className="flex">
                  <a
                    href="#"
                    className="bg-[#E3ecfb] px-2 py-1 !text-[14px] text-[#000000] font-calibre-medium rounded-[4px]"
                  >
                    UI/UX
                  </a>
                </li>
                <li className="flex">
                  <a
                    href="#"
                    className="bg-[#E3ecfb] px-2 py-1 !text-[14px] text-[#000000] font-calibre-medium rounded-[4px]"
                  >
                    Responsive Design
                  </a>
                </li>
              </ul>
              <Button
                title="View project"
                variant="link"
                size="link"
                iconRight={<RxChevronRight />}
                className="mt-5 md:mt-6 text-[#1e857d]"
              >
                <a href="#">View project</a>
              </Button>
            </div>
          </article>
          <article className="bg-[#ffffff] border border-[#e8e9ea] rounded-[8px]">
            <div>
              <a href="#">
                <img
                  src="https://d22po4pjz3o32e.cloudfront.net/placeholder-image-landscape.svg"
                  className="w-full rounded-[16px] object-cover"
                  alt="Relume placeholder image"
                />
              </a>
            </div>
            <div className="px-5 py-6 sm:px-6">
              <h3 className="mb-2 text-xl font-calibre-medium md:text-2xl">
                <a href="#">Mobile App</a>
              </h3>
              <p className="font-calibre-regular !text-[18px]">An intuitive app for managing daily tasks effectively.</p>
              <ul className="mt-3 flex flex-wrap gap-2 md:mt-4">
                <li className="flex">
                  <a
                    href="#"
                    className="bg-[#E3ecfb] px-2 py-1 !text-[14px] text-[#000000] font-calibre-medium rounded-[4px]"
                  >
                    App Design
                  </a>
                </li>
                <li className="flex">
                  <a
                    href="#"
                    className="bg-[#E3ecfb] px-2 py-1 !text-[14px] text-[#000000] font-calibre-medium rounded-[4px]"
                  >
                    User Experience
                  </a>
                </li>
                <li className="flex">
                  <a
                    href="#"
                    className="bg-[#E3ecfb] px-2 py-1 !text-[14px] text-[#00000] font-calibre-medium rounded-[4px]"
                  >
                    Prototyping Tools
                  </a>
                </li>
              </ul>
              <Button
                title="View project"
                variant="link"
                size="link"
                iconRight={<RxChevronRight />}
                className="mt-5 md:mt-6 text-[#1e857d]"
              >
                <a href="#">View project</a>
              </Button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}