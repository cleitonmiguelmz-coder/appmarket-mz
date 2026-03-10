"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handle);
    return () => window.removeEventListener("scroll", handle);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition ${
        scrolled
          ? "bg-white/80 backdrop-blur border-b border-neutral-200"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link href="/" className="text-lg font-semibold tracking-tight">
          AppMarket<span className="text-neutral-500">.mz</span>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm text-neutral-600">

          <Link
            href="/#products"
            className="transition hover:text-black"
          >
            Products
          </Link>

          <Link
            href="/#process"
            className="transition hover:text-black"
          >
            Process
          </Link>

          <Link
            href="/about"
            className="transition hover:text-black"
          >
            About
          </Link>

          <Link
            href="/#faq"
            className="transition hover:text-black"
          >
            FAQ
          </Link>

          <Link
            href="/#contact"
            className="transition hover:text-black"
          >
            Contact
          </Link>

        </nav>

        {/* CTA */}
        <div className="hidden md:block">
          <Link
            href="/#products"
            className="rounded-xl bg-black px-4 py-2 text-sm font-medium text-white transition hover:bg-neutral-800"
          >
            Explore Products
          </Link>
        </div>

      </div>
    </header>
  );
}