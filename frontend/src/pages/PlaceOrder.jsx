import React, { useContext, useState } from "react";
import Tilte from "../components/Tilte";
import CartTotal from "../components/CartTotal";
import { assets } from "../assets";
import { ShopContext } from "../context/ShopContext";
import axios from "axios";
import { toast } from "react-toastify";

function PlaceOrder() {
  const {
    navigate,
    backendUrl,
    token,
    cartItems,
    getCartAmount,
    delivery_fee,
    product,
    setCartItems,
  } = useContext(ShopContext);

  const [method, setMethod] = useState("cod");
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipCode: "",
    country: "",
    phone: "",
  });

  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setFormData((data) => ({ ...data, [name]: value }));
  };

  const onSubmithandler = async (e) => {
    e.preventDefault();

    if (loading) return;

    try {
      setLoading(true);

      const orderItems = [];

      for (const items in cartItems) {
        for (const size in cartItems[items]) {
          if (cartItems[items][size] > 0) {
            const itemInfo = structuredClone(
              product.find((p) => p._id === items)
            );

            if (itemInfo) {
              itemInfo.size = size;
              itemInfo.quantity = cartItems[items][size];
              orderItems.push(itemInfo);
            }
          }
        }
      }

      if (orderItems.length === 0) {
        toast.error("Your shopping bag is empty.");
        return;
      }

      const orderData = {
        address: formData,
        items: orderItems,
        amount: getCartAmount() + delivery_fee,
      };

      switch (method) {
        case "cod": {
          const response = await axios.post(
            backendUrl + "/api/order/place",
            orderData,
            { headers: { token } }
          );

          if (response.data.success) {
            setCartItems({});
            toast.success(response.data.message);
            navigate("/orders");
          } else {
            toast.error(response.data.message);
          }
          break;
        }

        default:
          toast.info("This payment method is not available yet.");
          break;
      }
    } catch (error) {
      console.log(error);
      toast.error(
        error.response?.data?.message || "Unable to place your order."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full px-4 py-3 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder:text-gray-400 outline-none transition-all duration-200 focus:border-black dark:focus:border-white";

  const paymentMethods = [
    { id: "paypal", name: "PayPal", image: assets.paypal, imageClass: "h-9" },
    { id: "payoneer", name: "Payoneer", image: assets.payoneer, imageClass: "h-10" },
    { id: "phonepay", name: "PhonePe", image: assets.phonepay, imageClass: "h-11" },
    { id: "apple", name: "Apple Pay", image: assets.apple, imageClass: "h-11" },
    { id: "gpay", name: "Google Pay", image: assets.gpay, imageClass: "h-8" },
  ];

  return (
    <form
      onSubmit={onSubmithandler}
      className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">

        {/* Page Heading */}
        <div className="text-center mb-12">
          <Tilte text1={"SECURE"} text2={"CHECKOUT"} />
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-3">
            Almost there! Complete your details to get your order delivered.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-10 lg:gap-16">

          {/* LEFT SIDE - DELIVERY INFORMATION */}
          <div>
            <div className="mb-7">
              <span className="text-xs tracking-[3px] font-semibold text-gray-400 dark:text-gray-500">
                STEP 01
              </span>

              <h2 className="text-xl sm:text-2xl font-semibold mt-2">
                Delivery Information
              </h2>

              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                Enter your details so we know where to deliver your order.
              </p>
            </div>

            <div className="bg-[#f8f7f4] dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 sm:p-7">

              {/* Full Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-xs font-medium mb-2 text-gray-600 dark:text-gray-400">
                    First Name *
                  </label>
                  <input
                    required
                    onChange={onChangeHandler}
                    name="firstName"
                    value={formData.firstName}
                    className={inputClass}
                    type="text"
                    placeholder="Enter first name"
                    autoComplete="given-name"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium mb-2 text-gray-600 dark:text-gray-400">
                    Last Name *
                  </label>
                  <input
                    required
                    onChange={onChangeHandler}
                    name="lastName"
                    value={formData.lastName}
                    className={inputClass}
                    type="text"
                    placeholder="Enter last name"
                    autoComplete="family-name"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="mb-4">
                <label className="block text-xs font-medium mb-2 text-gray-600 dark:text-gray-400">
                  Email Address *
                </label>
                <input
                  required
                  onChange={onChangeHandler}
                  name="email"
                  value={formData.email}
                  className={inputClass}
                  type="email"
                  placeholder="example@email.com"
                  autoComplete="email"
                />
              </div>

              {/* Street */}
              <div className="mb-4">
                <label className="block text-xs font-medium mb-2 text-gray-600 dark:text-gray-400">
                  Street Address *
                </label>
                <input
                  required
                  onChange={onChangeHandler}
                  name="street"
                  value={formData.street}
                  className={inputClass}
                  type="text"
                  placeholder="House number, street name"
                  autoComplete="street-address"
                />
              </div>

              {/* City & State */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-xs font-medium mb-2 text-gray-600 dark:text-gray-400">
                    City *
                  </label>
                  <input
                    required
                    onChange={onChangeHandler}
                    name="city"
                    value={formData.city}
                    className={inputClass}
                    type="text"
                    placeholder="Your city"
                    autoComplete="address-level2"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium mb-2 text-gray-600 dark:text-gray-400">
                    State
                  </label>
                  <input
                    onChange={onChangeHandler}
                    name="state"
                    value={formData.state}
                    className={inputClass}
                    type="text"
                    placeholder="Your state"
                    autoComplete="address-level1"
                  />
                </div>
              </div>

              {/* Zip & Country */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-xs font-medium mb-2 text-gray-600 dark:text-gray-400">
                    ZIP / Postal Code *
                  </label>
                  <input
                    required
                    onChange={onChangeHandler}
                    name="zipCode"
                    value={formData.zipCode}
                    className={inputClass}
                    type="text"
                    inputMode="numeric"
                    placeholder="Postal code"
                    autoComplete="postal-code"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium mb-2 text-gray-600 dark:text-gray-400">
                    Country *
                  </label>
                  <input
                    required
                    onChange={onChangeHandler}
                    name="country"
                    value={formData.country}
                    className={inputClass}
                    type="text"
                    placeholder="Your country"
                    autoComplete="country-name"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-xs font-medium mb-2 text-gray-600 dark:text-gray-400">
                  Phone Number *
                </label>
                <input
                  required
                  onChange={onChangeHandler}
                  name="phone"
                  value={formData.phone}
                  className={inputClass}
                  type="tel"
                  placeholder="Enter phone number"
                  autoComplete="tel"
                />
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex flex-col gap-8">

            {/* ORDER SUMMARY */}
            <div>
              <div className="mb-6">
                <span className="text-xs tracking-[3px] font-semibold text-gray-400 dark:text-gray-500">
                  YOUR PURCHASE
                </span>

                <h2 className="text-xl sm:text-2xl font-semibold mt-2">
                  Order Summary
                </h2>
              </div>

              <div className="bg-[#f8f7f4] dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 sm:p-7">
                <CartTotal />
              </div>
            </div>

            {/* PAYMENT METHOD */}
            <div>
              <div className="mb-6">
                <span className="text-xs tracking-[3px] font-semibold text-gray-400 dark:text-gray-500">
                  STEP 02
                </span>

                <h2 className="text-xl sm:text-2xl font-semibold mt-2">
                  Payment Method
                </h2>

                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                  Choose how you would like to pay for your order.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">

                {paymentMethods.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setMethod(item.id)}
                    className={`min-h-[85px] flex flex-col items-center justify-center gap-2 rounded-lg border p-3 transition-all duration-200 ${
                      method === item.id
                        ? "border-black dark:border-white bg-gray-100 dark:bg-gray-800"
                        : "border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:border-gray-500 dark:hover:border-gray-500"
                    }`}
                  >
                    <img
                      className={`${item.imageClass} max-w-full object-contain`}
                      src={item.image}
                      alt={item.name}
                    />

                    <span className="text-[11px] font-medium text-gray-600 dark:text-gray-300">
                      {item.name}
                    </span>

                    {method === item.id && (
                      <span className="text-[10px] text-green-600 dark:text-green-400 font-semibold">
                        SELECTED
                      </span>
                    )}
                  </button>
                ))}

                {/* COD */}
                <button
                  type="button"
                  onClick={() => setMethod("cod")}
                  className={`min-h-[85px] flex flex-col items-center justify-center gap-2 rounded-lg border p-3 transition-all duration-200 ${
                    method === "cod"
                      ? "border-black dark:border-white bg-gray-100 dark:bg-gray-800"
                      : "border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:border-gray-500 dark:hover:border-gray-500"
                  }`}
                >
                  <span className="text-xs font-bold tracking-wider">
                    COD
                  </span>

                  <span className="text-[11px] font-medium text-gray-600 dark:text-gray-300">
                    Cash on Delivery
                  </span>

                  {method === "cod" && (
                    <span className="text-[10px] text-green-600 dark:text-green-400 font-semibold">
                      SELECTED
                    </span>
                  )}
                </button>
              </div>

              {/* Place Order Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full mt-7 py-4 rounded-lg bg-black dark:bg-white text-white dark:text-black text-xs font-semibold tracking-[2px] hover:bg-gray-800 dark:hover:bg-gray-200 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? "PROCESSING YOUR ORDER..." : "PLACE ORDER"}
              </button>

              <p className="text-center text-xs text-gray-500 dark:text-gray-400 mt-4">
                Thank you for choosing Clothora. We appreciate your order.
              </p>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}

export default PlaceOrder;