"use client";

import { Button } from "@relume_io/relume-ui";
import React from "react";
import { RxChevronRight } from "react-icons/rx";

export function Layout450() {
  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="mb-12 ml-[5%] max-w-lg md:mb-18 lg:mb-20">
          <p className="mb-3 font-semibold md:mb-4">Innovate</p>
          <h2 className="mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
            Crafting User Experiences with Passion and Precision
          </h2>
          <p className="md:text-md">
            As a budding UI/UX designer, I am dedicated to creating intuitive
            and engaging digital experiences. My goal is to blend creativity
            with functionality to meet user needs effectively.
          </p>
          <div className="mt-6 flex flex-wrap gap-4 md:mt-8">
            <Button title="Learn" variant="secondary">
              Learn
            </Button>
            <Button
              title="Connect"
              variant="link"
              size="link"
              iconRight={<RxChevronRight />}
            >
              Connect
            </Button>
          </div>
        </div>
        <div className="mb-12 grid grid-cols-2 gap-6 sm:gap-8 md:gap-16">
          <img
            src="https://d22po4pjz3o32e.cloudfront.net/placeholder-image.svg"
            className="mt-[15%] w-full object-cover"
            alt="Relume placeholder image 2"
          />
          <img
            src="https://d22po4pjz3o32e.cloudfront.net/placeholder-image.svg"
            className="w-full object-cover"
            alt="Relume placeholder image 1"
          />
        </div>
      </div>
    </section>
  );
}
