import React from "react";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import { Navbar1 } from "./components/Navbar1";
//import { Home } from './components/Home'; // Home page
//import About from './Pages/About';
import { Header23copy } from "./components/Home";
import { Header24 } from "./components/About";
import { Tryout } from "./components/tryout";
import { TryoutCopy } from "./components/tryoutcopy";
import ScrollToTop from "./ScrollToTop";
// Example additional page

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Navbar1 />
      <Routes>
        <Route path="/" element={<Header23copy />} />
        <Route path="/about" element={<Header24 />} />
        <Route path="/contact" element={<Tryout />} />
        <Route path="/mobile" element={<TryoutCopy />} />
      </Routes>
    </Router>
  );
}
