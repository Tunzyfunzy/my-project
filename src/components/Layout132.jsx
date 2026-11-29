"use client";

import { Button } from "@relume_io/relume-ui";
import React from "react";
import { RxChevronRight } from "react-icons/rx";
import { ChevronRightIcon } from '@heroicons/react/24/solid';

export function Layout132() {
  return (
    <section id="relume" className="px-[5%] py-6 md:py-10 lg:py-12">
      <div className="container">
        <div className="grid grid-cols-1 items-start gap-y-12 md:grid-cols-2 md:gap-x-8 md:gap-y-16 lg:gap-16">
          <div>
            <div className="rb-6 mb-6 md:mb-8">
              <img
                src="https://d22po4pjz3o32e.cloudfront.net/placeholder-image-landscape.svg"
                alt="Relume placeholder image"
              />
            </div>
            <h3 className="mb-5 text-4xl font-calibre-medium text-[#333333] leading-[1.2] md:mb-6 md:text-5xl lg:text-6xl !text-[28px]">
              Long heading
            </h3>
            <p className="mt-5 md:mt-6 font-calibre-regular text-[#4b5563] !text-[18px]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Suspendisse varius enim in eros elementum tristique. Duis cursus,
              mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam
              libero vitae erat.
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-4 md:mt-8 font-calibre-regular !text-[20px]">
              <Button variant="link" size="link" className="flex items-center gap-2 text-blue-500 hover:text-blue-600"
                iconRight={<ChevronRightIcon className="text-[#6466f1]" />}
                >View More </Button>
            </div>
          </div>
          <div>
            <div className="rb-6 mb-6 md:mb-8">
              <img
                src="https://d22po4pjz3o32e.cloudfront.net/placeholder-image-landscape.svg"
                alt="Relume placeholder image"
              />
            </div>
            <h3 className="mb-5 text-4xl font-calibre-medium text-[#333333] leading-[1.2] md:mb-6 md:text-5xl lg:text-6xl !text-[28px]">
              Long heading
            </h3>
            <p className="mt-5 md:mt-6 font-calibre-regular text-[#4b5563] !text-[18px]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Suspendisse varius enim in eros elementum tristique. Duis cursus,
              mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam
              libero vitae erat.
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-4 md:mt-8 font-calibre-regular !text-[20px]">
              <Button variant="link" size="link" className="flex items-center gap-2 text-blue-500 hover:text-blue-600"
                iconRight={<ChevronRightIcon className="text-[#6466f1]" />}
                >View More </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}