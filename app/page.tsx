import Header from "../components/Header";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import HeroShowcase from "../components/HeroShowcase";
import { products } from "../data/products";
import ActivityIndicator from "../components/ActivityIndicator";
export default function HomePage() {
  return (
    <>
      <Header />

      <main className="min-h-screen overflow-x-hidden bg-white text-neutral-950">
        {/* HERO */}
        <section className="relative border-b border-neutral-200 bg-white">
          <ActivityIndicator />
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute left-[-120px] top-[-120px] h-[320px] w-[320px] rounded-full bg-orange-500/10 blur-3xl" />
            <div className="absolute right-[-100px] top-[80px] h-[260px] w-[260px] rounded-full bg-blue-500/10 blur-3xl" />
            <div className="absolute bottom-[-120px] left-1/2 h-[260px] w-[260px] -translate-x-1/2 rounded-full bg-neutral-400/10 blur-3xl" />
            <div
              className="absolute inset-0 opacity-[0.035]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, black 1px, transparent 1px), linear-gradient(to bottom, black 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
            />
          </div>

          <div className="relative mx-auto grid max-w-7xl gap-14 px-6 py-20 lg:grid-cols-2 lg:items-center lg:py-28">
            <div className="max-w-2xl">
              <div className="inline-flex items-center rounded-full border border-neutral-300 bg-white/80 px-4 py-1.5 text-sm text-neutral-700 shadow-sm backdrop-blur">
                Digital products ready for launch
              </div>

              <h1 className="mt-6 max-w-3xl text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
                Premium app packs for serious digital businesses.
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-neutral-600">
                AppMarket.mz offers ready-to-sell digital products with a
                premium presentation, direct sales flow, and local payment
                support via M-Pesa and e-Mola.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#products"
                  className="rounded-2xl bg-black px-6 py-3 text-sm font-medium text-white shadow-lg shadow-black/10 transition hover:-translate-y-0.5 hover:bg-neutral-800"
                >
                  Explore Products
                </a>

                <a
                  href="#contact"
                  className="rounded-2xl border border-neutral-300 bg-white px-6 py-3 text-sm font-medium transition hover:-translate-y-0.5 hover:border-neutral-400 hover:bg-neutral-50"
                >
                  Contact Sales
                </a>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-3">
                <div className="rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700">
                  3 purchases in the last 24h
                </div>
                <div className="rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm text-neutral-600">
                  Secure local payment flow
                </div>
              </div>

              <div className="mt-12 grid grid-cols-3 gap-6 border-t border-neutral-200 pt-8 text-sm">
                <div>
                  <p className="text-2xl font-semibold">3</p>
                  <p className="text-neutral-500">Premium products</p>
                </div>

                <div>
                  <p className="text-2xl font-semibold">2</p>
                  <p className="text-neutral-500">Local payment methods</p>
                </div>

                <div>
                  <p className="text-2xl font-semibold">Fast</p>
                  <p className="text-neutral-500">Direct delivery flow</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 -z-10 rounded-[40px] bg-gradient-to-br from-orange-500/10 via-transparent to-blue-500/10 blur-2xl" />
              <div className="rounded-[32px] border border-neutral-200 bg-white/80 p-3 shadow-[0_20px_80px_rgba(0,0,0,0.08)] backdrop-blur-sm">
                <HeroShowcase />
              </div>
            </div>
          </div>
        </section>

        {/* TRUST BAR */}
        <section className="border-b border-neutral-200 bg-neutral-50/80">
          <div className="mx-auto max-w-7xl px-6 py-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
                Trusted positioning
              </p>

              <div className="flex flex-wrap gap-3 text-sm text-neutral-600">
                <span className="rounded-full border border-neutral-200 bg-white px-4 py-2">
                  Used by digital entrepreneurs
                </span>
                <span className="rounded-full border border-neutral-200 bg-white px-4 py-2">
                  Built for premium offers
                </span>
                <span className="rounded-full border border-neutral-200 bg-white px-4 py-2">
                  Local payments supported
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* PRODUCTS */}
        <section id="products" className="mx-auto max-w-7xl px-6 py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
              Products
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
              Ready-to-sell digital products.
            </h2>

            <p className="mt-4 text-lg text-neutral-600">
              Each product has its own page, stronger presentation, and a clean
              purchase path designed to reduce friction.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {products.map((product) => (
              <div
                key={product.slug}
                className="transition duration-300 hover:-translate-y-1"
              >
                <ProductCard {...product} />
              </div>
            ))}
          </div>
        </section>
          {/* SOCIAL PROOF */}
<section className="border-b border-neutral-200 bg-neutral-50">
  <div className="mx-auto max-w-7xl px-6 py-14">

    <div className="text-center">

      <p className="text-sm font-medium uppercase tracking-[0.25em] text-neutral-500">
        Trusted positioning
      </p>

      <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
        Trusted by digital operators across Africa
      </h2>

      <p className="mx-auto mt-4 max-w-xl text-neutral-600">
        AppMarket products are positioned for entrepreneurs building
        scalable digital offers across emerging markets.
      </p>

    </div>

    {/* region badges */}
    <div className="mt-10 flex flex-wrap items-center justify-center gap-3">

      {[
        "Mozambique",
        "Angola",
        "South Africa",
        "Nigeria",
        "Kenya",
      ].map((region) => (
        <span
          key={region}
          className="rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm text-neutral-600 shadow-sm"
        >
          {region}
        </span>
      ))}

    </div>

    {/* trust metrics */}
    <div className="mt-12 grid gap-6 sm:grid-cols-3">

      <div className="rounded-[24px] border border-neutral-200 bg-white p-6 text-center shadow-sm">
        <p className="text-3xl font-semibold">3</p>
        <p className="mt-2 text-sm text-neutral-500">
          Premium software packs
        </p>
      </div>

      <div className="rounded-[24px] border border-neutral-200 bg-white p-6 text-center shadow-sm">
        <p className="text-3xl font-semibold">2</p>
        <p className="mt-2 text-sm text-neutral-500">
          Local payment methods
        </p>
      </div>

      <div className="rounded-[24px] border border-neutral-200 bg-white p-6 text-center shadow-sm">
        <p className="text-3xl font-semibold">Fast</p>
        <p className="mt-2 text-sm text-neutral-500">
          Direct delivery process
        </p>
      </div>

    </div>

  </div>
</section>
        {/* VALUE SECTION */}
        <section className="border-y border-neutral-200 bg-neutral-50">
          <div className="mx-auto max-w-7xl px-6 py-24">
            <div className="max-w-2xl">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
                What you get
              </p>

              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
                Everything needed to launch fast.
              </h2>

              <p className="mt-4 text-lg text-neutral-600">
                The structure is designed to help you present, sell, and deliver
                digital products with more confidence.
              </p>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              <div className="rounded-[28px] border border-neutral-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-black text-sm font-semibold text-white">
                  01
                </div>
                <h3 className="text-lg font-semibold">Product structure</h3>
                <p className="mt-3 text-sm leading-6 text-neutral-600">
                  Professionally positioned digital products ready for
                  presentation, promotion, and premium offer packaging.
                </p>
              </div>

              <div className="rounded-[28px] border border-neutral-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-black text-sm font-semibold text-white">
                  02
                </div>
                <h3 className="text-lg font-semibold">Simple sales flow</h3>
                <p className="mt-3 text-sm leading-6 text-neutral-600">
                  Clear product discovery, focused product pages, and local
                  payment handling designed to reduce drop-off.
                </p>
              </div>

              <div className="rounded-[28px] border border-neutral-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-black text-sm font-semibold text-white">
                  03
                </div>
                <h3 className="text-lg font-semibold">Customization potential</h3>
                <p className="mt-3 text-sm leading-6 text-neutral-600">
                  Suitable for branding, adaptation, packaging, and positioning
                  into stronger digital offers for local and regional markets.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SOCIAL PROOF */}
        <section className="mx-auto max-w-7xl px-6 py-24">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
                Social proof
              </p>

              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
                Positioned for operators building digital income streams.
              </h2>

              <p className="mt-5 max-w-2xl text-lg leading-8 text-neutral-600">
                AppMarket.mz is built to present software packs like premium
                digital offers, with a clear path from discovery to payment and
                sales confirmation.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[28px] border border-neutral-200 bg-white p-6 shadow-sm">
                <p className="text-sm text-neutral-500">Used for</p>
                <p className="mt-2 text-xl font-semibold">Premium resale</p>
              </div>

              <div className="rounded-[28px] border border-neutral-200 bg-white p-6 shadow-sm">
                <p className="text-sm text-neutral-500">Payments</p>
                <p className="mt-2 text-xl font-semibold">M-Pesa + e-Mola</p>
              </div>

              <div className="rounded-[28px] border border-neutral-200 bg-white p-6 shadow-sm">
                <p className="text-sm text-neutral-500">Positioning</p>
                <p className="mt-2 text-xl font-semibold">Software marketplace</p>
              </div>

              <div className="rounded-[28px] border border-neutral-200 bg-white p-6 shadow-sm">
                <p className="text-sm text-neutral-500">Delivery</p>
                <p className="mt-2 text-xl font-semibold">Direct sales flow</p>
              </div>
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section id="process" className="border-y border-neutral-200 bg-neutral-50">
          <div className="mx-auto max-w-7xl px-6 py-24">
            <div className="max-w-2xl">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
                Process
              </p>

              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
                A simple buying flow.
              </h2>

              <p className="mt-4 text-lg text-neutral-600">
                Straight to the point, easy to understand, and optimized for
                faster decision-making.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                "Choose a product",
                "Review the offer",
                "Pay with M-Pesa or e-Mola",
                "Send proof and receive delivery details",
              ].map((step, index) => (
                <div
                  key={step}
                  className="rounded-[28px] border border-neutral-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-black text-sm font-semibold text-white">
                    0{index + 1}
                  </div>

                  <p className="mt-5 text-sm leading-6 text-neutral-600">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* AVAILABILITY + FAQ */}
        <section id="faq" className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-24">
            <div className="rounded-[32px] border border-neutral-200 bg-neutral-50 p-8 md:p-10">
              <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
                <div>
                  <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
                    Availability
                  </p>

                  <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                    Limited product availability
                  </h2>

                  <p className="mt-4 max-w-lg text-neutral-600">
                    We only work with a limited number of buyers at a time to
                    keep delivery and support more organized.
                  </p>

                  <div className="mt-8 inline-flex rounded-[28px] border border-neutral-200 bg-white px-8 py-6 shadow-sm">
                    <div>
                      <p className="text-sm text-neutral-500">Currently</p>
                      <p className="mt-2 text-4xl font-semibold">3 Packs Available</p>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
                    FAQ
                  </p>

                  <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                    Common questions.
                  </h2>

                  <div className="mt-8 grid gap-4">
                    {[
                      {
                        q: "Can these products be customized?",
                        a: "Yes. Branding, naming, and certain structural changes can be discussed depending on the product and scope.",
                      },
                      {
                        q: "How do payments work?",
                        a: "Payments are handled through M-Pesa or e-Mola, followed by proof submission and sales confirmation.",
                      },
                      {
                        q: "How is delivery handled?",
                        a: "After payment confirmation, delivery details are shared directly through the contact channel used for the purchase.",
                      },
                    ].map((item) => (
                      <div
                        key={item.q}
                        className="rounded-[24px] border border-neutral-200 bg-white p-6 shadow-sm"
                      >
                        <h3 className="text-lg font-semibold">{item.q}</h3>
                        <p className="mt-3 text-sm leading-6 text-neutral-600">
                          {item.a}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="border-t border-neutral-200 bg-white">
          <div className="mx-auto max-w-7xl px-6 py-24">
            <div className="relative overflow-hidden rounded-[32px] border border-neutral-200 bg-neutral-50 p-8 md:p-10">
              <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-orange-500/10 blur-3xl" />
              <div className="absolute bottom-0 left-0 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl" />

              <div className="relative">
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
                  Contact
                </p>

                <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                  Talk to sales.
                </h2>

                <p className="mt-4 max-w-xl text-lg text-neutral-600">
                  For purchase, negotiation, support, or customization, contact
                  AppMarket.mz directly.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <a
                    href="https://wa.me/258879093427"
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-[24px] border border-neutral-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                  >
                    <p className="text-sm text-neutral-500">WhatsApp</p>
                    <p className="mt-2 text-lg font-semibold">
                      +258 87 909 3427
                    </p>
                  </a>

                  <a
                    href="mailto:sales@appmarket.mz"
                    className="rounded-[24px] border border-neutral-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                  >
                    <p className="text-sm text-neutral-500">Email</p>
                    <p className="mt-2 text-lg font-semibold">
                      sales@appmarket.mz
                    </p>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}