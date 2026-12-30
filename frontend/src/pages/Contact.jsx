import React from "react";
import Tilte from "../components/Tilte";
import { assets } from "../assets";
import NewsLetters from "../components/NewsLetters";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaBriefcase,
  FaArrowRight,
} from "react-icons/fa";

function Contact() {
  return (
    <div className="bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors duration-300">

      {/* Page Heading */}
      <div className="text-center text-2xl pt-10 border-t border-gray-200 dark:border-gray-800">
        <Tilte text1={"GET IN"} text2={"TOUCH"} />

        <p className="text-sm text-gray-500 dark:text-gray-400 mt-3 px-4">
          We'd love to hear from you. Let's make your Clothora experience better.
        </p>
      </div>

      {/* Contact Section */}
      <div className="my-14 mb-20 flex flex-col md:flex-row items-center gap-10 lg:gap-16">

        {/* Contact Image */}
        <div className="w-full md:w-1/2 overflow-hidden rounded-xl">
          <img
            className="w-full h-[320px] sm:h-[400px] md:h-[460px] object-cover hover:scale-105 transition-transform duration-700"
            src={assets.contact}
            alt="Contact Clothora fashion store"
          />
        </div>

        {/* Contact Information */}
        <div className="w-full md:w-1/2 flex flex-col gap-8">

          {/* Store Information */}
          <div>
            <span className="text-xs tracking-[3px] uppercase font-semibold text-gray-400 dark:text-gray-500">
              Visit Us
            </span>

            <h2 className="text-2xl prata-regular mt-2 mb-5">
              Our Store
            </h2>

            <div className="flex items-start gap-4">
              <div className="w-11 h-11 shrink-0 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-900">
                <FaMapMarkerAlt className="text-gray-700 dark:text-gray-300" />
              </div>

              <p className="text-sm leading-7 text-gray-500 dark:text-gray-400">
                Clothora Fashion Pvt. Ltd.
                <br />
                21 Fashion Street, MG Road
                <br />
                Indore, Madhya Pradesh 452001
                <br />
                India
              </p>
            </div>
          </div>

          {/* Contact Details */}
          <div>
            <span className="text-xs tracking-[3px] uppercase font-semibold text-gray-400 dark:text-gray-500">
              Let's Connect
            </span>

            <h2 className="text-2xl prata-regular mt-2 mb-5">
              Contact Information
            </h2>

            <div className="flex flex-col gap-4">

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 shrink-0 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-900">
                  <FaPhoneAlt className="text-gray-700 dark:text-gray-300" />
                </div>

                <div>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mb-1">
                    Phone
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    (415) 555-0132
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 shrink-0 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-900">
                  <FaEnvelope className="text-gray-700 dark:text-gray-300" />
                </div>

                <div>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mb-1">
                    Email
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    clothora@gmail.com
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Careers */}
          <div className="border-t border-gray-200 dark:border-gray-800 pt-7">

            <div className="flex items-center gap-3 mb-3">
              <FaBriefcase className="text-gray-500 dark:text-gray-400" />

              <h2 className="text-xl font-semibold">
                Careers at Clothora
              </h2>
            </div>

            <p className="text-sm leading-7 text-gray-500 dark:text-gray-400 mb-5">
              Passionate about fashion, creativity, and building something
              meaningful? Discover opportunities to grow with our team.
            </p>

            <button
              type="button"
              className="inline-flex items-center gap-3 border border-black dark:border-white px-8 py-4 text-xs font-semibold tracking-widest text-gray-900 dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300"
            >
              EXPLORE CAREERS
              <FaArrowRight />
            </button>

          </div>
        </div>
      </div>

      {/* Newsletter */}
      <NewsLetters />

    </div>
  );
}

export default Contact;