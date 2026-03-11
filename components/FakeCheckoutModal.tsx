"use client";

import { useState } from "react";

type Props = {
  open: boolean;
  onClose: () => void;
  productTitle: string;
  productPrice: string;
};

function parseAmount(price: string) {
  const num = price.replace(/[^\d]/g, "");
  return Number(num);
}

function cleanPhone(phone: string) {
  let num = phone.replace(/\D/g, "");

  if (num.startsWith("258")) {
    num = num.slice(3);
  }

  return num;
}

export default function FakeCheckoutModal({
  open,
  onClose,
  productTitle,
  productPrice,
}: Props) {
  const [method, setMethod] = useState<"mpesa" | "emola" | null>(null);
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const startPayment = async () => {
    if (!method || !phone) {
      alert("Enter phone number and select payment method");
      return;
    }

    const clean = cleanPhone(phone);

    // validação M-Pesa
    if (method === "mpesa" && !(clean.startsWith("84") || clean.startsWith("85"))) {
      alert("M-Pesa numbers must start with 84 or 85");
      return;
    }

    // validação e-Mola
    if (method === "emola" && !(clean.startsWith("86") || clean.startsWith("87"))) {
      alert("e-Mola numbers must start with 86 or 87");
      return;
    }

    try {
      setLoading(true);

      const amount = parseAmount(productPrice);

      const res = await fetch("/api/payment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          product: productTitle,
          amount,
          phone: clean,
          method,
        }),
      });

      const data = await res.json();

      if (data.success) {
        alert("Payment request sent to your phone. Confirm with your PIN.");
        onClose();
      } else {
        alert(data.error || "Payment failed to start");
      }
    } catch (err) {
      console.error(err);
      alert("Payment error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">

      <div className="w-full max-w-lg rounded-2xl border border-neutral-200 bg-white p-8 shadow-2xl">

        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Secure checkout</h2>

          <button
            onClick={onClose}
            className="text-neutral-500 hover:text-black"
          >
            ✕
          </button>
        </div>

        <div className="mt-6 rounded-xl border border-neutral-200 bg-neutral-50 p-5">

          <p className="text-sm text-neutral-500">Product</p>
          <p className="mt-1 font-semibold">{productTitle}</p>

          <p className="mt-4 text-sm text-neutral-500">Amount</p>
          <p className="mt-1 text-xl font-semibold">{productPrice}</p>

        </div>

        <div className="mt-6">

          <label className="text-sm text-neutral-600">
            Mobile number
          </label>

          <input
            type="tel"
            placeholder="841234567"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-2 w-full rounded-xl border border-neutral-200 px-4 py-3 outline-none focus:border-black"
          />

        </div>

        <div className="mt-6">

          <p className="text-sm font-medium text-neutral-700">
            Payment method
          </p>

          <div className="mt-3 grid grid-cols-2 gap-3">

            <button
              onClick={() => setMethod("mpesa")}
              className={`rounded-xl border px-4 py-3 text-sm ${
                method === "mpesa"
                  ? "border-green-600 bg-green-50 text-green-700"
                  : "border-neutral-200"
              }`}
            >
              M-Pesa
            </button>

            <button
              onClick={() => setMethod("emola")}
              className={`rounded-xl border px-4 py-3 text-sm ${
                method === "emola"
                  ? "border-amber-500 bg-amber-50 text-amber-700"
                  : "border-neutral-200"
              }`}
            >
              e-Mola
            </button>

          </div>

        </div>

        <button
          onClick={startPayment}
          disabled={loading}
          className="mt-8 w-full rounded-xl bg-black py-3 text-white hover:bg-neutral-800"
        >
          {loading ? "Processing..." : "Pay now"}
        </button>

        <p className="mt-4 text-xs text-neutral-500 text-center">
          A payment request will be sent to your phone.
        </p>

      </div>

    </div>
  );
}