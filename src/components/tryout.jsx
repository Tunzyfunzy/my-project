"use client";
//import { Portfolio_header5 } from "./trial/Portfolio-header5.jsx";
import { Portfolio_header6 } from "./trial/Portfolio-header6.jsx";
//import { Content6 } from "./trial/Content6.jsx";
import { Content5 } from "./trial/Content5.jsx";
//import { Content2 } from "./trial/Content2.jsx";
//import { Content7 } from "./trial/Content7.jsx";
//import { Content9 } from "./trial/Content9.jsx";
import { Content10 } from "./trial/Content10.jsx";
import { Content10copy } from "./trial/Content10copy.jsx";
//import { Layout24 } from "./trial/Layout24.jsx";
//import { Layout35 } from "./trial/Layout35.jsx";
//import { Layout36 } from "./trial/Layout36.jsx";
import { Layout142 } from "./trial/Layout142.jsx";
import { Layout142copy } from "./trial/Layout142copy.jsx";
import { Layout142copy1 } from "./trial/Layout142copy1.jsx";
//import { Layout242 } from "./trial/Layout242.jsx";
//import { Layout356 } from "./trial/Layout356.jsx";
//import { Layout430 } from "./trial/Layout430.jsx";
//import { Layout431 } from "./trial/Layout431.jsx";
import { Layout450 } from "./trial/Layout450.jsx";
import { Footer4 } from "./Footer4";
import { Link } from "react-router-dom";
import { MdClose } from "react-icons/md";


import React from "react";

export function Tryout() {
  return (
    <div className="bg-[#f8f9fa] min-h-screen ">
       {/* Cancel Button - Only Addition */}
       <Link
  to="/"
  className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-gray-400 text-white w-16 h-16 rounded-full shadow-gray-90px hover:bg-gray-800 z-50 transition-all flex items-center justify-center"
>
  <MdClose size={32} />
</Link>
        <Portfolio_header6 />
        <Content10 />
        <Content10copy />
        
        
        <Layout142 />
        <Layout142copy />
        <Content5 />
        <Layout450 />
        <Layout142copy1 />
        <Footer4 />
        
      </div>
  );
}

