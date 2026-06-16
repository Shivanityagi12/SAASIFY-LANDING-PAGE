import React, { useState } from "react";

import {
  FaLayerGroup,
  FaArrowRight,
  FaBars,
  FaTimes,
} from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full py-6 sticky top-0 bg-white z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <FaLayerGroup className="text-purple-500 text-3xl" />
          <h2 className="text-3xl font-bold">SaaSify</h2>
        </div>

        {/* Desktop Links */}
        <ul className="hidden md:flex gap-10 text-gray-700 font-medium">
          <li>
            <a href="#features" className="hover:text-purple-600">
              Features
            </a>
          </li>

          <li>
            <a href="#how-it-works" className="hover:text-purple-600">
              How It Works
            </a>
          </li>

          <li>
            <a href="#pricing" className="hover:text-purple-600">
              Pricing
            </a>
          </li>

          <li>
            <a href="#testimonials" className="hover:text-purple-600">
              Testimonials
            </a>
          </li>

          <li>
            <a href="#faq" className="hover:text-purple-600">
              FAQ
            </a>
          </li>
        </ul>

        {/* Desktop Buttons */}
       <div className="hidden md:flex items-center gap-6">

  <a
    href="#faq"
    className="text-gray-700 font-medium hover:text-purple-600"
  >
    Log In
  </a>

  <a
    href="#cta"
    className="bg-purple-600 text-white px-5 py-3 rounded-xl font-medium shadow-md hover:bg-purple-700 transition flex items-center gap-2"
  >
    Get Started
    <FaArrowRight size={12} />
  </a>

</div>


        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-lg mt-4">
          <ul className="flex flex-col items-center gap-6 py-6 font-medium text-gray-700">

            <li>
              <a
                href="#features"
                onClick={() => setMenuOpen(false)}
              >
                Features
              </a>
            </li>

            <li>
              <a
                href="#how-it-works"
                onClick={() => setMenuOpen(false)}
              >
                How It Works
              </a>
            </li>

            <li>
              <a
                href="#pricing"
                onClick={() => setMenuOpen(false)}
              >
                Pricing
              </a>
            </li>

            <li>
              <a
                href="#testimonials"
                onClick={() => setMenuOpen(false)}
              >
                Testimonials
              </a>
            </li>

            <li>
              <a
                href="#faq"
                onClick={() => setMenuOpen(false)}
              >
                FAQ
              </a>
            </li>

           
        

          </ul>
        </div>
      )}
    
    </nav>
  );
};

export default Navbar;
