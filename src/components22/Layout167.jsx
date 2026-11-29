"use client";

import { Button } from "@relume_io/relume-ui";
import React from "react";

export function Layout167() {
  return (
    <section id="relume" className="w-full py-16 md:py-24 lg:py-28">
      <div className="container mx-auto">
        {/* Image Section */}
        <div className="px-4 sm:px-6 md:px-8">
          <img
            src="https://d22po4pjz3o32e.cloudfront.net/placeholder-image-landscape.svg"
            className="w-full h-auto object-contain rounded-lg sm:mb-6"
            alt="Relume placeholder image"
          />
        </div>

        {/* Text Section */}
        <div className="mt-12 md:mt-18 lg:mt-20">
          <div className="max-w-4xl mx-auto text-left px-4 sm:px-6 md:px-8 lg:px-10 ">
            <p className="text-lg font-calibre-regular leading-[1.4] !text-[20px] md:text-2xl">
              I am a passionate UI/UX designer dedicated to creating
              user-friendly and visually appealing digital experiences. My goal
              is to blend creativity with functionality to enhance user
              satisfaction.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
              <Button title="Resume" variant="secondary">
                Resume
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}