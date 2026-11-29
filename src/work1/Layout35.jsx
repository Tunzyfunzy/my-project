"use client";

import { Button } from "@relume_io/relume-ui";
import React from "react";
import { RxChevronRight } from "react-icons/rx";

export function Layout35() {
  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="w-full max-w-md">
          <p className="mb-3 font-semibold md:mb-4">Innovate</p>
          <h2 className="mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
            Crafting User Experiences That Inspire Engagement
          </h2>
          <p className="md:text-md">
            We are dedicated to creating intuitive and engaging designs that
            resonate with users. Our passion for UI/UX drives us to constantly
            learn and adapt to the latest trends.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
            <Button title="Learn More" variant="secondary">
              Learn More
            </Button>
            <Button
              title="Contact"
              variant="link"
              size="link"
              iconRight={<RxChevronRight />}
            >
              Contact
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
