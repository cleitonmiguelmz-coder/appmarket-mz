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

    // limpar telefone
    let msisdn = phone.replace(/\D/g, "");

    // remover prefixo 258 se existir
    if (msisdn.startsWith("258")) {
      msisdn = msisdn.slice(3);
    }

    // escolher endpoint
    const endpoint =
      method === "emola"
        ? `https://my.debito.co.mz/api/v1/wallets/${walletId}/c2b/emola`
        : `https://my.debito.co.mz/api/v1/wallets/${walletId}/c2b/mpesa`;

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        msisdn,
        amount: Number(amount),
        reference_description: product,
        internal_notes: "AppMarket purchase",
      }),
    });

    const text = await response.text();
    console.log("Debito raw response:", text);

    let data;

    try {
      data = JSON.parse(text);
    } catch {
      return NextResponse.json(
        { success: false, error: "Invalid response from Debito", raw: text },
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
      transaction: data,
    });

  } catch (error) {
    console.error("Payment error:", error);

    return NextResponse.json(
      { success: false, error: "Internal payment error" },
      { status: 500 }
    );
  }
}