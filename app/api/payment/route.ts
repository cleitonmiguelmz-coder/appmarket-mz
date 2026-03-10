import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { amount, product, phone, method } = await req.json();

    const walletId = process.env.DEBITO_WALLET_ID;
    const apiKey = process.env.DEBITO_API_KEY;

    if (!walletId || !apiKey) {
      return NextResponse.json(
        { success: false, error: "Missing Debito credentials" },
        { status: 500 }
      );
    }

    const msisdn = phone.replace("+258", "");

    // escolher endpoint conforme método
    const endpoint =
      method === "emola"
        ? `https://my.debito.co.mz/api/v1/wallets/${walletId}/c2b/emola`
        : `https://my.debito.co.mz/api/v1/wallets/${walletId}/c2b/mpesa`;

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
        Accept: "application/json",
      },
      body: JSON.stringify({
        msisdn: msisdn,
        amount: Number(amount),
        reference_description: product,
        internal_notes: "AppMarket purchase",
      }),
    });

    const raw = await response.text();
    console.log("Debito response:", raw);

    let data;

    try {
      data = JSON.parse(raw);
    } catch {
      return NextResponse.json(
        { success: false, error: "Debito returned HTML", raw },
        { status: 500 }
      );
    }

    if (!response.ok) {
      return NextResponse.json(
        { success: false, error: "Gateway error", details: data },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("Payment error:", error);

    return NextResponse.json(
      { success: false, error: "Payment failed" },
      { status: 500 }
    );
  }
}