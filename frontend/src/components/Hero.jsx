import React from "react";
import { assets } from "../assets/index";

function Hero() {
  return (
    <div className="relative w-full h-40 sm:h-52 md:h-64 overflow-hidden transition-colors duration-300">
      {/* Background Image */}
      <img
        src={assets.bg}
        alt="Clothora fashion background"
        className="w-full h-full object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50 dark:bg-black/65 transition-colors duration-300"></div>

      {/* Text Content */}
      <div className="absolute inset-0 flex items-center justify-center z-10">
        <div className="text-white text-center px-4">
          <h1 className="prata-regular text-4xl sm:text-5xl md:text-6xl font-bold">
            Clothora
          </h1>

          <p className="mt-2 text-sm sm:text-base md:text-lg text-gray-100">
            Style that speaks
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;