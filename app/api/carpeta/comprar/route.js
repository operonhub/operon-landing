// Crea la preferencia de Checkout Pro y devuelve el link de pago de Mercado Pago.
import { randomUUID } from "node:crypto";
import { CARPETA, SITE, mpListo } from "@/lib/carpeta";

export const dynamic = "force-dynamic";

export async function POST() {
  if (!mpListo()) return Response.json({ error: "Todavía no está habilitada la compra online." }, { status: 503 });
  const r = await fetch("https://api.mercadopago.com/checkout/preferences", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.MP_ACCESS_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      items: [{ id: CARPETA.id, title: CARPETA.titulo, quantity: 1, currency_id: "ARS", unit_price: CARPETA.precio }],
      external_reference: CARPETA.prefijo + randomUUID(),
      back_urls: { success: `${SITE}/videos/descarga`, pending: `${SITE}/videos/descarga`, failure: `${SITE}/videos?pago=no` },
      auto_return: "approved",
      statement_descriptor: "OPERON",
    }),
  });
  if (!r.ok) return Response.json({ error: "No pudimos iniciar el pago. Probá de nuevo en un rato." }, { status: 502 });
  const pref = await r.json();
  return Response.json({ url: pref.init_point });
}
