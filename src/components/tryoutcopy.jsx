"use client";
import React from "react";
import { Portfolio_header6copy } from "./trial/Portfolio-header6copy.jsx";
import { Content10copy1 } from "./trial/Content10copy1.jsx";
import { Layout142copy2 } from "./trial/Layout142copy2.jsx";
import { Layout142copy3 } from "./trial/Layout142copy3.jsx";
import { Layout142copy4 } from "./trial/Layout142copy4.jsx";
import { Layout450copy } from "./trial/Layout450copy.jsx";
import { Content5copy } from "./trial/Content5copy.jsx";
import { Content10copy2 } from "./trial/Content10copy2.jsx";
import { Footer4 } from "./Footer4";
import { Content5copy1 } from "./trial/Content5copy1.jsx";
import { Content9 } from "./trial/Content9.jsx";
import { Layout431 } from "./trial/Layout431.jsx";
import { Layout430 } from "./trial/Layout430.jsx";
import { Layout356 } from "./trial/Layout356.jsx";
import { Link } from "react-router-dom";
import { MdClose } from "react-icons/md";


export function TryoutCopy() {
  return (
     <div className="bg-[#f8f9fa] min-h-screen ">
            {/* Cancel Button - Only Addition */}
            <Link
       to="/"
       className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-gray-400 text-white w-16 h-16 rounded-full shadow-gray-90px hover:bg-gray-800 z-50 transition-all flex items-center justify-center"
     >
       <MdClose size={32} />
     </Link>
        <Portfolio_header6copy />
        <Content10copy1 />
        <Content10copy2 />
        <Content5copy1 />
        <Content5copy />
        <Layout450copy />
        <Footer4 />
      </div>
  );
}

