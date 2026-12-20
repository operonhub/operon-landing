// Aviso de Mercado Pago (webhook, evento «Order»): cuando una orden de la carpeta queda pagada, se anota la venta y se manda
// el mail con el link. No se confía en lo que llega: se vuelve a consultar la orden en Mercado Pago.
import { mpListo, obtenerOrden, estadoOrden, avisarCompra } from "@/lib/carpeta";

export const dynamic = "force-dynamic";

export async function POST(request) {
  if (!mpListo()) return new Response("ok");
  const url = new URL(request.url), cuerpo = await request.json().catch(() => ({}));
  const id = url.searchParams.get("data.id") || cuerpo?.data?.id;
  const tipo = url.searchParams.get("type") || cuerpo?.type;
  if (id && (!tipo || tipo === "order")) { const o = await obtenerOrden(id); if (estadoOrden(o) === "aprobado") await avisarCompra(o); }
  return new Response("ok"); // siempre 200, así Mercado Pago no reintenta sin fin
}
