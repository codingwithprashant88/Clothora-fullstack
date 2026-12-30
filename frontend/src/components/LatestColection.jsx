import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Tilte from "./Tilte";
import ProductItem from "./ProductItem";

function LatestColection() {
  const { product } = useContext(ShopContext);

  const [letestProduct, setLatestProduct] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (product && product.length > 0) {
      // Display the latest 10 products
      setLatestProduct([...product].reverse().slice(0, 10));
    } else {
      setLatestProduct([]);
    }

    setLoading(false);
  }, [product]);

  return (
    <section className="my-16 px-2 sm:px-4 transition-colors duration-300">
      {/* SECTION HEADING */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="text-[11px] sm:text-xs font-semibold tracking-[4px] uppercase text-gray-400 dark:text-gray-500">
          Fresh Arrivals
        </span>

        <div className="text-3xl sm:text-4xl text-gray-900 dark:text-white mt-3">
          <Tilte text1={"THE LATEST"} text2={"EDIT"} />
        </div>

        <p className="mt-5 text-sm sm:text-base leading-7 text-gray-500 dark:text-gray-400">
          Meet your next favourite look. Explore our newest arrivals, featuring
          contemporary designs, effortless essentials, and everyday styles
          curated to elevate your wardrobe.
        </p>

        <div className="w-12 h-[2px] bg-black dark:bg-white mx-auto mt-6" />
      </div>

      {/* LOADING STATE */}
      {loading && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {Array.from({ length: 10 }).map((_, index) => (
            <div key={index} className="animate-pulse">
              <div className="w-full aspect-[3/4] rounded-lg bg-gray-200 dark:bg-gray-800" />
              <div className="h-3 w-3/4 mt-4 rounded bg-gray-200 dark:bg-gray-800" />
              <div className="h-3 w-1/3 mt-3 rounded bg-gray-200 dark:bg-gray-800" />
            </div>
          ))}
        </div>
      )}

      {/* PRODUCT GRID */}
      {!loading && letestProduct.length > 0 && (
        <>
          <div className="flex items-center justify-between mb-5 border-b border-gray-200 dark:border-gray-800 pb-4">
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
              Discover our newest styles
            </p>

            <p className="text-xs sm:text-sm font-medium text-gray-900 dark:text-gray-300">
              {letestProduct.length} Products
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-4 sm:gap-x-5 gap-y-8">
            {letestProduct.map((item) => (
              <ProductItem
                key={item._id}
                id={item._id}
                image={item.image}
                name={item.name}
                price={item.price}
              />
            ))}
          </div>
        </>
      )}

      {/* EMPTY STATE */}
      {!loading && letestProduct.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 border border-dashed border-gray-300 dark:border-gray-800 rounded-xl">
          <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-900 mb-5">
            <span className="text-2xl text-gray-400">✦</span>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            New Styles Coming Soon
          </h3>

          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 text-center px-4">
            We're preparing something special for your wardrobe. Check back
            soon!
          </p>
        </div>
      )}
    </section>
  );
}

export default LatestColection;
