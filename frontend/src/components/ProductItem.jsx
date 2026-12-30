
import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";

function ProductItem({ id, name, image, price }) {
  const { currency } = useContext(ShopContext);

  const productImage = Array.isArray(image) ? image[0] : image;

  return (
    <Link
      to={`/product/${id}`}
      className="group block w-full cursor-pointer"
    >
      {/* Product Image */}
      <div className="relative overflow-hidden rounded-xl bg-[#f5f3ef] aspect-[3/4]">

        <img
          src={productImage}
          alt={name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
        />

        {/* Quick View Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <div className="bg-white/95 backdrop-blur-sm text-[#292820] text-center py-3 rounded-lg text-xs font-semibold tracking-wide">
            VIEW PRODUCT
          </div>
        </div>
      </div>

      {/* Product Details */}
      <div className="pt-4 px-1">

        <h3 className="text-sm font-medium text-[#292820] line-clamp-2 leading-5 group-hover:text-gray-500 transition-colors">
          {name}
        </h3>

        <div className="flex items-center justify-between mt-2">
          <p className="text-sm font-semibold text-[#292820]">
            {currency}{price}
          </p>

          <span className="text-xs text-gray-400 group-hover:text-[#292820] transition-colors">
            <i className="fa-solid fa-arrow-up-right-from-square"></i>
          </span>
        </div>

      </div>
    </Link>
  );
}

export default ProductItem;
