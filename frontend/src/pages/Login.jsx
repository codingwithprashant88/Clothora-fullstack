
import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import axios from "axios";
import { toast } from "react-toastify";
import { FaRegUser, FaRegEnvelope, FaLock } from "react-icons/fa";

function Login() {
  const [currentState, setCurrentState] = useState("Login");
  const [loading, setLoading] = useState(false);

  const { token, setToken, navigate, backendUrl } = useContext(ShopContext);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (loading) return;

    try {
      setLoading(true);

      const endpoint =
        currentState === "Sign Up"
          ? "/api/user/signup"
          : "/api/user/login";

      const payload =
        currentState === "Sign Up"
          ? { name, email, password }
          : { email, password };

      const response = await axios.post(backendUrl + endpoint, payload);

      if (response.data.success) {
        const userToken = response.data.token;

        setToken(userToken);
        localStorage.setItem("token", userToken);

        toast.success(response.data.message || "Authentication successful!");
        navigate("/");
      } else {
        toast.error(response.data.message || "Something went wrong.");
      }
    } catch (error) {
      console.error("Authentication error:", error);

      toast.error(
        error.response?.data?.message || "Unable to connect. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      navigate("/");
    }
  }, [token, navigate]);

  const inputClass =
    "w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white placeholder:text-gray-400 outline-none focus:border-black dark:focus:border-white focus:ring-1 focus:ring-black dark:focus:ring-white transition-all text-sm";

  return (
    <section className="min-h-[75vh] flex items-center justify-center px-4 py-12 bg-white dark:bg-gray-950 transition-colors duration-300">

      <div className="w-full max-w-md">

        {/* Heading */}
        <div className="text-center mb-9">
          <p className="text-xs font-semibold tracking-[0.3em] text-gray-400 dark:text-gray-500 mb-3">
            WELCOME TO CLOTHORA
          </p>

          <h1 className="text-3xl sm:text-4xl font-semibold text-gray-900 dark:text-white">
            {currentState === "Login" ? "Welcome Back" : "Create Account"}
          </h1>

          <p className="text-sm text-gray-500 dark:text-gray-400 mt-3">
            {currentState === "Login"
              ? "Sign in to continue your shopping journey."
              : "Join Clothora and discover your personal style."}
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-6 sm:p-8 shadow-lg shadow-gray-100/50 dark:shadow-black/20">

          <form onSubmit={onSubmitHandler} className="flex flex-col gap-5">

            {/* Name */}
            {currentState === "Sign Up" && (
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Full Name
                </label>

                <div className="relative">
                  <FaRegUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className={inputClass}
                    autoComplete="name"
                    required
                  />
                </div>
              </div>
            )}

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Email Address
              </label>

              <div className="relative">
                <FaRegEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className={inputClass}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Password
              </label>

              <div className="relative">
                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className={inputClass}
                  autoComplete={
                    currentState === "Login"
                      ? "current-password"
                      : "new-password"
                  }
                  minLength={currentState === "Sign Up" ? 8 : undefined}
                  required
                />
              </div>
            </div>

            {/* Forgot Password / Switch */}
            <div className="flex items-center justify-between gap-3 text-xs sm:text-sm">

              <button
                type="button"
                onClick={() => toast.info("Password reset is not available yet.")}
                className="text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors"
              >
                Forgot password?
              </button>

              <button
                type="button"
                onClick={() =>
                  setCurrentState(
                    currentState === "Login" ? "Sign Up" : "Login"
                  )
                }
                className="font-semibold text-gray-900 dark:text-white hover:underline underline-offset-4"
              >
                {currentState === "Login"
                  ? "Create Account"
                  : "Login Here"}
              </button>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-3.5 rounded-xl bg-black dark:bg-white text-white dark:text-black font-semibold text-sm tracking-wide hover:bg-gray-800 dark:hover:bg-gray-200 active:scale-[0.98] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading
                ? "Please wait..."
                : currentState === "Login"
                ? "SIGN IN"
                : "CREATE ACCOUNT"}
            </button>
          </form>

          {/* Bottom Text */}
          <p className="text-center text-xs text-gray-400 dark:text-gray-500 mt-7">
            By continuing, you agree to our Terms & Privacy Policy.
          </p>
        </div>

        {/* Footer */}
        <p className="text-center text-xs tracking-widest text-gray-400 dark:text-gray-600 mt-8">
          © CLOTHORA — STYLE YOUR WAY
        </p>
      </div>
    </section>
  );
}

export default Login;
