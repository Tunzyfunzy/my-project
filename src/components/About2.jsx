import { useState } from 'react'
import react from "react";
import { Navbar1 } from "../components/Navbar1";
import { Blogpostheader2 } from "../about-components/Blogpostheader2";
import { Content1 } from "../about-components/Content1";
import { Layout301 } from "../about-components/Layout301";
import { Footer4 } from "../components/Footer4";

export default function About() {
  return (
    <div>
      <Navbar1 />
      <Blogpostheader2 />
      <Content1 />
      <Layout301 />
      <Footer4 />
    </div>
  );
}
