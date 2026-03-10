"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("appmarket_cookies");
    if (!accepted) {
      const timer = setTimeout(() => setVisible(true), 800);
      return () => clearTimeout(timer);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem("appmarket_cookies", "true");
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="fixed bottom-6 left-1/2 z-50 w-[94%] max-w-3xl -translate-x-1/2"
        >
          <div className="flex flex-col gap-5 rounded-2xl border border-neutral-200 bg-white/90 p-6 shadow-[0_30px_80px_rgba(0,0,0,0.08)] backdrop-blur-md md:flex-row md:items-center md:justify-between">

            {/* text */}
            <div className="max-w-lg">

              <p className="text-sm font-semibold text-neutral-900">
                Cookies & Privacy
              </p>

              <p className="mt-1 text-sm leading-relaxed text-neutral-600">
                AppMarket.mz uses cookies to improve performance and provide a
                better browsing experience. By continuing to use this site you
                agree to our cookie policy.
              </p>

            </div>

            {/* actions */}
            <div className="flex items-center gap-4">

              <Link
                href="/privacy"
                className="text-sm text-neutral-500 transition hover:text-black"
              >
                Privacy
              </Link>

              <button
                onClick={acceptCookies}
                className="rounded-lg bg-black px-5 py-2 text-sm font-medium text-white transition hover:bg-neutral-800"
              >
                Accept
              </button>

            </div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
