import React from "react";
import { Navbar1 } from "./Navbar1";
import { Header23 } from "./Header23";
import { Portfolio8 } from "./Portfolio8";
import { Testimonial4 } from "./Testimonial4";
import { Cta7 } from "./Cta7";
import { Footer4 } from "./Footer4";
import './App.css'


export default function Page() {
  return (
    <div className='bg-[#f8f9fa] min-h-screen'>
      <Navbar1 />
        <Header23 />
        <Portfolio8 />
        <Portfolio8 />
        <Testimonial4 />
        <Cta7 />
        <Footer4 />
     </div>
      
  
  )
}


