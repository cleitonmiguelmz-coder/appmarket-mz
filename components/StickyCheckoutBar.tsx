"use client";

import { useEffect, useState } from "react";

type Props = {
  title: string;
  price: string;
  onBuy: () => void;
};

export default function StickyCheckoutBar({ title, price, onBuy }: Props) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-neutral-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        <div>
          <p className="text-sm text-neutral-500">{title}</p>
          <p className="text-lg font-semibold">{price}</p>
        </div>

        <button
          onClick={onBuy}
          className="rounded-2xl bg-black px-6 py-3 text-sm font-medium text-white shadow-lg hover:opacity-90"
        >
          Secure Checkout
        </button>

      </div>
    </div>
  );
}