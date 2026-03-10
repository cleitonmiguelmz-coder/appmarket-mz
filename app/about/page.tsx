export default function AboutPage() {
  return (
    <main className="bg-white text-neutral-900 overflow-hidden">

      {/* HERO */}
      <section className="relative border-b border-neutral-200">

        {/* background */}
        <div className="absolute inset-0 pointer-events-none">

          <div className="absolute -top-40 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-blue-500/15 blur-3xl" />
          <div className="absolute bottom-[-120px] right-[-120px] h-[320px] w-[320px] rounded-full bg-orange-500/15 blur-3xl" />

          <div
            className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage:
                "linear-gradient(to right, black 1px, transparent 1px), linear-gradient(to bottom, black 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />

        </div>

        <div className="relative mx-auto max-w-6xl px-6 py-32">

          <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
            About AppMarket
          </p>

          <h1 className="mt-6 max-w-4xl text-5xl font-semibold tracking-tight sm:text-6xl">
            A marketplace for serious digital operators.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-600">
            AppMarket.mz focuses on ready-to-launch software packs designed
            for entrepreneurs building digital income streams.
          </p>

        </div>

      </section>

      {/* STORY */}
      <section className="mx-auto max-w-6xl px-6 py-24">

        <div className="grid gap-16 md:grid-cols-2">

          <div>

            <h2 className="text-3xl font-semibold">
              Why AppMarket exists
            </h2>

            <p className="mt-6 text-neutral-600 leading-7">
              Many entrepreneurs want to start digital businesses but lack
              access to structured products that can be positioned,
              branded, and monetized quickly.
            </p>

            <p className="mt-4 text-neutral-600 leading-7">
              AppMarket was created to simplify access to monetizable
              digital tools and software systems that can be deployed
              rapidly.
            </p>

          </div>

          <div className="rounded-[32px] border border-neutral-200 bg-neutral-50 p-10 shadow-sm">

            <p className="text-sm text-neutral-500">
              Focus
            </p>

            <p className="mt-3 text-xl font-semibold">
              Premium digital product positioning
            </p>

            <p className="mt-4 text-neutral-600">
              Each product is structured to look like a serious
              commercial offer, not just a random software file.
            </p>

          </div>

        </div>

      </section>

      {/* MISSION + VISION */}
      <section className="border-y border-neutral-200 bg-neutral-50">

        <div className="mx-auto max-w-6xl px-6 py-24 grid gap-10 md:grid-cols-2">

          <div className="rounded-[32px] border border-neutral-200 bg-white p-10 shadow-sm transition hover:-translate-y-1 hover:shadow-md">

            <h2 className="text-xl font-semibold">
              Mission
            </h2>

            <p className="mt-4 text-neutral-600">
              To make monetizable digital products accessible for
              entrepreneurs across emerging markets.
            </p>

          </div>

          <div className="rounded-[32px] border border-neutral-200 bg-white p-10 shadow-sm transition hover:-translate-y-1 hover:shadow-md">

            <h2 className="text-xl font-semibold">
              Vision
            </h2>

            <p className="mt-4 text-neutral-600">
              To become a trusted distribution layer for software tools,
              automation systems, and digital infrastructure.
            </p>

          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 py-28">

        <div className="rounded-[40px] border border-neutral-200 bg-neutral-50 p-16 text-center shadow-sm">

          <h2 className="text-4xl font-semibold">
            Explore our digital products
          </h2>

          <p className="mt-4 text-neutral-600">
            Discover ready-to-launch software packs designed for serious
            digital businesses.
          </p>

          <a
            href="/#products"
            className="mt-8 inline-block rounded-2xl bg-black px-6 py-3 text-sm font-medium text-white shadow-lg transition hover:bg-neutral-800"
          >
            View Products
          </a>

        </div>

      </section>

    </main>
  );
}