"use client";

import { Button } from "@relume_io/relume-ui";
import React from "react";
import { RxChevronRight } from "react-icons/rx";

export function Stats3() {
  return (
    <section id="relume" className="relative px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="mb-12 grid grid-cols-1 gap-y-5 md:mb-18 md:grid-cols-2 md:gap-x-12 lg:mb-20 lg:gap-x-20">
          <div>
            <p className="mb-3 font-semibold text-text-alternative md:mb-4">
              Achievements
            </p>
            <h2 className="text-5xl font-bold text-text-alternative md:text-7xl lg:text-8xl">
              Key Statistics of My Design Journey
            </h2>
          </div>
          <div>
            <p className="text-text-alternative md:text-md">
              With a passion for design, I have successfully completed over 15
              projects in just 2 years. My commitment to client satisfaction has
              led to a 95% positive feedback rate. I continuously strive to
              enhance my skills and deliver exceptional user experiences.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
              <Button variant="secondary-alt">Learn More</Button>
              <Button
                iconRight={<RxChevronRight />}
                variant="link-alt"
                size="link"
              >
                Sign Up
              </Button>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-y-8 md:grid-cols-3 md:gap-x-8 lg:gap-x-12 lg:gap-y-16">
          <div className="border-l-2 border-border-alternative pl-8">
            <p className="mb-2 text-10xl font-bold leading-[1.3] text-text-alternative md:text-[4rem] lg:text-[5rem]">
              95%
            </p>
            <h3 className="text-md font-bold leading-[1.4] text-text-alternative md:text-xl">
              Projects Completed
            </h3>
          </div>
          <div className="border-l-2 border-border-alternative pl-8">
            <p className="mb-2 text-10xl font-bold leading-[1.3] text-text-alternative md:text-[4rem] lg:text-[5rem]">
              2
            </p>
            <h3 className="text-md font-bold leading-[1.4] text-text-alternative md:text-xl">
              Years of Experience
            </h3>
          </div>
          <div className="border-l-2 border-border-alternative pl-8">
            <p className="mb-2 text-10xl font-bold leading-[1.3] text-text-alternative md:text-[4rem] lg:text-[5rem]">
              95%
            </p>
            <h3 className="text-md font-bold leading-[1.4] text-text-alternative md:text-xl">
              Client Satisfaction Rate
            </h3>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 -z-10">
        <img
          src="https://d22po4pjz3o32e.cloudfront.net/placeholder-image.svg"
          className="size-full object-cover"
          alt="Relume placeholder image"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>
    </section>
  );
}
