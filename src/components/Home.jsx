"use client";
import { Header23 } from "./Header23";
import { Portfolio8 } from "./Portfolio8";
import { Portfolio8copy } from "./Portfolio8copy";
import { Testimonial4 } from "./Testimonial4";
import { Cta7 } from "./Cta7";
import { Footer4 } from "./Footer4";
import './App.css'

import React from "react";

export function Header23copy() {
  return (
      <div className="bg-[#f8f9fa] min-h-screen ">
              
                <Header23 />
                <Portfolio8 />
                {/* <Portfolio8copy /> */}
                <Testimonial4 />
                <Cta7 />
                <Footer4 />
        
      </div>
  );
}
