import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {

    const body = await req.json();

    const transaction = body.transaction_id;
    const status = body.status;
    const amount = body.amount;
    const product = body.description;

    console.log("Webhook recebido:", body);

    if (!transaction) {
      return NextResponse.json(
        { error: "Missing transaction id" },
        { status: 400 }
      );
    }

    // pagamento confirmado
    if (status === "paid" || status === "success") {

      console.log("Pagamento confirmado:", transaction);

      /*
      Aqui você pode:

      1. Salvar pagamento no banco
      2. Liberar download
      3. Enviar email ao cliente
      4. Registrar produto comprado
      */

    }

    // pagamento falhou
    if (status === "failed") {

      console.log("Pagamento falhou:", transaction);

    }

    // pagamento pendente
    if (status === "pending") {

      console.log("Pagamento pendente:", transaction);

    }

    return NextResponse.json({ received: true });

  } catch (error) {

    console.error("Webhook error:", error);

    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 500 }
    );

  }
}