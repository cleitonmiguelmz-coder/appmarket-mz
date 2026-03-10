export default function TermsPage() {
  return (
    <main className="relative bg-neutral-50 py-24">

      {/* background glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/3 top-16 h-72 w-72 rounded-full bg-blue-200/40 blur-3xl" />
        <div className="absolute right-1/3 bottom-10 h-72 w-72 rounded-full bg-orange-200/40 blur-3xl" />
      </div>

      <div className="mx-auto max-w-4xl px-6">

        <div className="rounded-[32px] border border-neutral-200 bg-white p-12 shadow-sm">

          <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
            Legal
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight">
            Terms of Purchase
          </h1>

          <p className="mt-6 text-neutral-600 leading-7">
            These terms govern the purchase and use of digital products
            available through AppMarket.mz.
          </p>

          <div className="mt-12 space-y-10">

            <section>
              <h2 className="text-xl font-semibold">
                Digital Products
              </h2>

              <p className="mt-4 text-neutral-600 leading-7">
                All products sold through AppMarket.mz are digital software
                packs delivered electronically. No physical goods are shipped.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold">
                Payments
              </h2>

              <p className="mt-4 text-neutral-600 leading-7">
                Payments are processed through local mobile payment systems
                including M-Pesa and e-Mola. After payment, customers must
                submit proof of payment for verification.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold">
                Delivery
              </h2>

              <p className="mt-4 text-neutral-600 leading-7">
                Once payment is confirmed, delivery instructions and product
                access details will be provided directly through the customer's
                chosen contact method.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold">
                Refund Policy
              </h2>

              <p className="mt-4 text-neutral-600 leading-7">
                Due to the digital nature of the products, purchases are
                generally non-refundable once delivery has been completed.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold">
                Changes to Terms
              </h2>

              <p className="mt-4 text-neutral-600 leading-7">
                AppMarket.mz reserves the right to update these terms
                occasionally to reflect improvements in our services or
                regulatory requirements.
              </p>
            </section>

          </div>

        </div>

      </div>

    </main>
  );
}