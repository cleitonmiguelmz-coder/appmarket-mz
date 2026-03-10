"use client";

import StickyCheckoutBar from "@/components/StickyCheckoutBar";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import FakeCheckoutModal from "@/components/FakeCheckoutModal";
import { getProductBySlug, products } from "@/data/products";

export default function ProductPage() {
  const params = useParams();
  const slug = params.slug as string;

  const product = getProductBySlug(slug);
  const [open, setOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState(86400);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!product) {
    return (
      <div className="mx-auto max-w-5xl px-6 py-24">
        <h1 className="text-3xl font-semibold">Product not found</h1>
        <Link href="/" className="mt-6 inline-block rounded-xl border px-5 py-3">
          Back to home
        </Link>
      </div>
    );
  }

  const hours = String(Math.floor(timeLeft / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((timeLeft % 3600) / 60)).padStart(2, "0");
  const seconds = String(timeLeft % 60).padStart(2, "0");

  return (
    <>
      <main className="mx-auto max-w-7xl px-6 py-24">

        {/* HERO PRODUCT */}
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">

          {/* LEFT */}
          <div>

            <div className="inline-flex rounded-full border border-neutral-300 px-4 py-1 text-sm text-neutral-600">
              {product.category}
            </div>

            <h1 className="mt-6 text-5xl font-semibold tracking-tight sm:text-6xl">
              {product.title}
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-neutral-600">
              {product.fullDescription}
            </p>

            <div className="mt-8 text-3xl font-semibold">
              {product.price}
            </div>

            {/* TIMER */}
            <div className="mt-6 rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
              <p className="text-sm text-neutral-500">
                Limited availability
              </p>

              <div className="mt-2 text-2xl font-semibold tracking-wider">
                {hours}:{minutes}:{seconds}
              </div>
            </div>

            {/* BUTTONS */}
            <div className="mt-8 flex flex-wrap gap-4">

              <button
                onClick={() => setOpen(true)}
                className="rounded-2xl bg-black px-6 py-3 text-sm font-medium text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-neutral-800"
              >
                Secure Checkout
              </button>

              <Link
                href="/#products"
                className="rounded-2xl border border-neutral-300 px-6 py-3 text-sm font-medium transition hover:bg-neutral-50"
              >
                Back to products
              </Link>

            </div>

            {/* FEATURES */}
            <div className="mt-10 grid gap-3">
              {product.features.map((feature) => (
                <div
                  key={feature}
                  className="rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-700"
                >
                  ✓ {feature}
                </div>
              ))}
            </div>

          </div>

          {/* IMAGE */}
          <div className="relative">

            <div className="absolute inset-0 -z-10 blur-3xl opacity-40">
              <div className="h-full w-full rounded-full bg-blue-300"></div>
            </div>

            <div className="rounded-[32px] border border-neutral-200 bg-neutral-50 p-6 shadow-sm">

              <img
                src={product.image}
                alt={product.title}
                className="rounded-2xl w-full object-cover"
              />

            </div>

          </div>

        </div>

        {/* WHAT YOU GET */}
        <section className="mt-28">

          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
              What you get
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Complete digital product structure.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">

            <div className="rounded-2xl border border-neutral-200 bg-white p-6">
              <h3 className="font-semibold">Full product package</h3>
              <p className="mt-3 text-sm text-neutral-600">
                Structured digital product ready to be positioned and sold.
              </p>
            </div>

            <div className="rounded-2xl border border-neutral-200 bg-white p-6">
              <h3 className="font-semibold">Monetization ready</h3>
              <p className="mt-3 text-sm text-neutral-600">
                Built for digital offers, signal services, or software resale.
              </p>
            </div>

            <div className="rounded-2xl border border-neutral-200 bg-white p-6">
              <h3 className="font-semibold">Fast deployment</h3>
              <p className="mt-3 text-sm text-neutral-600">
                Can be launched quickly with branding and positioning.
              </p>
            </div>

          </div>

        </section>

        {/* SOCIAL PROOF */}
        <section className="mt-28">

          <div className="rounded-[28px] border border-neutral-200 bg-neutral-50 p-10 text-center">

            <p className="text-sm uppercase tracking-[0.2em] text-neutral-500">
              Trusted positioning
            </p>

            <h2 className="mt-4 text-3xl font-semibold">
              Products used by digital operators across Africa
            </h2>

            <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm text-neutral-600">

              <span className="rounded-full border px-4 py-2 bg-white">
                Mozambique
              </span>

              <span className="rounded-full border px-4 py-2 bg-white">
                South Africa
              </span>

              <span className="rounded-full border px-4 py-2 bg-white">
                Nigeria
              </span>

              <span className="rounded-full border px-4 py-2 bg-white">
                Angola
              </span>

            </div>

          </div>

        </section>

        {/* PRODUCT COMPARISON */}
        <section className="mt-28">

          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
              Compare packs
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Choose the right product.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">

            {products.map((p) => (
              <div
                key={p.slug}
                className="rounded-[24px] border border-neutral-200 bg-white p-6"
              >
                <h3 className="text-lg font-semibold">
                  {p.title}
                </h3>

                <p className="mt-2 text-sm text-neutral-600">
                  {p.category}
                </p>

                <div className="mt-4 text-xl font-semibold">
                  {p.price}
                </div>

                <Link
                  href={`/products/${p.slug}`}
                  className="mt-5 inline-block rounded-xl border px-4 py-2 text-sm hover:bg-neutral-50"
                >
                  View
                </Link>

              </div>
            ))}

          </div>

        </section>

      </main>

         <StickyCheckoutBar
      title={product.title}
       price={product.price}
      onBuy={() => setOpen(true)}
       />

      <FakeCheckoutModal
        open={open}
        onClose={() => setOpen(false)}
        productTitle={product.title}
        productPrice={product.price}
      />
    </>
  );
}