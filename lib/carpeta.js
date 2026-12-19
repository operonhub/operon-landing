// La «carpeta» que se vende en /videos: OPERONSTUDIO + el tutorial, en un zip guardado en Vercel Blob (privado).
// Se cobra con Mercado Pago, Checkout Pro con la API de Órdenes (POST /v1/orders). Variables de entorno (las carga
// Tomi en Vercel, nunca en el código):
//   MP_ACCESS_TOKEN        Access Token de producción de la app de Mercado Pago
//   BLOB_READ_WRITE_TOKEN  lo crea Vercel al conectar el Blob store privado al proyecto
export const CARPETA = {
  titulo: "Carpeta OPERONSTUDIO + tutorial",
  precio: 300000, // ARS. Si cambia, cambiar también CURSO.precio en app/videos/page.jsx
  archivo: "OPERONSTUDIO.zip", // nombre del blob privado
  prefijo: "operonstudio-", // external_reference de cada compra (máx. 64: letras, números, - y _)
};
export const SITE = "https://operonhub.com";
export const mpListo = () => Boolean(process.env.MP_ACCESS_TOKEN);
const MP = "https://api.mercadopago.com";
const auth = () => ({ Authorization: `Bearer ${process.env.MP_ACCESS_TOKEN}` });

/** Crea la orden de Checkout Pro y devuelve el link de pago (checkout_url). */
export async function crearOrden(email, ref, idempotencia) {
  const monto = CARPETA.precio.toFixed(2);
  const r = await fetch(`${MP}/v1/orders`, {
    method: "POST",
    headers: { ...auth(), "Content-Type": "application/json", "X-Idempotency-Key": idempotencia },
    body: JSON.stringify({
      type: "online",
      processing_mode: "manual",
      total_amount: monto,
      external_reference: ref,
      description: CARPETA.titulo,
      payer: { email },
      items: [{ title: CARPETA.titulo, quantity: 1, unit_price: monto }],
      expiration_time: "P1D",
      config: {
        statement_descriptor: "OPERON",
        online: { success_url: `${SITE}/videos/descarga`, pending_url: `${SITE}/videos/descarga`, failure_url: `${SITE}/videos?pago=no`, auto_return: "approved" },
      },
    }),
  });
  if (!r.ok) { console.error("MP crear orden", r.status, await r.text()); return null; }
  return (await r.json()).checkout_url || null;
}

/** Consulta la orden en Mercado Pago y dice si es una compra pagada de la carpeta. No confía en los parámetros del link. */
export async function verificarOrden(orderId, ref) {
  if (!/^[A-Za-z0-9_-]{6,64}$/.test(String(orderId || "")) || !String(ref || "").startsWith(CARPETA.prefijo)) return { ok: false, estado: "invalido" };
  const r = await fetch(`${MP}/v1/orders/${orderId}`, { headers: auth(), cache: "no-store" });
  if (!r.ok) return { ok: false, estado: "invalido" };
  const o = await r.json();
  if (o.external_reference !== ref || o.currency !== "ARS" || Number(o.total_amount) < CARPETA.precio) return { ok: false, estado: "invalido" };
  const acreditado = (o.transactions?.payments || []).some((p) => p.status === "processed" && p.status_detail === "accredited");
  if (o.status === "processed" && acreditado && Number(o.total_paid_amount) >= CARPETA.precio) return { ok: true, estado: "aprobado" };
  if (["created", "action_required", "processing"].includes(o.status)) return { ok: false, estado: "pendiente" };
  return { ok: false, estado: "rechazado" };
}
