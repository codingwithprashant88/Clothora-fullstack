import React from "react";
import Tilte from "../components/Tilte";
import { assets } from "../assets";
import NewsLetters from "../components/NewsLetters";

function About() {
  return (
    <div className="bg-white dark:bg-gray-950 text-gray-800 dark:text-gray-100 transition-colors duration-300">

      {/* Page Heading */}
      <div className="text-2xl text-center pt-10 border-t border-gray-200 dark:border-gray-800">
        <Tilte text1={"ABOUT"} text2={"CLOTHORA"} />
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-3">
          Discover the story behind your everyday style.
        </p>
      </div>

      {/* About Section */}
      <div className="my-14 flex flex-col md:flex-row items-center gap-10 lg:gap-16">

        {/* About Image */}
        <div className="w-full md:w-1/2 overflow-hidden rounded-xl">
          <img
            className="w-full h-[320px] sm:h-[400px] md:h-[450px] object-cover hover:scale-105 transition-transform duration-700"
            src={assets.about}
            alt="Clothora fashion collection"
          />
        </div>

        {/* About Content */}
        <div className="flex flex-col justify-center gap-5 md:w-1/2 text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-7">

          <span className="text-xs font-semibold tracking-[3px] uppercase text-gray-400 dark:text-gray-500">
            Who We Are
          </span>

          <h2 className="text-2xl sm:text-3xl prata-regular text-gray-900 dark:text-white leading-snug">
            Fashion That Reflects Your Personality.
          </h2>

          <p>
            Welcome to Clothora, where modern fashion meets everyday comfort.
            We believe that what you wear is more than just an outfit — it is
            an expression of your personality, confidence, and individuality.
          </p>

          <p>
            From effortless everyday essentials to statement-making styles,
            our collections are thoughtfully selected to help you look good
            and feel confident on every occasion.
          </p>

          <div className="border-l-2 border-black dark:border-white pl-5 mt-2">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
              Our Mission
            </h3>
            <p>
              Our mission is to make fashion accessible, comfortable, and
              inspiring. We bring together contemporary designs, quality
              materials, and affordable choices to make your shopping
              experience simple and enjoyable.
            </p>
          </div>

        </div>
      </div>

      {/* Why Choose Us */}
      <div className="py-8 border-t border-gray-200 dark:border-gray-800">

        <div className="text-xl text-center mb-10">
          <Tilte text1={"WHY"} text2={"CHOOSE US"} />
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-3">
            More than fashion, a better shopping experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-20">

          {/* Card 1 */}
          <div className="group border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 px-8 py-10 sm:py-14 flex flex-col gap-5 hover:bg-[#f8f7f4] dark:hover:bg-gray-800 transition-all duration-300 rounded-lg">

            <span className="text-xs tracking-[3px] text-gray-400 dark:text-gray-500">
              01 / STYLE
            </span>

            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Trend-Driven Collections
            </h3>

            <p className="text-sm leading-7 text-gray-500 dark:text-gray-400">
              Explore thoughtfully selected styles inspired by modern trends
              and designed to keep your wardrobe fresh and versatile.
            </p>
          </div>

          {/* Card 2 */}
          <div className="group border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 px-8 py-10 sm:py-14 flex flex-col gap-5 hover:bg-[#f8f7f4] dark:hover:bg-gray-800 transition-all duration-300 rounded-lg">

            <span className="text-xs tracking-[3px] text-gray-400 dark:text-gray-500">
              02 / QUALITY
            </span>

            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Comfort Meets Quality
            </h3>

            <p className="text-sm leading-7 text-gray-500 dark:text-gray-400">
              We value comfort just as much as appearance, bringing you
              clothing choices made for confidence and everyday wear.
            </p>
          </div>

          {/* Card 3 */}
          <div className="group border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 px-8 py-10 sm:py-14 flex flex-col gap-5 hover:bg-[#f8f7f4] dark:hover:bg-gray-800 transition-all duration-300 rounded-lg">

            <span className="text-xs tracking-[3px] text-gray-400 dark:text-gray-500">
              03 / VALUE
            </span>

            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Fashion Within Reach
            </h3>

            <p className="text-sm leading-7 text-gray-500 dark:text-gray-400">
              Discover versatile fashion at accessible prices, making it
              easier to find something that suits your style and budget.
            </p>
          </div>

        </div>
      </div>

      {/* Newsletter */}
      <NewsLetters />

    </div>
  );
}

export default About;