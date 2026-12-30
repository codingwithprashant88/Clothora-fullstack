
import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Tilte from "./Tilte";
import ProductItem from "./ProductItem";

function TopProduct() {
  const { product } = useContext(ShopContext);

  const [topProducts, setTopProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (product) {
      const topItem = product.filter((item) => item.bestseller);
      setTopProducts(topItem.slice(0, 5));
      setLoading(false);
    }
  }, [product]);

  return (
    <section className="my-16 px-3 sm:px-5 lg:px-8">
      {/* Heading */}
      <div className="text-center mb-10">
        <div className="mb-3">
          <Tilte text1={"TOP"} text2={"PRODUCTS"} />
        </div>

        <p className="max-w-2xl mx-auto text-xs sm:text-sm md:text-base leading-6 text-gray-500 dark:text-gray-400">
          Discover the styles everyone loves. Explore our most popular
          picks, selected for their quality, comfort, and timeless appeal.
        </p>

        <div className="w-16 h-[2px] bg-black dark:bg-white mx-auto mt-5"></div>
      </div>

      {/* Loading Skeleton */}
      {loading && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="animate-pulse">
              <div className="aspect-[3/4] rounded-xl bg-gray-200 dark:bg-gray-800"></div>
              <div className="h-3 w-3/4 bg-gray-200 dark:bg-gray-800 rounded mt-4"></div>
              <div className="h-3 w-1/2 bg-gray-200 dark:bg-gray-800 rounded mt-3"></div>
            </div>
          ))}
        </div>
      )}

      {/* Top Products */}
      {!loading && topProducts.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5 lg:gap-6">
          {topProducts.map((item) => (
            <ProductItem
              key={item._id}
              id={item._id}
              name={item.name}
              image={item.image}
              price={item.price}
            />
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && topProducts.length === 0 && (
        <div className="text-center py-14 px-4 rounded-xl bg-gray-50 dark:bg-gray-900">
          <h3 className="text-lg sm:text-xl font-semibold text-gray-800 dark:text-white">
            No Top Products Available
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Our popular products will appear here soon. Stay tuned!
          </p>
        </div>
      )}
    </section>
  );
}

export default TopProduct;
