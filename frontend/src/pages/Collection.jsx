
import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets";
import Title from "../components/Tilte";
import ProductItem from "../components/ProductItem";

function Collection() {
  const { product, search, showSearch } = useContext(ShopContext);

  const [showFilter, setShowFilter] = useState(false);
  const [filterProducts, setFilterProducts] = useState([]);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType, setSortType] = useState("relavent");

  const toggleCategory = (e) => {
    const value = e.target.value;

    setCategory((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  const toggleSubCategory = (e) => {
    const value = e.target.value;

    setSubCategory((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  const clearFilters = () => {
    setCategory([]);
    setSubCategory([]);
    setSortType("relavent");
  };

  useEffect(() => {
    let productCopy = [...product];

    if (showSearch && search) {
      productCopy = productCopy.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category.length > 0) {
      productCopy = productCopy.filter((item) =>
        category.includes(item.category)
      );
    }

    if (subCategory.length > 0) {
      productCopy = productCopy.filter((item) =>
        subCategory.includes(item.subcategory)
      );
    }

    if (sortType === "low-high") {
      productCopy.sort((a, b) => a.price - b.price);
    } else if (sortType === "high-low") {
      productCopy.sort((a, b) => b.price - a.price);
    }

    setFilterProducts(productCopy);
  }, [category, subCategory, search, showSearch, product, sortType]);

  const categories = ["Men", "Women", "Kids"];
  const types = ["Topware", "Bottomware", "Winterware"];

  return (
    
<section className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12 pt-8 pb-16 text-gray-900 dark:text-gray-100 transition-colors duration-300">

  {/* Page Heading */}
  <div className="mb-9 border-b border-gray-200 dark:border-gray-800 pb-7">
    <p className="text-xs uppercase tracking-[0.3em] text-gray-400 mb-3">
      Discover your style
    </p>

    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
      <div>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-gray-900 dark:text-white">
          Our Collection
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
          Explore the latest styles made for every occasion.
        </p>
      </div>

      <p className="text-sm text-gray-500 dark:text-gray-400">
        Showing{" "}
        <span className="font-semibold text-black dark:text-white">
          {filterProducts.length}
        </span>{" "}
        products
      </p>
    </div>
  </div>

  <div className="flex flex-col lg:flex-row gap-8">

    {/* Mobile Filter Toggle */}
    <div className="lg:hidden">
      <button
        onClick={() => setShowFilter(!showFilter)}
        className="w-full flex items-center justify-between border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-4 py-3 rounded-lg text-sm font-medium text-gray-800 dark:text-gray-200 transition-colors"
      >
        <span className="flex items-center gap-2">
          <i className="fa-solid fa-sliders"></i>
          Filters
          {(category.length + subCategory.length) > 0 && (
            <span className="bg-black dark:bg-white text-white dark:text-black rounded-full w-5 h-5 text-xs flex items-center justify-center">
              {category.length + subCategory.length}
            </span>
          )}
        </span>

        <i className={`fa-solid fa-chevron-down transition-transform ${showFilter ? "rotate-180" : ""}`}></i>
      </button>
    </div>

    {/* Sidebar */}
    <aside
      className={`lg:w-64 shrink-0 ${
        showFilter ? "block" : "hidden lg:block"
      }`}
    >
      <div className="border border-gray-200 dark:border-gray-800 rounded-xl p-5 sticky top-24 bg-white dark:bg-gray-900 transition-colors duration-300">

        <div className="flex items-center justify-between mb-6">
          <h2 className="text-sm font-semibold tracking-wider text-gray-900 dark:text-white">
            FILTERS
          </h2>

          <button
            onClick={clearFilters}
            className="text-xs text-gray-500 dark:text-gray-400 underline underline-offset-4 hover:text-black dark:hover:text-white"
          >
            Clear all
          </button>
        </div>

        {/* Category */}
        <div className="pb-6 border-b border-gray-100 dark:border-gray-800">
          <h3 className="text-xs font-semibold tracking-wider mb-4 text-gray-900 dark:text-white">
            CATEGORY
          </h3>

          <div className="space-y-3">
            {categories.map((item) => (
              <label
                key={item}
                className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400 cursor-pointer hover:text-black dark:hover:text-white transition"
              >
                <input
                  type="checkbox"
                  value={item}
                  checked={category.includes(item)}
                  onChange={toggleCategory}
                  className="w-4 h-4 accent-black dark:accent-white cursor-pointer"
                />
                {item}
              </label>
            ))}
          </div>
        </div>

        {/* Subcategory */}
        <div className="pt-6">
          <h3 className="text-xs font-semibold tracking-wider mb-4 text-gray-900 dark:text-white">
            PRODUCT TYPE
          </h3>

          <div className="space-y-3">
            {types.map((item) => (
              <label
                key={item}
                className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400 cursor-pointer hover:text-black dark:hover:text-white transition"
              >
                <input
                  type="checkbox"
                  value={item}
                  checked={subCategory.includes(item)}
                  onChange={toggleSubCategory}
                  className="w-4 h-4 accent-black dark:accent-white cursor-pointer"
                />
                {item}
              </label>
            ))}
          </div>
        </div>

      </div>
    </aside>

    {/* Products Section */}
    <main className="flex-1 min-w-0">

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">

        <div>
          <Title text1="ALL" text2="PRODUCTS" />
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
            Find something you'll love.
          </p>
        </div>

        <div className="relative">
          <select
            value={sortType}
            onChange={(e) => setSortType(e.target.value)}
            className="w-full sm:w-auto appearance-none border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 pl-4 pr-10 py-3 text-sm text-gray-700 dark:text-gray-200 outline-none focus:border-black dark:focus:border-white cursor-pointer"
          >
            <option value="relavent">Sort by: Relevant</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
          </select>

          <i className="fa-solid fa-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gray-500 dark:text-gray-400 pointer-events-none"></i>
        </div>
      </div>

      {/* Active Filters */}
      {(category.length > 0 || subCategory.length > 0) && (
        <div className="flex flex-wrap gap-2 mb-6">
          {[...category, ...subCategory].map((item) => (
            <span
              key={item}
              className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 rounded-full px-3 py-1.5 text-xs text-gray-700 dark:text-gray-300"
            >
              {item}
              <button
                onClick={() => {
                  setCategory((prev) => prev.filter((x) => x !== item));
                  setSubCategory((prev) => prev.filter((x) => x !== item));
                }}
                aria-label={`Remove ${item} filter`}
                className="hover:text-black dark:hover:text-white"
              >
                ×
              </button>
            </span>
          ))}
        </div>
      )}

      {/* Product Grid */}
      {filterProducts.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-4 sm:gap-x-5 gap-y-8">
          {filterProducts.map((item) => (
            <ProductItem
              key={item._id}
              id={item._id}
              name={item.name}
              image={item.image}
              price={item.price}
            />
          ))}
        </div>
      ) : (
        <div className="min-h-[350px] flex flex-col items-center justify-center text-center border border-dashed border-gray-200 dark:border-gray-700 rounded-xl px-5">

          <i className="fa-solid fa-box-open text-4xl text-gray-300 dark:text-gray-600 mb-5"></i>

          <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
            No products found
          </h3>

          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Try changing your filters to find what you're looking for.
          </p>

          <button
            onClick={clearFilters}
            className="mt-5 bg-black dark:bg-white text-white dark:text-black px-6 py-3 rounded-lg text-sm hover:bg-gray-800 dark:hover:bg-gray-200 transition"
          >
            Clear Filters
          </button>
        </div>
      )}

    </main>
  </div>
</section>

  );
}

export default Collection;
