import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Tilte from "../components/Tilte";
import axios from "axios";

function Orders() {
  const { currency, backendUrl, token, navigate } = useContext(ShopContext);

  const [orderData, setOrderdata] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadOrderData = async () => {
    try {
      if (!token) {
        setOrderdata([]);
        return;
      }

      setLoading(true);

      const response = await axios.post(
        backendUrl + "/api/order/userorders",
        {},
        { headers: { token } },
      );

      if (response.data.success) {
        let allOrdersItem = [];

        response.data.orders.forEach((order) => {
          order.items.forEach((item) => {
            allOrdersItem.push({
              ...item,
              status: order.status,
              payment: order.payment,
              paymentMethod: order.paymentMethod,
              date: order.date,
              orderId: order._id,
            });
          });
        });

        setOrderdata(allOrdersItem.reverse());
      }
    } catch (error) {
      console.log(error.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrderData();
  }, [token]);

  return (
    <div className="bg-[#faf9f6] min-h-screen pt-10 sm:pt-14 pb-20 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <Tilte text1={"MY"} text2={"ORDERS"} />

          <p className="text-sm text-gray-500 mt-3">
            Check your purchases and stay updated on your deliveries.
          </p>
        </div>

        {/* Order Count */}
        {!loading && orderData.length > 0 && (
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-gray-600">
              Total items:{" "}
              <span className="font-semibold text-[#292820]">
                {orderData.length}
              </span>
            </p>

            <button
              onClick={loadOrderData}
              className="flex items-center gap-2 text-sm text-[#292820] hover:opacity-60 transition"
            >
              <i className="fa-solid fa-rotate-right"></i>
              Refresh
            </button>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="bg-white rounded-2xl border border-gray-100 py-20 text-center">
            <i className="fa-solid fa-spinner fa-spin text-2xl text-gray-400"></i>
            <p className="text-gray-500 text-sm mt-4">Loading your orders...</p>
          </div>
        )}

        {/* Empty Orders */}
        {!loading && orderData.length === 0 && (
          <div className="bg-white rounded-2xl border border-gray-100 py-20 px-5 text-center">
            <div className="w-20 h-20 mx-auto rounded-full bg-[#faf9f6] flex items-center justify-center">
              <i className="fa-solid fa-box-open text-3xl text-gray-400"></i>
            </div>

            <h2 className="text-xl font-semibold text-[#292820] mt-6">
              No orders yet
            </h2>

            <p className="text-sm text-gray-500 mt-2">
              Looks like you haven't made your first purchase.
            </p>

            <button
              onClick={() => navigate("/collection")}
              className="mt-7 bg-[#292820] text-white px-7 py-3 rounded-lg text-sm hover:bg-black transition"
            >
              Start Shopping
            </button>
          </div>
        )}

        {/* Orders List */}
        {!loading && orderData.length > 0 && (
          <div className="space-y-5">
            {orderData.map((item, index) => (
              <div
                key={`${item.orderId}-${index}`}
                className="bg-white border border-gray-100 rounded-2xl p-4 sm:p-6 hover:shadow-md transition duration-300"
              >
                <div className="flex flex-col sm:flex-row gap-5">
                  {/* Product Image */}
                  <div className="w-full sm:w-28 h-36 sm:h-32 bg-[#faf9f6] rounded-xl overflow-hidden shrink-0">
                    <img
                      src={
                        Array.isArray(item.image) ? item.image[0] : item.image
                      }
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-3">
                      <div>
                        <h3 className="text-base sm:text-lg font-semibold text-[#292820]">
                          {item.name}
                        </h3>

                        <p className="text-sm text-gray-400 mt-1">
                          Order ID: {item.orderId}
                        </p>
                      </div>

                      {/* Status */}
                      <span
                        className={`w-fit h-fit text-xs font-medium px-3 py-1.5 rounded-full ${
                          item.status === "Delivered"
                            ? "bg-green-50 text-green-700"
                            : item.status === "Cancelled"
                              ? "bg-red-50 text-red-600"
                              : "bg-yellow-50 text-yellow-700"
                        }`}
                      >
                        {item.status || "Order placed"}
                      </span>
                    </div>

                    {/* Price Details */}
                    <div className="flex flex-wrap gap-x-6 gap-y-2 mt-4 text-sm text-gray-600">
                      <p>
                        Price:
                        <span className="font-medium text-[#292820] ml-1">
                          {currency}
                          {item.price}
                        </span>
                      </p>

                      <p>
                        Quantity:
                        <span className="font-medium text-[#292820] ml-1">
                          {item.quantity}
                        </span>
                      </p>

                      <p>
                        Size:
                        <span className="font-medium text-[#292820] ml-1">
                          {item.size}
                        </span>
                      </p>
                    </div>

                    {/* Date and Payment */}
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 mt-4 text-xs text-gray-400">
                      <p>
                        <i className="fa-regular fa-calendar mr-2"></i>
                        {item.date
                          ? new Date(item.date).toDateString()
                          : "Date unavailable"}
                      </p>

                      <p>
                        <i className="fa-regular fa-credit-card mr-2"></i>
                        {item.paymentMethod ||
                          "Payment information unavailable"}
                      </p>
                    </div>

                    {/* Bottom */}
                    <div className="flex flex-wrap items-center justify-between gap-3 mt-5 pt-4 border-t border-gray-100">
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <span
                          className={`w-2 h-2 rounded-full ${
                            item.payment ? "bg-green-500" : "bg-yellow-500"
                          }`}
                        ></span>

                        {item.payment ? "Payment completed" : "Payment pending"}
                      </div>

                      <button
                        onClick={loadOrderData}
                        className="border border-[#292820] text-[#292820] px-5 py-2 rounded-lg text-xs font-medium hover:bg-[#292820] hover:text-white transition"
                      >
                        <i className="fa-solid fa-rotate-right mr-2"></i>
                        Refresh Status
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Orders;
