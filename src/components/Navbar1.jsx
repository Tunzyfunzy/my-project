import { Link } from "react-router-dom";
import { useMediaQuery } from "@relume_io/relume-ui";
import { motion } from "framer-motion";
import React, { useState } from "react";

const useRelume = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const isMobile = useMediaQuery("(max-width: 991px)");

  const toggleMobileMenu = () => setIsMobileMenuOpen((prev) => !prev);
  const openOnMobileDropdownMenu = () => setIsDropdownOpen((prev) => !prev);
  const openOnDesktopDropdownMenu = () => !isMobile && setIsDropdownOpen(true);
  const closeOnDesktopDropdownMenu = () => !isMobile && setIsDropdownOpen(false);

  const animateMobileMenu = isMobileMenuOpen ? "open" : "close";
  const animateMobileMenuButtonSpan = isMobileMenuOpen
    ? ["open", "rotatePhase"]
    : "closed";
  const animateDropdownMenu = isDropdownOpen ? "open" : "close";
  const animateDropdownMenuIcon = isDropdownOpen ? "rotated" : "initial";

  return {
    toggleMobileMenu,
    openOnDesktopDropdownMenu,
    closeOnDesktopDropdownMenu,
    openOnMobileDropdownMenu,
    animateMobileMenu,
    animateMobileMenuButtonSpan,
    animateDropdownMenu,
    animateDropdownMenuIcon,
  };
};

export function Navbar1() {
  const useActive = useRelume();

  return (
    <section
      id="relume"
      className="pt-6 flex w-full items-center bg-[#f8f9fa] lg:min-h-18 lg:px-[5%]"
    >
      <div className="size-full lg:flex lg:items-center lg:justify-between">
      <div className="flex min-h-16 items-center justify-between px-[5%] md:min-h-18 lg:min-h-full lg:px-0">
  <Link to="/">
    <img
      src="/src/images/logo_new.png"
      alt="Logo image"
      className="h-16 w-auto md:h-16 lg:h-20 object-contain"
    />
  </Link>
</div>
          </div>
          {/* <button
            className="-mr-2 flex size-12 flex-col items-center justify-center lg:hidden"
            onClick={useActive.toggleMobileMenu}
          >
            <motion.span
              className="my-[3px] h-0.5 w-6 bg-black"
              animate={useActive.animateMobileMenuButtonSpan}
              variants={{
                open: { translateY: 8, transition: { delay: 0.1 } },
                rotatePhase: { rotate: -45, transition: { delay: 0.2 } },
                closed: {
                  translateY: 0,
                  rotate: 0,
                  transition: { duration: 0.2 },
                },
              }}
            />
            <motion.span
              className="my-[3px] h-0.5 w-6 bg-black"
              animate={useActive.animateMobileMenu}
              variants={{
                open: { width: 0, transition: { duration: 0.1 } },
                closed: {
                  width: "1.5rem",
                  transition: { delay: 0.3, duration: 0.2 },
                },
              }}
            />
            <motion.span
              className="my-[3px] h-0.5 w-6 bg-black"
              animate={useActive.animateMobileMenuButtonSpan}
              variants={{
                open: { translateY: -8, transition: { delay: 0.1 } },
                rotatePhase: { rotate: 45, transition: { delay: 0.2 } },
                closed: {
                  translateY: 0,
                  rotate: 0,
                  transition: { duration: 0.2 },
                },
              }}
            />
          </button>
        </div>
        <motion.div
          variants={{
            open: { height: "var(--height-open, 100dvh)" },
            close: { height: "var(--height-closed, 0)" },
          }}
          initial="close"
          exit="close"
          animate={useActive.animateMobileMenu}
          transition={{ duration: 0.4 }}
          className="overflow-hidden flex flex-col items-center justify-center gap-6 px-[5%] 
                     lg:flex lg:flex-row lg:items-center lg:px-0 lg:[--height-closed:auto] lg:[--height-open:auto]"
        > */}
          {/* <Link
            to="/"
            className="block text-center text-[24px] font-viet-regular lg:px-4 lg:py-2 lg:text-[16px] text-[#5f636b]"
          >
            Home
          </Link>
          <Link
            to="/about"
            className="block text-center text-[24px] font-viet-regular lg:px-4 lg:py-2 lg:text-[16px] text-[#5f636b]"
          >
            About
          </Link>
          <Link
            to="/contact"
            className="block text-center text-[24px] font-viet-regular lg:px-4 lg:py-2 lg:text-[16px] text-[#5f635b]"
          >
            Contact
          </Link>
          <Link
            to="/mobile"
            className="block text-center text-[24px] font-viet-regular lg:px-4 lg:py-2 lg:text-[16px] text-[#5f636b]"
          >
            Mobile
          </Link> */}
        {/* </motion.div> */}
     
    </section>
  );
}