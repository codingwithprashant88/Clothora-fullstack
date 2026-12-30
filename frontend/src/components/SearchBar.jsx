import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets";
import { useLocation } from "react-router-dom";
import { FaSearch, FaTimes } from "react-icons/fa";

function SearchBar() {
  const { search, setSearch, showSearch, setShowSearch } =
    useContext(ShopContext);

  const location = useLocation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (location.pathname.includes("/collection")) {
      setVisible(true);
    } else {
      setVisible(false);
      setShowSearch(false);
    }
  }, [location.pathname, setShowSearch]);

  if (!showSearch || !visible) return null;

  return (
    <div className="w-full border-y border-gray-200 dark:border-gray-800 bg-[#faf9f6] dark:bg-gray-950 px-4 py-5 sm:py-7 transition-colors duration-300">

      <div className="max-w-3xl mx-auto">

        {/* Search Heading */}
        <div className="text-center mb-4">
          <p className="text-xs font-semibold tracking-[3px] uppercase text-gray-400 dark:text-gray-500">
            Find Your Style
          </p>

          <h2 className="text-lg sm:text-xl font-medium text-gray-900 dark:text-white mt-2">
            What are you looking for?
          </h2>
        </div>

        {/* Search Input */}
        <div className="flex items-center gap-3 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-full px-5 py-3 sm:py-4 shadow-sm focus-within:border-black dark:focus-within:border-white transition-all duration-300">

          <FaSearch className="text-gray-400 shrink-0" />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 min-w-0 outline-none bg-transparent text-sm text-gray-900 dark:text-white placeholder:text-gray-400"
            type="text"
            placeholder="Search clothing, collections, styles..."
            autoFocus
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
              aria-label="Clear search"
            >
              <FaTimes size={13} />
            </button>
          )}

        </div>

        {/* Close Search */}
        <div className="flex justify-center mt-4">
          <button
            type="button"
            onClick={() => setShowSearch(false)}
            className="flex items-center gap-2 text-xs font-semibold tracking-widest text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors"
          >
            <FaTimes size={11} />
            CLOSE SEARCH
          </button>
        </div>

      </div>
    </div>
  );
}

export default SearchBar;