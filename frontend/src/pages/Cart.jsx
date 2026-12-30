import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Tilte from "../components/Tilte";
import CartTotal from "../components/CartTotal";
import { toast } from "react-toastify";
import { FaTrashAlt, FaShoppingBag, FaArrowRight } from "react-icons/fa";

function Cart() {
  const {
    product,
    currency,
    cartItems,
    updateQuantity,
    navigate,
    token,
  } = useContext(ShopContext);

  const [cartData, setCartData] = useState([]);

  useEffect(() => {
    const tempData = [];

    for (const itemId in cartItems) {
      for (const size in cartItems[itemId]) {
        if (cartItems[itemId][size] > 0) {
          tempData.push({
            _id: itemId,
            size,
            quantity: cartItems[itemId][size],
          });
        }
      }
    }

    setCartData(tempData);
  }, [cartItems]);

  const messageHandler = () => {
    toast.error("Please login to proceed with checkout.");
  };

  const handleCheckout = () => {
    if (token) {
      navigate("/place-order");
    } else {
      messageHandler();
    }
  };

  return (
    <section className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors duration-300">

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Page Heading */}
        <div className="mb-10">
          <Tilte text1={"YOUR"} text2={"SHOPPING BAG"} />
          <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-3">
            Review your selected pieces before checking out.
          </p>
        </div>

        {/* Cart Content */}
        {cartData.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-10 lg:gap-14">

            {/* Product List */}
            <div>
              <div className="flex items-center justify-between border-b border-gray-200 dark:border-gray-800 pb-4 mb-2">
                <h2 className="text-lg font-semibold">
                  Shopping Items
                </h2>

                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {cartData.length} {cartData.length === 1 ? "Item" : "Items"}
                </span>
              </div>

              {cartData.map((item) => {
                const productData = product.find(
                  (p) => p._id === item._id
                );

                if (!productData) return null;

                return (
                  <div
                    key={`${item._id}-${item.size}`}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 py-6 border-b border-gray-200 dark:border-gray-800"
                  >
                    {/* Product Information */}
                    <div className="flex items-center gap-4 flex-1">

                      <img
                        src={productData.image[0]}
                        alt={productData.name}
                        className="w-24 h-28 sm:w-28 sm:h-32 object-cover rounded-lg bg-gray-100 dark:bg-gray-900"
                      />

                      <div className="flex flex-col gap-2">
                        <h3 className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white">
                          {productData.name}
                        </h3>

                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          {currency}{productData.price}
                        </p>

                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          Size: {item.size}
                        </span>

                        <span className="text-xs text-green-600 dark:text-green-400">
                          In your shopping bag
                        </span>
                      </div>
                    </div>

                    {/* Quantity and Remove */}
                    <div className="flex items-center justify-between sm:justify-end gap-5">

                      <div className="flex flex-col gap-2">
                        <label className="text-xs text-gray-500 dark:text-gray-400">
                          Quantity
                        </label>

                        <input
                          onChange={(e) => {
                            const value = e.target.value;

                            if (value === "") return;

                            const quantity = Number(value);

                            if (Number.isInteger(quantity) && quantity >= 1) {
                              updateQuantity(
                                item._id,
                                item.size,
                                quantity
                              );
                            }
                          }}
                          type="number"
                          min={1}
                          value={item.quantity}
                          className="w-20 px-3 py-2 text-sm text-center rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white outline-none focus:border-black dark:focus:border-white"
                        />
                      </div>

                      <button
                        onClick={() =>
                          updateQuantity(item._id, item.size, 0)
                        }
                        className="mt-5 flex items-center gap-2 text-xs font-medium text-red-500 hover:text-red-700 transition-colors"
                      >
                        <FaTrashAlt />
                        Remove
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Cart Summary */}
            <div className="lg:sticky lg:top-24 h-fit">

              <div className="bg-[#f8f7f4] dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 sm:p-7">

                <h2 className="text-lg font-semibold mb-6">
                  Order Summary
                </h2>

                <CartTotal />

                <div className="border-t border-gray-200 dark:border-gray-700 mt-5 pt-5">

                  <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
                    <span>Shipping</span>
                    <span>Calculated at checkout</span>
                  </div>

                  <button
                    onClick={handleCheckout}
                    className="w-full flex items-center justify-center gap-3 bg-black dark:bg-white text-white dark:text-black py-4 text-xs font-semibold tracking-widest rounded-md hover:bg-gray-800 dark:hover:bg-gray-200 transition-all duration-300"
                  >
                    PROCEED TO CHECKOUT
                    <FaArrowRight />
                  </button>

                  <p className="text-center text-xs text-gray-500 dark:text-gray-400 mt-4">
                    Secure checkout. Thank you for shopping with Clothora.
                  </p>
                </div>
              </div>

              <button
                onClick={() => navigate("/collection")}
                className="w-full mt-5 py-3 border border-gray-300 dark:border-gray-700 rounded-md text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        ) : (

          /* Empty Cart */
          <div className="flex flex-col items-center justify-center text-center py-20 border border-dashed border-gray-300 dark:border-gray-800 rounded-xl">

            <div className="w-20 h-20 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-900 mb-6">
              <FaShoppingBag className="text-3xl text-gray-400 dark:text-gray-500" />
            </div>

            <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white">
              Your Shopping Bag is Empty
            </h2>

            <p className="text-sm text-gray-500 dark:text-gray-400 mt-3 max-w-sm leading-6">
              Looks like you haven't discovered your next favorite outfit yet.
              Explore our collection and find something you love.
            </p>

            <button
              onClick={() => navigate("/collection")}
              className="mt-8 px-8 py-3 bg-black dark:bg-white text-white dark:text-black text-xs font-semibold tracking-widest rounded-md hover:bg-gray-800 dark:hover:bg-gray-200 transition-all"
            >
              EXPLORE COLLECTION
            </button>
          </div>
        )}

      </div>
    </section>
  );
}

export default Cart;