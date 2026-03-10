"use client";

import { motion } from "framer-motion";

export default function HeroShowcase() {
  return (
    <div className="relative grid grid-cols-2 gap-5">

      {/* background glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">

        <div className="absolute -left-20 top-10 h-60 w-60 rounded-full bg-blue-500/20 blur-3xl" />

        <div className="absolute -right-20 bottom-10 h-60 w-60 rounded-full bg-orange-500/20 blur-3xl" />

      </div>

      {/* main image */}
      <motion.img
        src="/aviator-pack.png"
        alt="Aviator Predictor Pack"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        whileHover={{ scale: 1.03 }}
        className="rounded-[28px] shadow-2xl"
      />

      <div className="flex flex-col gap-5">

        <motion.img
          src="/forex-pack.png"
          alt="Forex Robot Pack"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.6 }}
          whileHover={{ scale: 1.03 }}
          className="rounded-[28px] shadow-2xl"
        />

        <motion.img
          src="/loan-pack.png"
          alt="Loan App Pack"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          whileHover={{ scale: 1.03 }}
          className="rounded-[28px] shadow-2xl"
        />

      </div>

    </div>
  );
}