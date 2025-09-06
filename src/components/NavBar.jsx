import React, { useState, useEffect } from "react";
import { logo } from "../assets";
import { HiMenu, HiX } from "react-icons/hi"; // Hamburger & Close icons

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false); // mobile menu toggle

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full top-0 left-0 z-50 bg-white transition-all duration-300 ${
        scrolled ? "border-b border-gray-200" : "border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center">
          <img src={logo} alt="Ezer Logo" className="h-10 w-auto" />
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-10 font-sans">
          <ul className="flex gap-8">
            {["Home", "Pages", "Scholarships", "About Us", "Contact us"].map(
              (item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-gray-700 hover:text-[var(--p)] transition-colors font-semibold"
                  >
                    {item}
                  </a>
                </li>
              )
            )}
          </ul>

          <button className="bg-gradient-to-r from-[var(--p)] to-[var(--s)] text-white font-semibold px-5 py-2 rounded-xl shadow-md hover:opacity-90 transition">
            Register
          </button>
        </div>

        {/* Mobile Hamburger */}
       <div className="lg:hidden flex items-center">
  <button
    onClick={() => setMenuOpen(!menuOpen)}
    className="bg-[var(--p)] p-2 rounded-md flex items-center justify-center"
  >
    {menuOpen ? (
      <HiX size={24} className="text-white" />
    ) : (
      <HiMenu size={24} className="text-white" />
    )}
  </button>
</div>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 w-full px-6 py-4">
          <ul className="flex flex-col gap-4">
            {["Home", "Pages", "Scholarships", "About Us", "Contact us"].map(
              (item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-gray-700 hover:text-[var(--p)] transition-colors font-semibold block"
                    onClick={() => setMenuOpen(false)} // close menu on click
                  >
                    {item}
                  </a>
                </li>
              )
            )}
            <button className="bg-gradient-to-r from-[var(--p)] to-[var(--s)] text-white font-semibold px-5 py-2 rounded-xl shadow-md hover:opacity-90 transition w-full">
              Register
            </button>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
