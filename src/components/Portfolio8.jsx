"use client";

import { Button } from "@relume_io/relume-ui";
import React from "react";
import { Link } from "react-router-dom"; // Import React Router Link
import { RxChevronRight } from "react-icons/rx";

export function Portfolio8() {
  return (
    <section id="Portfolio8" className="px-[5%] py-12 md:py-16 lg:py-16">
      <div className="container">
        <div className="grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-2 md:gap-y-12 lg:gap-x-12">
          <article className="bg-[#ffffff] border border-[#e8e9ea] rounded-[8px]">
            <div>
              <Link to="/contact">
                <img
                  src="src/images/desktop.png"
                  className="w-full object-cover"
                  alt="Landing Page"
                />
              </Link>
            </div>
            <div className="px-5 py-6 sm:px-6">
              <h3 className="mb-2 text-xl font-calibre-medium !text-[20px] text-[#3c4043]">
                <Link to="/contact">Landing-page Design</Link>
              </h3>
              <p className="font-viet-regular text-[#5f636b]">A fresh look for a local business's online presence.</p>
              <ul className="mt-3 flex flex-wrap gap-2 md:mt-4">
                <li className="flex">
                  <span className="bg-[#E3ecfb] px-2 py-1 !text-[14px] text-[#3c4043] font-viet-medium rounded-[4px]">
                    Web Design
                  </span>
                </li>
                <li className="flex">
                  <span className="bg-[#E3ecfb] px-2 py-1 !text-[14px] text-[#000000] font-viet-medium rounded-[4px]">
                    Landing Page
                  </span>
                </li>
                <li className="flex">
                  <span className="bg-[#E3ecfb] px-2 py-1 !text-[14px] text-[#000000] font-viet-medium rounded-[4px]">
                    Responsive Design
                  </span>
                </li>
              </ul>
              <Button title="View project" variant="link" size="link" className="mt-5 md:mt-6 text-[#1e857d] underline">
                <Link to="/contact">View project</Link>
              </Button>
            </div>
          </article>
          
          <article className="bg-[#ffffff] border border-[#e8e9ea] rounded-[8px]">
            <div>
              <Link to="/mobile">
                <video 
                  src="/src/videos/front.mp4" 
                  className="w-full aspect-video object-cover" 
                  alt="Mobile App"
                  autoPlay 
                  loop 
                  muted
                  playsInline
                />
              </Link>
            </div>
            <div className="px-5 py-6 sm:px-6">
              <h3 className="mb-2 text-xl font-calibre-medium !text-[20px] text-[#3c4043]">
                <Link to="/mobile">Weather App</Link>
              </h3>
              <p className="font-viet-regular text-[#5f636b]">An intuitive app for managing daily tasks effectively.</p>
              <ul className="mt-3 flex flex-wrap gap-2 md:mt-4">
                <li className="flex">
                  <span className="bg-[#E3ecfb] px-2 py-1 !text-[14px] text-[#000000] font-viet-medium rounded-[4px]">
                    App Design
                  </span>
                </li>
                <li className="flex">
                  <span className="bg-[#E3ecfb] px-2 py-1 !text-[14px] text-[#000000] font-viet-medium rounded-[4px]">
                    User Experience
                  </span>
                </li>
                <li className="flex">
                  <span className="bg-[#E3ecfb] px-2 py-1 !text-[14px] text-[#000000] font-viet-medium rounded-[4px]">
                    Prototyping Tools
                  </span>
                </li>
              </ul>
              <Button title="View project" variant="link" size="link" className="mt-5 md:mt-6 text-[#1e857d] underline">
                <Link to="/mobile">View project</Link>
              </Button>
            </div>
          </article>

          {/* <article className="bg-[#ffffff] border border-[#e8e9ea] rounded-[8px]">
            <div>
              <Link to="/mobile">
                <video 
                  src="/src/videos/front.mp4" 
                  className="w-full aspect-video object-cover" 
                  alt="Mobile App"
                  autoPlay 
                  loop 
                  muted
                  playsInline
                />
              </Link>
            </div>
            <div className="px-5 py-6 sm:px-6">
              <h3 className="mb-2 text-xl font-calibre-medium !text-[20px] text-[#3c4043]">
                <Link to="/mobile">Whatsapp Gif Profile Picture </Link>
              </h3>
              <p className="font-viet-regular text-[#5f636b]">An intuitive app for managing daily tasks effectively.</p>
              <ul className="mt-3 flex flex-wrap gap-2 md:mt-4">
                <li className="flex">
                  <span className="bg-[#E3ecfb] px-2 py-1 !text-[14px] text-[#000000] font-viet-medium rounded-[4px]">
                    App Design
                  </span>
                </li>
                <li className="flex">
                  <span className="bg-[#E3ecfb] px-2 py-1 !text-[14px] text-[#000000] font-viet-medium rounded-[4px]">
                    User Experience
                  </span>
                </li>
                <li className="flex">
                  <span className="bg-[#E3ecfb] px-2 py-1 !text-[14px] text-[#000000] font-viet-medium rounded-[4px]">
                    Prototyping Tools
                  </span>
                </li>
              </ul>
              <Button title="View project" variant="link" size="link" className="mt-5 md:mt-6 text-[#1e857d] underline">
                <Link to="/mobile">View project</Link>
              </Button>
            </div>
          </article>

          <article className="bg-[#ffffff] border border-[#e8e9ea] rounded-[8px]">
            <div>
              <Link to="/mobile">
                <video 
                  src="/src/videos/front.mp4" 
                  className="w-full aspect-video object-cover" 
                  alt="Mobile App"
                  autoPlay 
                  loop 
                  muted
                  playsInline
                />
              </Link>
            </div>
            <div className="px-5 py-6 sm:px-6">
              <h3 className="mb-2 text-xl font-calibre-medium !text-[20px] text-[#3c4043]">
                <Link to="/mobile">Weather App</Link>
              </h3>
              <p className="font-viet-regular text-[#5f636b]">An intuitive app for managing daily tasks effectively.</p>
              <ul className="mt-3 flex flex-wrap gap-2 md:mt-4">
                <li className="flex">
                  <span className="bg-[#E3ecfb] px-2 py-1 !text-[14px] text-[#000000] font-viet-medium rounded-[4px]">
                    App Design
                  </span>
                </li>
                <li className="flex">
                  <span className="bg-[#E3ecfb] px-2 py-1 !text-[14px] text-[#000000] font-viet-medium rounded-[4px]">
                    User Experience
                  </span>
                </li>
                <li className="flex">
                  <span className="bg-[#E3ecfb] px-2 py-1 !text-[14px] text-[#000000] font-viet-medium rounded-[4px]">
                    Prototyping Tools
                  </span>
                </li>
              </ul>
              <Button title="View project" variant="link" size="link" className="mt-5 md:mt-6 text-[#1e857d] underline">
                <Link to="/mobile">View project</Link>
              </Button>
            </div>
          </article> */}
        </div>
      </div>
    </section>
  );
}