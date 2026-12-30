import React, { useContext, useState } from "react";
import { assets } from "../assets/index";
import { Link, NavLink } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { ThemeContext } from "../context/ThemeContext";
import { Sun, Moon } from "lucide-react";

function Navbar() {
  const [visible, setVisible] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const { darkMode, toggleTheme } = useContext(ThemeContext);

  const {
    setShowSearch,
    getCartCount,
    navigate,
    setToken,
    token,
    setCartItems,
  } = useContext(ShopContext);

  const onRemoveHandler = () => {
    localStorage.removeItem("token");
    setToken("");
    setCartItems({});
    setProfileOpen(false);
    setVisible(false);
    navigate("/login");
  };

  const navLinks = [
    { name: "HOME", path: "/" },
    { name: "COLLECTION", path: "/collection" },
    { name: "ABOUT", path: "/about" },
    { name: "CONTACT", path: "/contact" },
  ];

  const navClass = ({ isActive }) =>
    `relative py-2 text-[13px] font-semibold tracking-wider transition-colors duration-200
  ${
    isActive
      ? "text-black dark:text-white"
      : "text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white"
  }
  after:absolute after:left-0 after:-bottom-1 after:h-[2px]
  after:bg-black dark:after:bg-white after:transition-all
  ${isActive ? "after:w-full" : "after:w-0 hover:after:w-full"}`;

  return (
    <header
      className={
        darkMode
          ? "sticky top-0 z-40 w-full  backdrop-blur-md "
          : "sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-gray-100"
      }
    >
      <nav className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 h-[82px] flex items-center justify-between">
        {/* LEFT: LOGO */}
        <div className="flex items-center">
          <Link to="/" className="shrink-0">
            <img
              src={assets.Logo}
              alt="Logo"
              className="w-32 sm:w-40 object-contain"
            />
          </Link>
        </div>

        {/* CENTER: DESKTOP NAVIGATION */}
        <ul className="hidden md:flex items-center gap-8 lg:gap-10">
          {navLinks.map((item) => (
            <li key={item.name}>
              <NavLink to={item.path} className={navClass}>
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* RIGHT: ACTION ICONS */}
        <div className="flex items-center gap-4 sm:gap-6">
          {/* SEARCH */}
          <button
            type="button"
            onClick={() => setShowSearch(true)}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            aria-label="Search"
          >
            <img
              src={assets.search}
              alt="Search"
              className="w-[21px] h-[21px] object-contain"
            />
          </button>
          {/* DARK / LIGHT MODE */}
          <button
            type="button"
            onClick={toggleTheme}
            className="w-9 h-9 flex items-center justify-center rounded-full
    bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700
    transition-all duration-300"
            aria-label="Toggle dark mode"
            title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {darkMode ? (
              <span className="text-lg">☀️</span>
            ) : (
              <span className="text-lg">🌙</span>
            )}
          </button>

          {/* PROFILE */}
          <div
            className="relative"
            onMouseEnter={() => setProfileOpen(true)}
            onMouseLeave={() => setProfileOpen(false)}
          >
            {token ? (
              <>
                <button
                  type="button"
                  onClick={() => setProfileOpen((prev) => !prev)}
                  className="flex items-center gap-2 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  aria-label="My account"
                  aria-expanded={profileOpen}
                >
                  <img
                    src={assets.profile}
                    alt="Profile"
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover"
                  />

                  <span className="hidden lg:block text-xs font-semibold text-gray-700 dark:text-gray-200">
                    ACCOUNT
                  </span>
                </button>

                {/* PROFILE DROPDOWN */}
                <div
                  className={`absolute right-0 top-full pt-2 w-64 z-50
      transition-all duration-200
      ${
        profileOpen
          ? "visible opacity-100 translate-y-0"
          : "invisible opacity-0 -translate-y-2"
      }`}
                >
                  <div className="bg-white dark:bg-gray-900 rounded-xl shadow-xl border border-gray-100 dark:border-gray-800 overflow-hidden transition-colors duration-300">
                    {/* Dropdown Header */}
                    <div className="px-5 py-4 bg-gray-50 dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700">
                      <p className="text-sm font-bold text-gray-900 dark:text-white">
                        Welcome Back!
                      </p>

                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        Manage your account and orders
                      </p>
                    </div>

                    {/* Profile Links */}
                    <div className="p-2">
                      <Link
                        to="/profile"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-black dark:hover:text-white transition-colors"
                      >
                        <span className="text-lg">👤</span>
                        <span className="font-medium">My Profile</span>
                      </Link>

                      <Link
                        to="/cart"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-black dark:hover:text-white transition-colors"
                      >
                        <span className="text-lg">📦</span>
                        <span className="font-medium">My Carts</span>
                      </Link>
                    </div>

                    {/* Logout */}
                    <div className="border-t border-gray-100 dark:border-gray-800 p-2">
                      <button
                        onClick={onRemoveHandler}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                      >
                        <span className="text-lg">↪</span>
                        Logout
                      </button>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <Link
                to="/login"
                className="flex items-center gap-2 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <img
                  src={assets.profile}
                  alt="Login"
                  className="w-7 h-7 sm:w-8 sm:h-8 dark:invert"
                />

                <span className="hidden lg:block text-xs font-semibold text-gray-700 dark:text-gray-200">
                  LOGIN
                </span>
              </Link>
            )}
          </div>

          {/* CART */}
          <Link
            to="/cart"
            className="relative p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <img
              src={assets.cart}
              alt="Cart"
              className="w-[23px] h-[23px] object-contain dark:invert transition-all duration-300"
            />

            <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 flex items-center justify-center bg-black dark:bg-white text-white dark:text-black text-[9px] font-bold rounded-full">
              {getCartCount()}
            </span>
          </Link>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setVisible(true)}
            className="md:hidden p-2.5 rounded-full text-gray-800 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300"
            aria-label="Open menu"
          >
            <img
              src={assets.menu}
              alt="Menu"
              className="w-6 h-6 object-contain dark:invert"
            />
          </button>
        </div>
      </nav>

      {/* MOBILE SIDEBAR OVERLAY */}
      <div
        onClick={() => setVisible(false)}
        className={`fixed inset-0 bg-black/50 backdrop-blur-[2px] z-50 transition-all duration-300 md:hidden
  ${visible ? "opacity-100 visible" : "opacity-0 invisible"}`}
      />
      {/* MOBILE SIDEBAR */}
      <aside
        className={`fixed top-0 right-0 h-full w-[82%] max-w-[360px]
  bg-white dark:bg-gray-950
  shadow-2xl z-[60] md:hidden
  transition-transform duration-300 ease-in-out
  ${visible ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* SIDEBAR HEADER */}
        <div className="flex items-center justify-between px-6 py-6 border-b border-gray-100 dark:border-gray-800">
          <Link to="/" onClick={() => setVisible(false)}>
            <img
              src={assets.Logo}
              alt="Clothora Logo"
              className="w-32 object-contain dark:invert"
            />
          </Link>

          <button
            onClick={() => setVisible(false)}
            className="w-9 h-9 flex items-center justify-center rounded-full
      bg-gray-100 dark:bg-gray-800
      hover:bg-gray-200 dark:hover:bg-gray-700
      text-gray-700 dark:text-white text-2xl
      transition-colors"
            aria-label="Close menu"
          >
            ×
          </button>
        </div>

        {/* SIDEBAR NAVIGATION */}
        <div className="px-5 py-7">
          <p className="text-[10px] tracking-[3px] font-bold text-gray-400 dark:text-gray-500 mb-5 px-3">
            EXPLORE CLOTHORA
          </p>

          <div className="flex flex-col gap-2">
            {navLinks.map((item, index) => (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setVisible(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between px-4 py-4 rounded-xl text-sm font-semibold tracking-wide transition-all
                  ${
                    isActive
                      ? "bg-black text-white"
                      : "text-gray-600 hover:bg-gray-50 hover:text-black"
                  }`
                }
              >
                {item.name}
                <span className="text-xs opacity-60">0{index + 1}</span>
              </NavLink>
            ))}
          </div>
        </div>

        {/* SIDEBAR FOOTER */}
        <div className="absolute bottom-0 left-0 w-full border-t border-gray-100 p-6">
          {token ? (
            <div className="flex flex-col gap-3">
              <Link
                to="/orders"
                onClick={() => setVisible(false)}
                className="flex items-center gap-3 text-sm font-medium text-gray-600 hover:text-black"
              >
                📦 My Orders
              </Link>

              <Link
                to="/profile"
                onClick={() => setVisible(false)}
                className="flex items-center gap-3 text-sm font-medium text-gray-600 hover:text-black"
              >
                👤 My Profile
              </Link>

              <button
                onClick={onRemoveHandler}
                className="w-full mt-2 py-3 rounded-lg bg-red-50 text-red-500 font-semibold text-sm hover:bg-red-100 transition-colors"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              onClick={() => setVisible(false)}
              className="block w-full text-center py-3 bg-black text-white rounded-lg text-sm font-semibold hover:bg-gray-800 transition-colors"
            >
              Login / Register
            </Link>
          )}
        </div>
      </aside>
    </header>
  );
}

export default Navbar;
