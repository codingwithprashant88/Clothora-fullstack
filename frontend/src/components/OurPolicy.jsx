
import React from "react";
import { assets } from "../assets";

function OurPolicy() {
  const policies = [
    {
      image: assets.exchange,
      title: "Easy Exchange Policy",
      description:
        "Enjoy a smooth and hassle-free exchange experience with us.",
    },
    {
      image: assets.verify,
      title: "7 Day Return Policy",
      description:
        "Shop with confidence with our simple 7-day return policy.",
    },
    {
      image: assets.support,
      title: "Best Customer Support",
      description:
        "Our support team is here to help whenever you need us.",
    },
  ];

  return (
    <section className="my-16 px-3 sm:px-6 lg:px-10">
      {/* Section Heading */}
      <div className="text-center mb-10">
        <p className="text-xs font-semibold tracking-[0.25em] text-gray-500 dark:text-gray-400 mb-3">
          SHOP WITH CONFIDENCE
        </p>

        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 dark:text-white">
          Why Choose Clothora?
        </h2>

        <div className="w-14 h-[2px] bg-black dark:bg-white mx-auto mt-4"></div>
      </div>

      {/* Policy Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-7 max-w-6xl mx-auto">
        {policies.map((policy, index) => (
          <div
            key={index}
            className="group text-center px-6 py-9 sm:py-10 rounded-2xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 hover:bg-white dark:hover:bg-gray-800 hover:shadow-lg transition-all duration-300"
          >
            {/* Icon */}
            <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-full bg-white dark:bg-gray-700 shadow-sm group-hover:scale-110 transition-transform duration-300">
              <img
                src={policy.image}
                className="w-9 h-9 object-contain"
                alt={policy.title}
              />
            </div>

            {/* Content */}
            <h3 className="text-base sm:text-lg font-semibold text-gray-800 dark:text-white mb-3">
              {policy.title}
            </h3>

            <p className="text-xs sm:text-sm leading-6 text-gray-500 dark:text-gray-400 max-w-xs mx-auto">
              {policy.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default OurPolicy;
