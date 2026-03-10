import Link from "next/link";

export default function PaymentSuccessPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-24 text-center">

      <h1 className="text-4xl font-semibold">
        Payment Submitted
      </h1>

      <p className="mt-6 text-neutral-600 leading-7">
        Thank you for your purchase. Our team will review the payment
        confirmation and contact you shortly with the delivery details.
      </p>

      <p className="mt-4 text-neutral-600">
        Delivery instructions are typically sent via WhatsApp or email.
      </p>

      <Link
        href="/"
        className="mt-10 inline-block rounded-xl bg-black px-6 py-3 text-sm text-white"
      >
        Back to Home
      </Link>

    </main>
  );
}