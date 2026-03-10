"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const messages = [
  "Maputo purchased Forex Robot Pack",
  "Matola purchased Aviator Predictor Pack",
  "Beira purchased Loan App Pack",
  "3 purchases in the last 24 hours",
];

export default function ActivityIndicator() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-6 mt-12">

      <div className="flex justify-center">

        <div className="flex items-center gap-3 rounded-full border border-neutral-200 bg-white px-5 py-2 text-sm text-neutral-700 shadow-sm">

          {/* pulse dot */}
          <span className="relative flex h-3 w-3">

            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75"></span>

            <span className="relative inline-flex h-3 w-3 rounded-full bg-orange-500"></span>

          </span>

          {/* animated text */}
          <div className="min-w-[260px]">

            <AnimatePresence mode="wait">
              <motion.span
                key={messages[index]}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35 }}
                className="font-medium"
              >
                {messages[index]}
              </motion.span>
            </AnimatePresence>

          </div>

        </div>

      </div>

    </div>
  );
}