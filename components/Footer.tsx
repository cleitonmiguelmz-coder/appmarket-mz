import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white">

      <div className="mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-12 md:grid-cols-4">

          {/* Brand */}
          <div>
            <h3 className="text-lg font-semibold tracking-tight">
              AppMarket<span className="text-neutral-400">.mz</span>
            </h3>

            <p className="mt-4 max-w-xs text-sm text-neutral-600 leading-6">
              Marketplace for premium ready-to-sell digital software packs
              designed for entrepreneurs building online businesses.
            </p>

            <p className="mt-4 text-xs text-neutral-500">
              Digital products built for modern operators.
            </p>
          </div>

          {/* Products */}
          <div>
            <p className="text-sm font-semibold text-neutral-900">
              Products
            </p>

            <ul className="mt-4 space-y-3 text-sm text-neutral-600">

              <li>
                <Link
                  href="/products/aviator-predictor-pack"
                  className="hover:text-black transition"
                >
                  Aviator Predictor Pack
                </Link>
              </li>

              <li>
                <Link
                  href="/products/forex-robot-pack"
                  className="hover:text-black transition"
                >
                  Forex Robot Pack
                </Link>
              </li>

              <li>
                <Link
                  href="/products/loan-app-pack"
                  className="hover:text-black transition"
                >
                  Loan App Pack
                </Link>
              </li>

            </ul>
          </div>

          {/* Company */}
          <div>
            <p className="text-sm font-semibold text-neutral-900">
              Company
            </p>

            <ul className="mt-4 space-y-3 text-sm text-neutral-600">

              <li>
                <Link href="/about" className="hover:text-black transition">
                  About
                </Link>
              </li>

              <li>
                <Link href="/#process" className="hover:text-black transition">
                  Buying Process
                </Link>
              </li>

              <li>
                <Link href="/#faq" className="hover:text-black transition">
                  FAQ
                </Link>
              </li>

              <li>
                <Link href="/terms" className="hover:text-black transition">
                  Terms
                </Link>
              </li>

              <li>
                <Link href="/privacy" className="hover:text-black transition">
                  Privacy
                </Link>
              </li>

            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-sm font-semibold text-neutral-900">
              Contact
            </p>

            <ul className="mt-4 space-y-3 text-sm text-neutral-600">

              <li>
                WhatsApp
                <br />
                <a
                  href="https://wa.me/258879093427"
                  target="_blank"
                  className="font-medium text-neutral-800 hover:text-black"
                >
                  +258 87 909 3427
                </a>
              </li>

              <li>
                Email
                <br />
                <a
                  href="mailto:sales@appmarket.mz"
                  className="font-medium text-neutral-800 hover:text-black"
                >
                  sales@appmarket.mz
                </a>
              </li>

            </ul>
          </div>

        </div>

        {/* bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-neutral-200 pt-6 text-sm text-neutral-500 md:flex-row">

          <p>
            © {new Date().getFullYear()} AppMarket.mz — All rights reserved
          </p>

          <div className="flex gap-6">

            <Link href="/terms" className="hover:text-black">
              Terms
            </Link>

            <Link href="/privacy" className="hover:text-black">
              Privacy
            </Link>

          </div>

        </div>

      </div>

    </footer>
  );
}