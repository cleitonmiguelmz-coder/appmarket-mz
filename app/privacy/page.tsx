export default function PrivacyPage() {
  return (
    <main className="relative bg-neutral-50 py-24">

      {/* subtle background glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/3 top-20 h-72 w-72 rounded-full bg-blue-200/40 blur-3xl" />
        <div className="absolute right-1/3 bottom-10 h-72 w-72 rounded-full bg-orange-200/40 blur-3xl" />
      </div>

      <div className="mx-auto max-w-4xl px-6">

        <div className="rounded-[32px] border border-neutral-200 bg-white p-12 shadow-sm">

          <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
            Legal
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight">
            Privacy Policy
          </h1>

          <p className="mt-6 text-neutral-600 leading-7">
            This policy explains how AppMarket.mz collects, uses, and protects
            customer information when interacting with our services and
            purchasing digital products.
          </p>

          <div className="mt-12 space-y-10">

            <section>
              <h2 className="text-xl font-semibold">
                Information We Collect
              </h2>

              <p className="mt-4 text-neutral-600 leading-7">
                When customers contact us or complete a purchase, we may collect
                basic information such as name, email address, phone number, and
                payment confirmation details required for order verification and
                product delivery.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold">
                How We Use Information
              </h2>

              <p className="mt-4 text-neutral-600 leading-7">
                Collected information is used exclusively to process purchases,
                verify payments, communicate with customers, and deliver access
                to purchased digital products.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold">
                Data Protection
              </h2>

              <p className="mt-4 text-neutral-600 leading-7">
                AppMarket.mz does not sell, rent, or distribute customer
                information to third parties. Data is handled only for internal
                service operations and customer support.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold">
                Policy Updates
              </h2>

              <p className="mt-4 text-neutral-600 leading-7">
                This privacy policy may be updated periodically to reflect
                improvements in our services or changes in applicable
                regulations.
              </p>
            </section>

          </div>

        </div>

      </div>

    </main>
  );
}