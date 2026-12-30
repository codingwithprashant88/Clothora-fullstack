
import React from "react";
import { assets } from "../assets";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-[#f8f8f8] dark:bg-gray-950 text-gray-700 dark:text-gray-300 mt-20 transition-colors duration-300">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr] gap-12 lg:gap-20">

          {/* Brand Section */}
          <div>
            <Link to="/">
              <img
                src={assets.Logo}
                className="w-40 mb-6"
                alt="Clothora"
              />
            </Link>

            <p className="text-gray-500 dark:text-gray-400 text-sm leading-7 max-w-md">
              Discover your style with Clothora. Explore our latest
              collections, find your perfect fit, and experience fashion
              that makes every moment special.
            </p>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-base font-semibold text-black dark:text-white mb-6 tracking-wide">
              COMPANY
            </h3>

            <ul className="flex flex-col gap-4 text-sm text-gray-500 dark:text-gray-400">
              <li>
                <Link
                  to="/"
                  className="hover:text-black dark:hover:text-white transition-colors duration-200"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/about"
                  className="hover:text-black dark:hover:text-white transition-colors duration-200"
                >
                  About Us
                </Link>
              </li>

              <li>
                <Link
                  to="/collection"
                  className="hover:text-black dark:hover:text-white transition-colors duration-200"
                >
                  Collections
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="hover:text-black dark:hover:text-white transition-colors duration-200"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="text-base font-semibold text-black dark:text-white mb-6 tracking-wide">
              GET IN TOUCH
            </h3>

            <ul className="flex flex-col gap-4 text-sm text-gray-500 dark:text-gray-400">
              <li className="flex items-center gap-3">
                <i className="fa-solid fa-phone text-black dark:text-white"></i>
                +1-212-456-7890
              </li>

              <li className="flex items-center gap-3">
                <i className="fa-regular fa-envelope text-black dark:text-white"></i>
                clothora@gmail.com
              </li>

              <li className="flex items-center gap-3">
                <i className="fa-solid fa-location-dot text-black dark:text-white"></i>
                India
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-200 dark:border-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">

          <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
            © 2026 Clothora. All rights reserved.
          </p>

          <p className="text-xs text-gray-500 dark:text-gray-400">
            Designed with style. Made for you.
          </p>

        </div>
      </div>

    </footer>
  );
}

export default Footer;
