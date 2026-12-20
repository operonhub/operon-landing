// Crea la orden de Checkout Pro (API de Órdenes) y devuelve el link de pago de Mercado Pago.
import { randomUUID } from "node:crypto";
import { CARPETA, mpListo, crearOrden } from "@/lib/carpeta";

export const dynamic = "force-dynamic";

export async function POST(request) {
  if (!mpListo()) return Response.json({ error: "Todavía no está habilitada la compra online." }, { status: 503 });
  const { email, novedades } = await request.json().catch(() => ({}));
  if (!/^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,}$/.test(String(email || "").trim())) return Response.json({ error: "Revisá el email." }, { status: 400 });
  const url = await crearOrden(String(email).trim().toLowerCase(), CARPETA.prefijo + (novedades ? "n-" : "x-") + randomUUID(), randomUUID());
  if (!url) return Response.json({ error: "No pudimos iniciar el pago. Probá de nuevo en un rato." }, { status: 502 });
  return Response.json({ url });
}
