
import React, { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets";
import RelatedProduct from "../components/RelatedProduct";
import { toast } from "react-toastify";

function Product() {
  const { productId } = useParams();
  const { product, currency, addToCart } = useContext(ShopContext);

  const [productData, setProductData] = useState(null);
  const [image, setImage] = useState("");
  const [size, setSize] = useState("");

  useEffect(() => {
    const selectedProduct = product.find(
      (item) => item._id === productId
    );

    if (selectedProduct) {
      setProductData(selectedProduct);
      setImage(selectedProduct.image?.[0] || "");
      setSize("");
    } else {
      setProductData(null);
    }
  }, [productId, product]);

  const handleAddToCart = () => {
    if (!size) {
      toast.error("Please select a size first");
      return;
    }

    addToCart(productData._id, size);
    toast.success("Product added to cart!");
  };

  if (!productData) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-[#faf9f6] dark:bg-gray-950 transition-colors duration-300">
        <p className="text-sm text-gray-400 tracking-widest uppercase">
          Loading product...
        </p>
      </div>
    );
  }

  return (
    <section className="bg-[#faf9f6] dark:bg-gray-950 min-h-screen pt-8 pb-20 transition-colors duration-300">

      <div className="max-w-7xl mx-auto px-5 sm:px-10">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-gray-400 mb-8">
          <Link to="/" className="hover:text-black dark:hover:text-white">
            Home
          </Link>
          <span>/</span>
          <Link to="/collection" className="hover:text-black dark:hover:text-white">
            Collection
          </Link>
          <span>/</span>
          <span className="text-gray-800 dark:text-gray-200">
            {productData.name}
          </span>
        </div>

        {/* Main Product */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20">

          {/* Product Gallery */}
          <div className="flex flex-col-reverse sm:flex-row gap-4">

            {/* Thumbnails */}
            <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-y-auto sm:max-h-[650px]">
              {productData.image?.map((item, index) => (
                <button
                  key={index}
                  onClick={() => setImage(item)}
                  className={`shrink-0 w-20 h-24 overflow-hidden border transition-all duration-300 ${
                    image === item
                      ? "border-black dark:border-white opacity-100"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <img
                    src={item}
                    alt={`${productData.name} view ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>

            {/* Main Image */}
            <div className="flex-1 relative overflow-hidden">
              <img
                src={image}
                alt={productData.name}
                className="w-full h-[450px] sm:h-[550px] lg:h-[650px] object-cover hover:scale-105 transition-transform duration-700"
              />

              <span className="absolute top-5 left-5 bg-white dark:bg-gray-900 text-gray-900 dark:text-white px-4 py-2 text-[10px] tracking-[0.2em] uppercase">
                New Collection
              </span>
            </div>
          </div>

          {/* Product Information */}
          <div className="lg:py-8">

            <p className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-5">
              {productData.category} / {productData.subcategory}
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-light leading-tight tracking-tight text-[#222] dark:text-white">
              {productData.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mt-5">
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <img
                    key={star}
                    src={assets.star}
                    alt="Star"
                    className="w-3.5"
                  />
                ))}
              </div>

              <span className="text-xs text-gray-400">
                (122 Reviews)
              </span>
            </div>

            {/* Price */}
            <div className="mt-8 pb-7 border-b border-gray-200 dark:border-gray-800">
              <p className="text-3xl font-medium text-[#222] dark:text-white">
                {currency}{productData.price}
              </p>

              <p className="text-xs text-gray-400 mt-2">
                Inclusive of applicable taxes
              </p>
            </div>

            {/* Description */}
            <div className="mt-7">
              <p className="text-[10px] uppercase tracking-[0.25em] text-gray-400 mb-3">
                Product Description
              </p>

              <p className="text-sm text-gray-500 dark:text-gray-400 leading-7">
                {productData.description}
              </p>
            </div>

            {/* Size Selection */}
            <div className="mt-9">
              <div className="flex items-center justify-between mb-5">
                <p className="text-xs tracking-[0.2em] uppercase font-semibold text-gray-900 dark:text-white">
                  Select Size
                </p>

                <span className="text-xs text-gray-400">
                  {size ? `Selected: ${size}` : "Choose your size"}
                </span>
              </div>

              <div className="flex flex-wrap gap-3">
                {productData.sizes?.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => setSize(item)}
                    className={`min-w-14 h-12 px-4 text-sm border transition-all duration-200 ${
                      size === item
                        ? "bg-[#222] dark:bg-white text-white dark:text-black border-[#222] dark:border-white"
                        : "bg-transparent text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-700 hover:border-black dark:hover:border-white"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              className="w-full mt-10 bg-[#22221f] dark:bg-white text-white dark:text-black py-5 text-xs tracking-[0.2em] font-medium hover:bg-black dark:hover:bg-gray-200 active:scale-[0.99] transition-all duration-300"
            >
              ADD TO BAG
              <span className="ml-3">→</span>
            </button>

            {/* Benefits */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 py-6 border-y border-gray-200 dark:border-gray-800">

              <div className="flex items-center gap-3">
                <i className="fa-solid fa-shield-halved text-gray-500 dark:text-gray-400"></i>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  100% Original
                </span>
              </div>

              <div className="flex items-center gap-3">
                <i className="fa-solid fa-truck-fast text-gray-500 dark:text-gray-400"></i>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  Cash on Delivery
                </span>
              </div>

              <div className="flex items-center gap-3">
                <i className="fa-solid fa-rotate-left text-gray-500 dark:text-gray-400"></i>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  7 Day Returns
                </span>
              </div>

            </div>
          </div>
        </div>

        {/* Description Section */}
        <div className="mt-24">

          <div className="flex items-center gap-8 border-b border-gray-200 dark:border-gray-800">

            <button className="pb-4 text-xs tracking-[0.2em] uppercase border-b-2 border-black dark:border-white font-semibold text-gray-900 dark:text-white">
              Description
            </button>

            <button className="pb-4 text-xs tracking-[0.2em] uppercase text-gray-400">
              Reviews (122)
            </button>

          </div>

          <div className="py-8 max-w-4xl">
            <p className="text-sm leading-8 text-gray-500 dark:text-gray-400">
              {productData.description}
            </p>
          </div>

        </div>

        {/* Related Products */}
        <div className="mt-10">
          <RelatedProduct
            category={productData.category}
            subCategory={productData.subCategory}
          />
        </div>

      </div>
    </section>
  );
}

export default Product;
