"use client";

import { Button } from "@relume_io/relume-ui";
import React from "react";
import { RxChevronRight } from "react-icons/rx";

export function Layout301() {
  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="mx-auto mb-12 max-w-lg md:mb-18 lg:mb-20">
          <h2 className="text-center text-4xl font-bold leading-[1.2] md:text-5xl lg:text-6xl">
            View Other Projects
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-y-12 md:grid-cols-2 md:gap-x-8 md:gap-y-16 lg:grid-cols-4 lg:gap-y-16">
          <div className="text-center">
            <div className="mb-5 md:mb-6">
              <img
                src="https://d22po4pjz3o32e.cloudfront.net/placeholder-image-landscape.svg"
                alt="Relume placeholder image 1"
              />
            </div>
            <h3 className="mb-3 text-xl font-bold md:mb-4 md:text-2xl">
              Understanding Our Design Process
            </h3>
            <p>
              We collaborate closely with clients to bring their visions to life
              through innovative design solutions.
            </p>
            <div className="mt-6 flex items-center justify-center gap-4 md:mt-8">
              <Button variant="link" size="link" iconRight={<RxChevronRight />}>
                Learn
              </Button>
            </div>
          </div>
          <div className="text-center">
            <div className="mb-5 md:mb-6">
              <img
                src="https://d22po4pjz3o32e.cloudfront.net/placeholder-image-landscape.svg"
                alt="Relume placeholder image 1"
              />
            </div>
            <h3 className="mb-3 text-xl font-bold md:mb-4 md:text-2xl">
              Our Design Methodology
            </h3>
            <p>
              Our approach combines research, creativity, and user feedback to
              ensure optimal design outcomes.
            </p>
            <div className="mt-6 flex items-center justify-center gap-4 md:mt-8">
              <Button variant="link" size="link" iconRight={<RxChevronRight />}>
                Explore
              </Button>
            </div>
          </div>
          <div className="text-center">
            <div className="mb-5 md:mb-6">
              <img
                src="https://d22po4pjz3o32e.cloudfront.net/placeholder-image-landscape.svg"
                alt="Relume placeholder image 1"
              />
            </div>
            <h3 className="mb-3 text-xl font-bold md:mb-4 md:text-2xl">
              User-Centered Design Principles
            </h3>
            <p>
              We prioritize user needs, ensuring our designs are intuitive and
              engaging for all users.
            </p>
            <div className="mt-6 flex items-center justify-center gap-4 md:mt-8">
              <Button variant="link" size="link" iconRight={<RxChevronRight />}>
                Join
              </Button>
            </div>
          </div>
          <div className="text-center">
            <div className="mb-5 md:mb-6">
              <img
                src="https://d22po4pjz3o32e.cloudfront.net/placeholder-image-landscape.svg"
                alt="Relume placeholder image 1"
              />
            </div>
            <h3 className="mb-3 text-xl font-bold md:mb-4 md:text-2xl">
              Feedback and Iteration
            </h3>
            <p>
              Continuous feedback loops allow us to refine designs, enhancing
              user satisfaction and effectiveness.
            </p>
            <div className="mt-6 flex items-center justify-center gap-4 md:mt-8">
              <Button variant="link" size="link" iconRight={<RxChevronRight />}>
                Contact
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
