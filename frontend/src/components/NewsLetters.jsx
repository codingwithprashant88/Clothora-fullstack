
import { FaArrowRight, FaRegEnvelope } from "react-icons/fa";

function NewsLetters() {
  const onSubmitHandler = (e) => {
    e.preventDefault();
  };

  return (
    <section className="w-full my-16 px-4 sm:px-8 transition-colors duration-300">
      <div className="relative max-w-6xl mx-auto overflow-hidden rounded-2xl bg-[#f3f1ed] dark:bg-gray-900 px-5 py-12 sm:py-16 md:py-20 text-center">

        {/* Decorative background */}
        <div className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-white/40 dark:bg-white/5 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-56 h-56 rounded-full bg-gray-300/40 dark:bg-gray-700/20 blur-3xl" />

        <div className="relative z-10 max-w-2xl mx-auto">

          <span className="inline-block text-[11px] sm:text-xs font-semibold tracking-[3px] uppercase text-gray-500 dark:text-gray-400 mb-4">
            The Clothora Newsletter
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl prata-regular text-gray-900 dark:text-white leading-tight">
            A Little More Style,
            <br />
            Straight to Your Inbox.
          </h2>

          <p className="mt-5 text-sm sm:text-base leading-7 text-gray-600 dark:text-gray-400 max-w-lg mx-auto">
            Get exclusive access to new arrivals, latest trends, styling
            inspiration and special offers. Join the Clothora community.
          </p>

          <form
            onSubmit={onSubmitHandler}
            className="mt-8 flex flex-col sm:flex-row items-stretch gap-3 max-w-xl mx-auto"
          >
            <div className="flex items-center gap-3 flex-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-4 transition-colors">
              <FaRegEnvelope className="text-gray-400 shrink-0" />

              <input
                className="w-full py-4 outline-none bg-transparent text-sm text-gray-900 dark:text-white placeholder:text-gray-400"
                type="email"
                placeholder="Enter your email address"
                aria-label="Email address"
                required
              />
            </div>

            <button
              type="submit"
              className="flex items-center justify-center gap-3 px-7 py-4 rounded-lg bg-black dark:bg-white text-white dark:text-black text-xs font-semibold tracking-widest hover:bg-gray-800 dark:hover:bg-gray-200 transition-all duration-300"
            >
              SUBSCRIBE
              <FaArrowRight />
            </button>
          </form>

          <p className="mt-5 text-xs text-gray-500 dark:text-gray-500">
            By subscribing, you agree to receive updates from Clothora.
          </p>

        </div>
      </div>
    </section>
  );
}

export default NewsLetters;