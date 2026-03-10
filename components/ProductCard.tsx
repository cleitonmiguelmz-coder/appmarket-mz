"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import FakeCheckoutModal from "./FakeCheckoutModal";

export default function ProductCard({
  slug,
  title,
  category,
  price,
  shortDescription,
  image,
}: any) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <motion.article
        whileHover={{ y: -8 }}
        transition={{ type: "spring", stiffness: 220, damping: 20 }}
        className="group relative overflow-hidden rounded-[32px] border border-neutral-200 bg-white shadow-sm transition hover:shadow-xl"
      >
        {/* glow */}
        <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
          <div className="absolute -top-10 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl" />
        </div>

        {/* image */}
        <div className="relative overflow-hidden bg-neutral-100">
          <img
            src={image}
            alt={title}
            className="h-64 w-full object-cover transition duration-700 group-hover:scale-[1.06]"
          />

          {/* category */}
          <div className="absolute left-4 top-4 rounded-full border border-neutral-200 bg-white/90 px-3 py-1 text-xs font-medium backdrop-blur">
            {category}
          </div>
        </div>

        {/* content */}
        <div className="p-6">

          <div className="flex items-start justify-between gap-4">

            <h3 className="text-xl font-semibold leading-tight">
              {title}
            </h3>

            <span className="shrink-0 rounded-xl bg-black px-3 py-2 text-sm font-medium text-white shadow">
              {price}
            </span>

          </div>

          <p className="mt-4 text-sm leading-6 text-neutral-600">
            {shortDescription}
          </p>

          {/* buttons */}
          <div className="mt-6 grid gap-3">

            <Link
              href={`/products/${slug}`}
              className="rounded-xl border border-neutral-300 px-4 py-3 text-center text-sm font-medium transition hover:bg-neutral-50"
            >
              View Product
            </Link>

            <button
              onClick={() => setOpen(true)}
              className="rounded-xl bg-black px-4 py-3 text-sm font-medium text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-neutral-800"
            >
              Secure Checkout
            </button>

          </div>

        </div>
      </motion.article>

      <FakeCheckoutModal
        open={open}
        onClose={() => setOpen(false)}
        productTitle={title}
        productPrice={price}
      />
    </>
  );
}