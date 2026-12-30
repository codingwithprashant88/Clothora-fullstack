
import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const { token, setToken, backendUrl, currency } =
    useContext(ShopContext);

  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("profile");
  const [user, setUser] = useState(null);
  const [orderData, setOrderData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [orderLoading, setOrderLoading] = useState(false);

  // Get logged-in user profile
  useEffect(() => {
    const getUserProfile = async () => {
      try {
        const response = await axios.get(
          backendUrl + "/api/user/profile",
          { headers: { token } }
        );

        if (response.data.success) {
          setUser(response.data.user);
        }
      } catch (error) {
        console.log(error.response?.data || error.message);
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      getUserProfile();
    } else {
      setLoading(false);
    }
  }, [token, backendUrl]);

  // Get logged-in user's orders
  const getUserOrders = async () => {
    try {
      setOrderLoading(true);

      const response = await axios.post(
        backendUrl + "/api/order/userorders",
        {},
        { headers: { token } }
      );

      if (response.data.success) {
        const allOrders = [];

        response.data.orders.forEach((order) => {
          order.items.forEach((item) => {
            allOrders.push({
              ...item,
              status: order.status,
              payment: order.payment,
              paymentMethod: order.paymentMethod,
              date: order.date,
              orderId: order._id,
            });
          });
        });

        setOrderData(allOrders.reverse());
      }
    } catch (error) {
      console.log(error.response?.data || error.message);
    } finally {
      setOrderLoading(false);
    }
  };

  // Fetch orders when Orders tab opens
  useEffect(() => {
    if (activeTab === "orders" && token) {
      getUserOrders();
    }
  }, [activeTab, token]);

  // Logout
  const handleLogout = () => {
    setToken("");
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-gray-500">
        Loading profile...
      </div>
    );
  }

  return (
    
<div className="min-h-screen bg-[#faf9f6] dark:bg-gray-950 px-4 sm:px-8 lg:px-16 py-12 transition-colors duration-300">
  <div className="max-w-6xl mx-auto">

    {/* Page Header */}
    <div className="mb-10">
      <h1 className="text-3xl sm:text-4xl font-semibold text-[#292820] dark:text-white">
        My Account
      </h1>
      <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">
        Manage your profile and view your orders.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-[270px_1fr] gap-8">

      {/* Sidebar */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 h-fit transition-colors duration-300">

        <div className="flex items-center gap-4 pb-6 border-b border-gray-200 dark:border-gray-700">
          <div className="w-14 h-14 shrink-0 rounded-full bg-[#e9e3d8] dark:bg-gray-700 flex items-center justify-center text-xl font-semibold text-[#292820] dark:text-white">
            {user?.name?.charAt(0)?.toUpperCase() || "U"}
          </div>

          <div className="min-w-0">
            <h2 className="font-semibold text-gray-800 dark:text-white truncate">
              {user?.name || "User"}
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
              {user?.email || ""}
            </p>
          </div>
        </div>

        {/* Sidebar Navigation */}
        <div className="mt-6 space-y-2">

          <button
            onClick={() => setActiveTab("profile")}
            className={`w-full flex items-center gap-3 p-3 rounded-lg text-sm transition ${
              activeTab === "profile"
                ? "bg-[#292820] dark:bg-white text-white dark:text-black"
                : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            }`}
          >
            <i className="fa-regular fa-user"></i>
            My Profile
          </button>

          <button
            onClick={() => setActiveTab("orders")}
            className={`w-full flex items-center gap-3 p-3 rounded-lg text-sm transition ${
              activeTab === "orders"
                ? "bg-[#292820] dark:bg-white text-white dark:text-black"
                : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            }`}
          >
            <i className="fa-solid fa-box"></i>
            My Orders
          </button>

        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 p-3 mt-5 rounded-lg text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 transition"
        >
          <i className="fa-solid fa-right-from-bracket"></i>
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 sm:p-9 transition-colors duration-300">

        {/* Profile Tab */}
        {activeTab === "profile" && (
          <>
            <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
              My Profile
            </h2>

            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 mb-8">
              Your personal account information.
            </p>

            <div className="space-y-6">

              <div className="border-b border-gray-200 dark:border-gray-700 pb-5">
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                  Full Name
                </p>
                <p className="text-gray-800 dark:text-gray-200 font-medium">
                  {user?.name || "Not available"}
                </p>
              </div>

              <div className="border-b border-gray-200 dark:border-gray-700 pb-5">
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                  Email Address
                </p>
                <p className="text-gray-800 dark:text-gray-200 font-medium">
                  {user?.email || "Not available"}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                  Account ID
                </p>
                <p className="text-gray-800 dark:text-gray-200 font-medium break-all">
                  {user?._id || "Not available"}
                </p>
              </div>

            </div>
          </>
        )}

        {/* Orders Tab */}
        {activeTab === "orders" && (
          <>
            <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
              My Orders
            </h2>

            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              View your recent purchases and order status.
            </p>

            {orderLoading ? (
              <div className="py-16 text-center text-gray-500 dark:text-gray-400">
                Loading your orders...
              </div>
            ) : orderData.length === 0 ? (
              <div className="mt-10 text-center py-14 bg-[#faf9f6] dark:bg-gray-800 rounded-xl">

                <i className="fa-solid fa-box-open text-4xl text-gray-300 dark:text-gray-500"></i>

                <h3 className="text-gray-800 dark:text-white font-medium mt-4">
                  No orders found
                </h3>

                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                  You haven't placed any orders yet.
                </p>

                <button
                  onClick={() => navigate("/collection")}
                  className="mt-6 bg-[#292820] dark:bg-white text-white dark:text-black px-6 py-3 text-sm rounded-lg hover:bg-black dark:hover:bg-gray-200 transition"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              <div className="mt-8 space-y-5">

                {orderData.map((item, index) => (
                  <div
                    key={`${item.orderId}-${index}`}
                    className="border border-gray-100 dark:border-gray-800 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row gap-5 transition-colors duration-300"
                  >

                    <img
                      src={
                        Array.isArray(item.image)
                          ? item.image[0]
                          : item.image
                      }
                      alt={item.name}
                      className="w-24 h-28 object-cover rounded-lg bg-gray-100 dark:bg-gray-800"
                    />

                    <div className="flex-1">

                      <h3 className="font-semibold text-gray-800 dark:text-white">
                        {item.name}
                      </h3>

                      <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
                        Price: {currency}{item.price}
                      </p>

                      <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-500 dark:text-gray-400">
                        <p>Quantity: {item.quantity}</p>
                        <p>Size: {item.size}</p>
                      </div>

                      <p className="text-xs text-gray-400 dark:text-gray-500 mt-3">
                        Order Date:{" "}
                        {item.date
                          ? new Date(item.date).toLocaleDateString()
                          : "Not available"}
                      </p>

                      <div className="flex flex-wrap items-center gap-3 mt-4">

                        <span
                          className={`text-xs font-medium px-3 py-1 rounded-full ${
                            item.status === "Delivered"
                              ? "bg-green-50 dark:bg-green-950/50 text-green-700 dark:text-green-400"
                              : item.status === "Cancelled"
                              ? "bg-red-50 dark:bg-red-950/50 text-red-600 dark:text-red-400"
                              : "bg-yellow-50 dark:bg-yellow-950/50 text-yellow-700 dark:text-yellow-400"
                          }`}
                        >
                          {item.status || "Order placed"}
                        </span>

                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {item.payment
                            ? "Paid"
                            : item.paymentMethod || "Payment pending"}
                        </span>

                      </div>

                    </div>
                  </div>
                ))}

              </div>
            )}
          </>
        )}

      </div>
    </div>
  </div>
</div>

  );
};

export default Profile;
