import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaLayerGroup,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-4 gap-10">

          {/* Logo & Description */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <FaLayerGroup className="text-purple-500 text-2xl" />
              <h2 className="text-2xl font-bold">SaaSify</h2>
            </div>

            <p className="text-gray-400">
              Empowering teams to collaborate, manage projects,
              and grow faster with powerful SaaS solutions.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="font-semibold text-lg mb-4">
              Product
            </h3>

            <ul className="space-y-3 text-gray-400">
              <li className="hover:text-white cursor-pointer">
                Features
              </li>
              <li className="hover:text-white cursor-pointer">
                Pricing
              </li>
              <li className="hover:text-white cursor-pointer">
                Integrations
              </li>
              <li className="hover:text-white cursor-pointer">
                Updates
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-lg mb-4">
              Company
            </h3>

            <ul className="space-y-3 text-gray-400">
              <li className="hover:text-white cursor-pointer">
                About
              </li>
              <li className="hover:text-white cursor-pointer">
                Careers
              </li>
              <li className="hover:text-white cursor-pointer">
                Blog
              </li>
              <li className="hover:text-white cursor-pointer">
                Contact
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="font-semibold text-lg mb-4">
              Follow Us
            </h3>

            <div className="flex gap-4">
              <a
                href="#"
                className="bg-gray-800 p-3 rounded-full hover:bg-purple-600 transition"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="bg-gray-800 p-3 rounded-full hover:bg-purple-600 transition"
              >
                <FaTwitter />
              </a>

              <a
                href="#"
                className="bg-gray-800 p-3 rounded-full hover:bg-purple-600 transition"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="#"
                className="bg-gray-800 p-3 rounded-full hover:bg-purple-600 transition"
              >
                <FaInstagram />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500">
          © 2026 SaaSify. All rights reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;