"use client"

import React from "react";

export function Portfolio_header6copy() {
    return (
      <section id="Portfolio_header6copy">
        <div className="flex flex-col">
          <div className="relative flex-1 flex justify-center">
            <video 
              src="/src/videos/page.mp4" 
              className="w-full h-auto object-cover max-w-[90%] md:max-w-[70%] lg:max-w-[60%]" 
              alt="App Design"
              autoPlay 
              loop 
              muted
              playsInline
            /> 
          </div>
          <div className="px-[5%]">
            <div className="container">
              <div className="grid grid-cols-1 items-start gap-12 py-12 md:grid-cols-[1.5fr_1fr] md:py-16 lg:gap-x-20 lg:py-20">
                <div>
                  <h1 className="mb-5 text-6xl font-calibre-semibold md:mb-6 md:text-9xl lg:text-10xl">
                   Quik Weather
                  </h1>
                  <p className="font-viet-regular text-[#5f636b]">
                    Complex or cluttered user interfaces can make it difficult for users to find the information they need quickly. A boring and confusing layout is a significant pain point.
                  </p>
                  <p className="font-viet-regular text-[#5f636b]">
                    Some users also find weather-related terms confusing, but they still want these details displayed in a fun and interesting way. 
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2 md:mt-6">
                    <li className="flex">
                      <span className="bg-[#E3ecfb] px-2 py-1 !text-[14px] text-[#3c4043] font-viet-medium rounded-[4px]">
                        App Design
                      </span>
                    </li>
                    <li className="flex">
                      <span className="bg-[#E3ecfb] px-2 py-1 !text-[14px] text-[#3c4043] font-viet-medium rounded-[4px]">
                        User Experience
                      </span>
                    </li>
                    <li className="flex">
                      <span className="bg-[#E3ecfb] px-2 py-1 !text-[14px] text-[#3c4043] font-viet-medium rounded-[4px]">
                        Prototyping Tools
                      </span>
                    </li>
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-8">
                  <div>
                    <h3 className="mb-2 text-md font-calibre-semibold leading-[1.4] md:text-xl text-[#3c4043">Timeline</h3>
                    <p className="font-calibre-regular text-[#5f636b]">September 2024 - November 2024</p>
                  </div>
                  <div>
                    <h3 className="mb-2 text-md font-calibre-semibold leading-[1.4] md:text-xl text-[#3c4043">Role</h3>
                    <p className="font-calibre-regular text-[#5f636b]">Lead Designer</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }
// "use client";

// import React from "react";

// export function Portfolio_header6copy() {
//   return (
//     <section id="Portfolio_header6copy" className=" py-12">
//       <div className="container mx-auto px-6 text-center">
//         {/* Title & Description */}
//         <h1 className="mb-5 text-6xl font-calibre-semibold md:mb-6 md:text-9xl lg:text-10xl">
//         Quik Weather
//         </h1>
//         <p className=" font-viet-regular text-[#5f636b]">
//           With student engagement in tech education declining and only 50% of learners feeling adequately prepared for real-world skills, there is a clear opportunity to innovate.
//         </p>

//         {/* Tags */}
//         <div className="mt-4 flex justify-center flex-wrap gap-2">
//           <span className="bg-[#E3ecfb] px-3 py-1 text-[14px] text-[#000000] font-medium rounded-[4px]">
//             Web Design
//           </span>
//           <span className="bg-[#E3ecfb] px-3 py-1 text-[14px] text-[#000000] font-medium rounded-[4px]">
//             Landing Page
//           </span>
//           <span className="bg-[#E3ecfb] px-3 py-1 text-[14px] text-[#000000] font-medium rounded-[4px]">
//             Responsive Design
//           </span>
//         </div>

//         {/* Image Section */}
//         <div className="mt-10 flex justify-center relative">
         
//         <video 
//                    src="/src/videos/front.mp4" 
//                   className="w-full h-auto object-cover max-w-full mx-auto" 
//                    autoPlay 
//                   loop 
//                   muted
//                    playsInline
//                  /> 
      
//         </div>

//         {/* Project Info */}
//         <div className="mt-10 grid grid-cols-2 gap-6 text-left max-w-lg mx-auto">
//           <div>
//             <h3 className="font-semibold text-[#3c4043]">Client</h3>
//             <p className="text-[#5f636b]">Axia Africa</p>
//           </div>
//           <div>
//             <h3 className="font-semibold text-[#3c4043]">Timeline</h3>
//             <p className="text-[#5f636b]">August 2023 - October 2023</p>
//           </div>
//           <div>
//             <h3 className="font-semibold text-[#3c4043]">Role</h3>
//             <p className="text-[#5f636b]">Designer</p>
//           </div>
//           <div>
//             <h3 className="font-semibold text-[#3c4043]">Website</h3>
//             <a href="#" className="underline text-[#5f636b]">www.synapselearn.com</a>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }